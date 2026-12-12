const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");
const zero = document.getElementById("zero");
const doubleZero = document.getElementById("double-zero");
const dot = document.getElementById("dot");
const subtraction = document.getElementById("subtract");
const addition = document.getElementById("add");
const multiplication = document.getElementById("multiply");
const division = document.getElementById("divide");
const equal = document.getElementById("equal-to");
const display = document.getElementById("display");
const deleteBtn = document.getElementById("delete");
const clearBtn = document.getElementById("clear");

let shouldResetDisplay = false;


// Display input
function toDisplay(input) {
    if (display.value === "Error") {
        clearDisplay();
    }

    if (shouldResetDisplay) {
        if (["+", "-", "*", "/"].includes(input)) {
            shouldResetDisplay = false;
        } else {
            display.value = "";
            shouldResetDisplay = false;
        }
    }

    if (input === ".") {
        const currentNumber = display.value.split(/[+*/-]/).pop();

        if (currentNumber.includes(".")) return;

        if (currentNumber === "") {
            display.value += "0";
        }
    }

    display.value += input;
}


// Clear display
function clearDisplay() {
    display.value = "";
    shouldResetDisplay = false;
}


// Delete last character
function deleteLast() {
    if (display.value === "Error") {
        clearDisplay();
        return;
    }

    display.value = display.value.slice(0, -1);
    shouldResetDisplay = false;
}


// Calculate expression
function calculate() {
    try {
        const expression = display.value;

        if (!expression.trim()) {
            throw new Error("Empty expression");
        }

        let position = 0;

        // Read numbers
        function getNumber() {
            let start = position;

            if (expression[position] === "-") {
                position++;
            }

            while (/[0-9.]/.test(expression[position] || "")) {
                position++;
            }

            const number = expression.slice(start, position);
            const parsedNumber = parseFloat(number);

            if (
                number === "-" ||
                number === "." ||
                number === "-." ||
                isNaN(parsedNumber)
            ) {
                throw new Error("Invalid number");
            }

            return parsedNumber;
        }

        // Multiplication and division
        function getTerm() {
            let result = getNumber();

            while (
                expression[position] === "*" ||
                expression[position] === "/"
            ) {
                const operator = expression[position];
                position++;

                const nextNumber = getNumber();

                if (operator === "*") {
                    result *= nextNumber;
                } else {
                    if (nextNumber === 0) {
                        throw new Error("Division by zero");
                    }

                    result /= nextNumber;
                }
            }

            return result;
        }

        // Addition and subtraction
        function getExpression() {
            let result = getTerm();

            while (
                expression[position] === "+" ||
                expression[position] === "-"
            ) {
                const operator = expression[position];
                position++;

                const nextNumber = getTerm();

                if (operator === "+") {
                    result += nextNumber;
                } else {
                    result -= nextNumber;
                }
            }

            return result;
        }

        const result = getExpression();

        if (position !== expression.length || !Number.isFinite(result)) {
            throw new Error("Invalid expression");
        }

        display.value = Number(result.toPrecision(12)).toString();
        shouldResetDisplay = true;

    } catch (error) {
        display.value = "Error";
        shouldResetDisplay = true;
    }
}


// Number buttons
one.addEventListener("click", () => toDisplay("1"));
two.addEventListener("click", () => toDisplay("2"));
three.addEventListener("click", () => toDisplay("3"));
four.addEventListener("click", () => toDisplay("4"));
five.addEventListener("click", () => toDisplay("5"));
six.addEventListener("click", () => toDisplay("6"));
seven.addEventListener("click", () => toDisplay("7"));
eight.addEventListener("click", () => toDisplay("8"));
nine.addEventListener("click", () => toDisplay("9"));
zero.addEventListener("click", () => toDisplay("0"));
doubleZero.addEventListener("click", () => toDisplay("00"));
dot.addEventListener("click", () => toDisplay("."));


// Operator buttons
addition.addEventListener("click", () => toDisplay("+"));
subtraction.addEventListener("click", () => toDisplay("-"));
multiplication.addEventListener("click", () => toDisplay("*"));
division.addEventListener("click", () => toDisplay("/"));

// Action buttons
equal.addEventListener("click", calculate);
clearBtn.addEventListener("click", clearDisplay);
deleteBtn.addEventListener("click", deleteLast);


document.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
});