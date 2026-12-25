"use strict";

const expressionEl = document.getElementById("calc-expression");
const resultEl = document.getElementById("calc-result");
const keypadEl = document.getElementById("calc-keypad");

let expression = "";
let justEvaluated = false;

const PRECEDENCE = {
    "+": 1,
    "-": 1,
    "*": 2,
    "/": 2,
    "%": 2,
    "u-": 3,
};

const formatDisplayExpression = (raw) => {
    if (!raw) return "0";
    return raw
        .replaceAll("*", " × ")
        .replaceAll("/", " ÷ ")
        .replaceAll("+", " + ")
        .replaceAll("-", " − ")
        .replaceAll("%", " % ")
        .replace(/\s+/g, " ")
        .trim();
};

const tokenize = (raw) => {
    const tokens = [];
    let index = 0;

    while (index < raw.length) {
        const ch = raw[index];

        if (ch === " ") {
            index += 1;
            continue;
        }

        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let numStr = "";
            let dotCount = 0;

            while (index < raw.length && ((raw[index] >= "0" && raw[index] <= "9") || raw[index] === ".")) {
                if (raw[index] === ".") dotCount += 1;
                if (dotCount > 1) throw new Error("Số thập phân không hợp lệ");
                numStr += raw[index];
                index += 1;
            }

            if (numStr === ".") throw new Error("Biểu thức không hợp lệ");
            tokens.push({ type: "number", value: Number.parseFloat(numStr) });
            continue;
        }

        if (ch === "(" || ch === ")") {
            tokens.push({ type: "paren", value: ch });
            index += 1;
            continue;
        }

        if ("+-*/%".includes(ch)) {
            const prev = tokens[tokens.length - 1];
            const isUnary = !prev || prev.type === "op" || (prev.type === "paren" && prev.value === "(");

            if (isUnary && ch === "-") {
                tokens.push({ type: "op", value: "u-" });
            } else if (isUnary && ch === "+") {
                // Skip leading unary plus
            } else {
                tokens.push({ type: "op", value: ch });
            }
            index += 1;
            continue;
        }

        throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
};

const evaluateExpression = (raw) => {
    const tokens = tokenize(raw);
    const output = [];
    const operators = [];

    for (const token of tokens) {
        if (token.type === "number") {
            output.push(token);
        } else if (token.type === "op") {
            while (operators.length > 0) {
                const top = operators[operators.length - 1];
                if (top.type !== "op") break;
                const isRightAssoc = token.value === "u-";
                const shouldPop = isRightAssoc
                    ? PRECEDENCE[top.value] > PRECEDENCE[token.value]
                    : PRECEDENCE[top.value] >= PRECEDENCE[token.value];
                if (!shouldPop) break;
                output.push(operators.pop());
            }
            operators.push(token);
        } else if (token.type === "paren" && token.value === "(") {
            operators.push(token);
        } else if (token.type === "paren" && token.value === ")") {
            let foundOpen = false;
            while (operators.length > 0) {
                const top = operators.pop();
                if (top.type === "paren" && top.value === "(") {
                    foundOpen = true;
                    break;
                }
                output.push(top);
            }
            if (!foundOpen) throw new Error("Ngoặc không khớp");
        }
    }

    while (operators.length > 0) {
        const top = operators.pop();
        if (top.type === "paren") throw new Error("Ngoặc không khớp");
        output.push(top);
    }

    const stack = [];
    for (const token of output) {
        if (token.type === "number") {
            stack.push(token.value);
        } else if (token.value === "u-") {
            if (stack.length < 1) throw new Error("Biểu thức lỗi");
            stack.push(-stack.pop());
        } else {
            if (stack.length < 2) throw new Error("Biểu thức lỗi");
            const b = stack.pop();
            const a = stack.pop();

            if ((token.value === "/" || token.value === "%") && b === 0) {
                throw new Error("Lỗi chia 0");
            }

            if (token.value === "+") stack.push(a + b);
            else if (token.value === "-") stack.push(a - b);
            else if (token.value === "*") stack.push(a * b);
            else if (token.value === "/") stack.push(a / b);
            else if (token.value === "%") stack.push(a % b);
        }
    }

    if (stack.length !== 1 || !Number.isFinite(stack[0])) {
        throw new Error("Biểu thức lỗi");
    }

    return Number(stack[0].toPrecision(12));
};

const updateScreen = (resultText) => {
    if (expressionEl) {
        expressionEl.textContent = formatDisplayExpression(expression);
    }
    if (resultEl && resultText !== undefined) {
        resultEl.textContent = String(resultText);
    }
};

const appendValue = (value) => {
    const isOperator = "+-*/%".includes(value);
    if (justEvaluated && !isOperator) {
        expression = "";
    }
    justEvaluated = false;

    const lastChar = expression.slice(-1);
    if (isOperator && "+*/%".includes(lastChar) && value !== "-") {
        expression = expression.slice(0, -1) + value;
    } else {
        expression += value;
    }

    updateScreen();
};

const handleClear = () => {
    expression = "";
    justEvaluated = false;
    updateScreen("0");
};

const handleBackspace = () => {
    justEvaluated = false;
    expression = expression.slice(0, -1);
    updateScreen(expression ? undefined : "0");
};

const handleEquals = () => {
    if (!expression.trim()) return;
    try {
        const result = evaluateExpression(expression);
        updateScreen(result);
        expression = String(result);
        justEvaluated = true;
    } catch (error) {
        updateScreen(error.message || "Lỗi");
        justEvaluated = true;
    }
};

if (keypadEl) {
    keypadEl.addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;

        const action = button.dataset.action;
        const value = button.dataset.value;

        if (action === "clear") handleClear();
        else if (action === "backspace") handleBackspace();
        else if (action === "equals") handleEquals();
        else if (value) appendValue(value);
    });
}

document.addEventListener("keydown", (event) => {
    const { key } = event;

    if ((key >= "0" && key <= "9") || ".+-*/%()".includes(key)) {
        event.preventDefault();
        appendValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleEquals();
    } else if (key === "Backspace") {
        event.preventDefault();
        handleBackspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        event.preventDefault();
        handleClear();
    }
});

updateScreen("0");
