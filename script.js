
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");
const buttons = document.querySelector(".buttons");

let current = "0";
let previous = null;
let operator = null;
let shouldReset = false;

function updateDisplay() {
    currentDisplay.textContent = current;
}

function clearAll() {
    current = "0";
    previous = null;
    operator = null;
    shouldReset = false;
    previousDisplay.textContent = "";
    updateDisplay();
}

function inputNumber(number) {
    if (shouldReset || current === "Ошибка") {
        current = number;
        shouldReset = false;
    } else if (current === "0") {
        current = number;
    } else if (current.length < 15) {
        current += number;
    }

    updateDisplay();
}

function calculate() {
    if (previous === null || operator === null) return;

    const a = Number(previous);
    const b = Number(current);
    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "*":
            result = a * b;
            break;
        case "/":
            if (b === 0) {
                current = "Ошибка";
                previous = null;
                operator = null;
                shouldReset = true;
                previousDisplay.textContent = "";
                updateDisplay();
                return;
            }
            result = a / b;
            break;
    }

    current = String(Number(result.toPrecision(12)));
    previous = null;
    operator = null;
    shouldReset = true;
    previousDisplay.textContent = "";
    updateDisplay();
}

buttons.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (current === "Ошибка" &&
        button.dataset.action !== "clear") {
        clearAll();
    }

    const number = button.dataset.number;
    const op = button.dataset.operator;
    const action = button.dataset.action;

    if (number !== undefined) {
        inputNumber(number);
        return;
    }

    if (action === "clear") {
        clearAll();
        return;
    }

    if (action === "delete") {
        if (!shouldReset) {
            current = current.length > 1
                ? current.slice(0, -1)
                : "0";
        }
        updateDisplay();
        return;
    }

    if (action === "decimal") {
        if (shouldReset) {
            current = "0.";
            shouldReset = false;
        } else if (!current.includes(".")) {
            current += ".";
        }
        updateDisplay();
        return;
    }

    if (action === "sign") {
        if (current !== "0") {
            current = current.startsWith("-")
                ? current.slice(1)
                : "-" + current;
        }
        updateDisplay();
        return;
    }

    if (action === "percent") {
        current = String(Number(current) / 100);
        updateDisplay();
        return;
    }

    if (op) {
        if (operator !== null && !shouldReset) {
            calculate();
        }

        previous = current;
        operator = op;
        shouldReset = true;
        previousDisplay.textContent =
            `${previous} ${op}`;
        return;
    }

    if (action === "equals") {
        calculate();
    }
});

updateDisplay();

console.log("BELIKX CALCULATOR READY!");
