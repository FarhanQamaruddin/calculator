const display = document.getElementById("display");

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    if (display.value === "Error") {
        display.value = "";
        return;
    }
    display.value = display.value.slice(0, -1);
}

function calculate() {
    const expression = display.value.trim();
    if (expression === "") {
        return;
    }

    const lastChar = expression.slice(-1);
    const invalidEndings = ["+", "-", "*", "/", "."];
    if (invalidEndings.includes(lastChar)) {
        display.value = "Error";
        return;
    }
    if (!/^[0-9+\-*/.\s]+$/.test(expression)) {
        display.value = "Error";
        return;
    }

    const result = eval(expression);

    if (result === Infinity || result === -Infinity || Number.isNaN(result)) {
        display.value = "Error";
    } else {
        display.value = result;
    }
}