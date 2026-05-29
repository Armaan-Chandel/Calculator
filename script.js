let currentInput = '0';
let previousInput = '';
let selectedOperator = null;
let shouldResetDisplay = false;

const currentOperandDisplay = document.getElementById('current-operand');
const previousOperandDisplay = document.getElementById('previous-operand');

function updateDisplay() {
    currentOperandDisplay.innerText = currentInput;

    if (selectedOperator !== null) {
        let opSymbol = selectedOperator;

        if (opSymbol === '*') opSymbol = '×';
        if (opSymbol === '/') opSymbol = '÷';

        previousOperandDisplay.innerText = `${previousInput} ${opSymbol}`;
    } else {
        previousOperandDisplay.innerText = '';
    }
}

function appendNumber(number) {

    // Reset after calculation
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }

    // Prevent multiple decimals
    if (number === '.' && currentInput.includes('.')) {
        return;
    }

    // Replace initial 0
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function appendOperator(operator) {

    // Prevent operator without number
    if (currentInput === '') return;

    // Calculate chained operations
    if (selectedOperator !== null && !shouldResetDisplay) {
        calculate();
    }

    previousInput = currentInput;
    selectedOperator = operator;
    shouldResetDisplay = true;

    updateDisplay();
}

function calculate() {

    let result;

    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    // FIXED ERROR HERE
    if (isNaN(prev) || isNaN(current)) return;

    switch (selectedOperator) {

        case '+':
            result = prev + current;
            break;

        case '-':
            result = prev - current;
            break;

        case '*':
            result = prev * current;
            break;

        case '/':

            if (current === 0) {
                currentInput = 'Error';
                previousInput = '';
                selectedOperator = null;
                shouldResetDisplay = true;

                updateDisplay();
                return;
            }

            result = prev / current;
            break;

        default:
            return;
    }

    // Handle floating precision
    result = Math.round(result * 10000000000) / 10000000000;

    currentInput = result.toString();

    selectedOperator = null;
    previousInput = '';
    shouldResetDisplay = true;

    updateDisplay();
}

function clearScreen() {
    currentInput = '0';
    previousInput = '';
    selectedOperator = null;
    shouldResetDisplay = false;

    updateDisplay();
}

function deleteNumber() {

    if (shouldResetDisplay) return;

    if (currentInput.length === 1 || currentInput === 'Error') {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }

    updateDisplay();
}

// Initialize display
updateDisplay();