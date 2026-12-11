// script.js - Simple Calculator functionality
// This script assumes it is loaded after the DOM elements are present (as in index.html).

// ====================
// DOM References
// ====================
const display = document.getElementById('display');
const buttons = document.querySelectorAll('[data-action]');

// ====================
// State Variables
// ====================
let currentInput = '';
let previousValue = null;
let operator = null;
let resetDisplay = false; // When true, the next digit entry should start a new input

// ====================
// Helper Functions
// ====================
/**
 * Updates the calculator display.
 * @param {string} value - The value to show in the display.
 */
function updateDisplay(value) {
  display.value = value;
}

/**
 * Appends a digit or decimal point to the current input.
 * Handles resetting the display when needed and prevents multiple decimals.
 * @param {string} digit - The digit or '.' to append.
 */
function appendDigit(digit) {
  if (resetDisplay) {
    currentInput = '';
    resetDisplay = false;
  }

  // Guard against multiple decimal points
  if (digit === '.' && currentInput.includes('.')) {
    return;
  }

  // If the display is currently showing an error, start fresh
  if (display.value === 'Error') {
    currentInput = '';
  }

  // Avoid leading zeros (except when the number is just "0" or starts with a decimal)
  if (digit !== '.' && currentInput === '0') {
    currentInput = digit; // replace leading zero
  } else {
    currentInput += digit;
  }

  updateDisplay(currentInput);
}

/**
 * Stores the chosen operator and prepares for the next number entry.
 * @param {string} op - One of '+', '-', '*', '/'
 */
function setOperator(op) {
  // If there is already a pending operation and we have a current input, compute it first
  if (operator && !resetDisplay && currentInput !== '') {
    calculate();
  }

  // Store the previous value (use the current display if no explicit input yet)
  if (currentInput !== '') {
    previousValue = parseFloat(currentInput);
  } else if (display.value && display.value !== 'Error') {
    previousValue = parseFloat(display.value);
  }

  operator = op;
  resetDisplay = true;
}

/**
 * Performs the calculation based on the stored operator, previous value, and current input.
 * Handles division by zero and updates the display accordingly.
 */
function calculate() {
  if (operator === null || previousValue === null) {
    return; // Nothing to calculate
  }

  const currentVal = currentInput !== '' ? parseFloat(currentInput) : previousValue;
  let result;

  switch (operator) {
    case '+':
      result = previousValue + currentVal;
      break;
    case '-':
      result = previousValue - currentVal;
      break;
    case '*':
      result = previousValue * currentVal;
      break;
    case '/':
      if (currentVal === 0) {
        updateDisplay('Error');
        resetDisplay = true;
        // Reset state but keep operator cleared for safety
        previousValue = null;
        operator = null;
        currentInput = '';
        return;
      }
      result = previousValue / currentVal;
      break;
    default:
      return;
  }

  // Trim unnecessary trailing zeros (e.g., 2.0 -> 2)
  const resultStr = Number.isFinite(result) ? String(result) : 'Error';
  updateDisplay(resultStr);

  // Prepare for further calculations
  currentInput = resultStr;
  previousValue = null;
  operator = null;
  resetDisplay = true;
}

/**
 * Resets the calculator to its initial state.
 */
function clearAll() {
  currentInput = '';
  previousValue = null;
  operator = null;
  resetDisplay = false;
  updateDisplay('0');
}

/**
 * Removes the last character from the current input.
 */
function backspace() {
  if (resetDisplay) {
    // If we are waiting for new input, backspace should clear the display instead of doing nothing.
    clearAll();
    return;
  }
  if (currentInput.length > 0) {
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput || '0');
  }
}

// ====================
// Event Listeners
// ====================
buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value; // May be undefined for some actions
    switch (action) {
      case 'digit':
        appendDigit(value);
        break;
      case 'decimal':
        appendDigit('.');
        break;
      case 'operator':
        setOperator(value);
        break;
      case 'clear':
        clearAll();
        break;
      case 'backspace':
        backspace();
        break;
      case 'equals':
        calculate();
        break;
      default:
        // No-op for unknown actions
        break;
    }
  });
});

document.addEventListener('keydown', (e) => {
  const key = e.key;
  if (key >= '0' && key <= '9') {
    e.preventDefault();
    appendDigit(key);
  } else if (key === '.' || key === ',') {
    // Some keyboards use ',' for decimal; treat it as '.'
    e.preventDefault();
    appendDigit('.');
  } else if (key === '+' || key === '-' || key === '*' || key === '/') {
    e.preventDefault();
    setOperator(key);
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    calculate();
  } else if (key === 'Backspace') {
    e.preventDefault();
    backspace();
  } else if (key === 'Escape') {
    e.preventDefault();
    clearAll();
  }
});

// Initialize display on load
clearAll();

// Export calculate for testing if needed
window.calculate = calculate;
