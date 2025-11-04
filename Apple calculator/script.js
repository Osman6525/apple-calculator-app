const display = document.getElementById('display');
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;
let shouldResetDisplay = false;

function inputDigit(digit) {
  if (display.textContent === '0' || shouldResetDisplay) {
    display.textContent = digit;
    shouldResetDisplay = false;
  } else {
    display.textContent += digit;
  }
}

function inputDecimal() {
  if (shouldResetDisplay) {
    display.textContent = '0.';
    shouldResetDisplay = false;
    return;
  }
  if (!display.textContent.includes('.')) {
    display.textContent += '.';
  }
}

function handleOperator(nextOperator) {
  const inputValue = parseFloat(display.textContent);
  if (operator && waitingForSecondOperand) {
    operator = nextOperator;
    return;
  }
  if (firstOperand === null) {
    firstOperand = inputValue;
  } else if (operator) {
    const result = performCalculation(operator, firstOperand, inputValue);
    display.textContent = formatResult(result);
    firstOperand = result;
  }
  operator = nextOperator;
  waitingForSecondOperand = true;
  shouldResetDisplay = true;
}

function performCalculation(operator, firstOperand, secondOperand) {
  switch (operator) {
    case '+': return firstOperand + secondOperand;
    case '-': return firstOperand - secondOperand;
    case '*': return firstOperand * secondOperand;
    case '/': return secondOperand === 0 ? 'Error' : firstOperand / secondOperand;
    default: return secondOperand;
  }
}

function handleEqual() {
  const inputValue = parseFloat(display.textContent);
  if (operator && waitingForSecondOperand) {
    display.textContent = formatResult(performCalculation(operator, firstOperand, inputValue));
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    shouldResetDisplay = true;
  }
}

function clearAll() {
  display.textContent = '0';
  firstOperand = null;
  operator = null;
  waitingForSecondOperand = false;
  shouldResetDisplay = false;
}

function plusMinus() {
  if (display.textContent !== '0') {
    if (display.textContent.startsWith('-')) {
      display.textContent = display.textContent.substring(1);
    } else {
      display.textContent = '-' + display.textContent;
    }
  }
}

function percent() {
  display.textContent = formatResult(parseFloat(display.textContent) / 100);
}

function formatResult(result) {
  if (result === 'Error') return result;
  let str = String(result);
  if (str.length > 12) {
    str = Number(result).toExponential(6);
  }
  return str.replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
}

document.querySelector('.buttons').addEventListener('click', e => {
  if (!e.target.matches('button')) return;
  const action = e.target.getAttribute('data-action');
  const value = e.target.getAttribute('data-value');

  switch (action) {
    case 'digit':
      inputDigit(value);
      waitingForSecondOperand = false;
      break;
    case 'decimal':
      inputDecimal();
      break;
    case 'operator':
      handleOperator(value);
      break;
    case 'equal':
      handleEqual();
      break;
    case 'clear':
      clearAll();
      break;
    case 'plus-minus':
      plusMinus();
      break;
    case 'percent':
      percent();
      break;
  }
});