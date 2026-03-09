const calculator = document.querySelector('.calculator')
const keys = calculator.querySelector('.calculator__keys')
const display = calculator.querySelector('.calculator__display')

// calculate function
const calculate = (n1, operator, n2) => {
  const firstNum = parseFloat(n1)
  const secondNum = parseFloat(n2)
  if (operator === 'add') return firstNum + secondNum
  if (operator === 'subtract') return firstNum - secondNum
  if (operator === 'multiply') return firstNum * secondNum
  if (operator === 'divide') return firstNum / secondNum
  return n2
}

keys.addEventListener('click', e => {
  if (!e.target.matches('button')) return

  const key = e.target
  const action = key.dataset.action
  const keyContent = key.textContent
  const displayedNum = display.textContent
  const previousKeyType = calculator.dataset.previousKeyType

  // Handle AC/CE toggle
  if (action !== 'clear') {
    const clearButton = calculator.querySelector('[data-action=clear]')
    clearButton.textContent = 'CE'
  }

  // Remove operator highlights
  Array.from(key.parentNode.children).forEach(k => k.classList.remove('is-depressed'))

  // Number keys
  if (!action) {
    if (
      displayedNum === '0' ||
      previousKeyType === 'operator' ||
      previousKeyType === 'calculate'
    ) {
      display.textContent = keyContent
    } else {
      display.textContent = displayedNum + keyContent
    }
    calculator.dataset.previousKeyType = 'number'
  }

  // Decimal key
  if (action === 'decimal') {
    if (previousKeyType === 'operator' || previousKeyType === 'calculate') {
      display.textContent = '0.'
    } else if (!displayedNum.includes('.')) {
      display.textContent = displayedNum + '.'
    }
    calculator.dataset.previousKeyType = 'decimal'
  }

  // Operator keys
  if (['add', 'subtract', 'multiply', 'divide'].includes(action)) {
    const firstValue = calculator.dataset.firstValue
    const operator = calculator.dataset.operator
    const secondValue = displayedNum

    // Only calculate if previous key was not operator or calculate
    if (firstValue && operator && previousKeyType !== 'operator' && previousKeyType !== 'calculate') {
      const calcValue = calculate(firstValue, operator, secondValue)
      display.textContent = calcValue
      calculator.dataset.firstValue = calcValue
    } else {
      calculator.dataset.firstValue = displayedNum
    }

    key.classList.add('is-depressed')
    calculator.dataset.previousKeyType = 'operator'
    calculator.dataset.operator = action
  }

  // Clear key (AC/CE behavior)
  if (action === 'clear') {
    if (key.textContent === 'AC') {
      // Reset everything
      calculator.dataset.firstValue = ''
      calculator.dataset.modValue = ''
      calculator.dataset.operator = ''
      calculator.dataset.previousKeyType = ''
    } else {
      // CE: clear current entry only
      key.textContent = 'AC'
    }
    display.textContent = '0'
    calculator.dataset.previousKeyType = 'clear'
  }

  // Equals key
  if (action === 'calculate') {
    let firstValue = calculator.dataset.firstValue
    const operator = calculator.dataset.operator
    let secondValue = displayedNum

    if (firstValue) {
      if (previousKeyType === 'calculate') {
        firstValue = displayedNum
        secondValue = calculator.dataset.modValue
      }

      const calcValue = calculate(firstValue, operator, secondValue)
      display.textContent = calcValue

      // Store secondValue for repeated equals
      calculator.dataset.modValue = secondValue
      calculator.dataset.firstValue = calcValue
    }

    calculator.dataset.previousKeyType = 'calculate'
  }
})

// Continue to Refactoring the Code