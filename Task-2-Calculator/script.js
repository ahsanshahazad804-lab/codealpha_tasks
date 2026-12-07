const result = document.getElementById("result");
const previous = document.getElementById("previous");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";
let justCalculated = false;

function updateDisplay() {
    result.value = expression || "0";
}

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            expression = "";
            previous.textContent = "";
            justCalculated = false;
            updateDisplay();
            return;
        }

        if (action === "delete") {
            expression = expression.slice(0, -1);
            justCalculated = false;
            updateDisplay();
            return;
        }

        if (action === "calculate") {
            calculate();
            return;
        }

        if (value !== undefined) {
            appendValue(value);
        }
    });
});

function appendValue(value) {

    if (justCalculated) {
        if ("+-*/%".includes(value)) {
            justCalculated = false;
        } else {
            expression = "";
            previous.textContent = "";
            justCalculated = false;
        }
    }

    const operators = "+-*/%";

    if (operators.includes(value)) {
        if (!expression && value !== "-") return;

        if (operators.includes(expression.slice(-1))) {
            expression = expression.slice(0, -1);
        }

        expression += value;

    } else if (value === ".") {

        const currentNumber = expression.split(/[+\-*/%]/).pop();

        if (currentNumber.includes(".")) return;

        expression += currentNumber === "" ? "0." : ".";

    } else {
        expression += value;
    }

    updateDisplay();
}

function calculate() {
    if (!expression) return;

    try {
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const finalResult = Function(
            `"use strict"; return (${expression})`
        )();

        if (!Number.isFinite(finalResult)) {
            throw new Error("Math error");
        }

        previous.textContent = expression + " =";
        expression = String(
            Number(finalResult.toPrecision(12))
        );

        justCalculated = true;
        updateDisplay();

    } catch (error) {
        result.value = "Error";
        expression = "";
        justCalculated = false;
    }
}

document.addEventListener("keydown", (e) => {

    if (/^[0-9.]$/.test(e.key)) {
        appendValue(e.key);
    }

    if ("+-*/%".includes(e.key)) {
        appendValue(e.key);
    }

    if (e.key === "Enter" || e.key === "=") {
        calculate();
    }

    if (e.key === "Backspace") {
        expression = expression.slice(0, -1);
        justCalculated = false;
        updateDisplay();
    }

    if (e.key === "Escape") {
        expression = "";
        previous.textContent = "";
        justCalculated = false;
        updateDisplay();
    }
});