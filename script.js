// Basic Calculator JavaScript
const display = document.getElementById('display');
let displayValue = '0';
let previousValue = null;
let operator = null;
let waitingForOperand = false;

function updateDisplay() {
  display.value = displayValue;
}

updateDisplay();

const buttons = document.querySelector('.buttons');
buttons.addEventListener('click', function(e) {
  if (!e.target.matches('button')) return;

  const action = e.target.dataset.action;

  if (action === 'clear') {
    clearAll();
  } else if (action === 'decimal') {
    inputDecimal();
  } else if (action === 'equals') {
    performCalculation();
  } else if (['add', 'subtract', 'multiply', 'divide'].includes(action)) {
    inputOperator(action);
  } else if (action === 'number') {
    inputNumber(e.target.dataset.value);
  }
});

function inputNumber(num) {
  const number = num;
  if (waitingForOperand) {
    displayValue = number;
    waitingForOperand = false;
  } else {
    displayValue = displayValue === '0' || displayValue === 'Error' ? number : displayValue + number;
  }
  updateDisplay();
}

function inputOperator(nextOperator) {
  const inputValue = parseFloat(displayValue);

  if (previousValue === null) {
    previousValue = inputValue;
  } else if (operator) {
    const currentValue = previousValue || 0;
    const newValue = calculate(currentValue, inputValue, operator);

    previousValue = newValue;
    displayValue = newValue === 'Error' ? 'Error' : String(newValue);
  }

  waitingForOperand = true;
  operator = nextOperator;
  updateDisplay();
}

function calculate(first, second, op) {
  if (op === 'add') {
    return first + second;
  } else if (op === 'subtract') {
    return first - second;
  } else if (op === 'multiply') {
    return first * second;
  } else if (op === 'divide') {
    if (second === 0) {
      return 'Error';
    }
    return first / second;
  }
  return second;
}

function inputDecimal() {
  if (waitingForOperand) {
    displayValue = '0.';
    waitingForOperand = false;
  } else if (displayValue.indexOf('.') === -1 && displayValue !== 'Error') {
    displayValue += '.';
  }
  updateDisplay();
}

function performCalculation() {
  if (previousValue == null || operator == null) return;

  const inputValue = parseFloat(displayValue);

  if (Number.isNaN(inputValue)) return;

  const newValue = calculate(previousValue, inputValue, operator);

  displayValue = newValue === 'Error' ? 'Error' : String(newValue);
  previousValue = null;
  operator = null;
  waitingForOperand = true;

  updateDisplay();
}

function clearAll() {
  previousValue = null;
  operator = null;
  displayValue = '0';
  waitingForOperand = false;
  updateDisplay();
}
