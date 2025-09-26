const result = document.getElementById("result");

function appendValue(value) {
    // If "=" is pressed, calculate the result
    if (value === '=') {
        calculate();
    } else {
        // Append the value to the result field
        result.value += value;
    }
}

function clearResult() {
    result.value = "";
}

function deleteLast() {
    result.value = result.value.slice(0, -1);
}

function calculate() {
    try {
        result.value = eval(result.value) || "";
    } catch (error) {
        // Handle invalid expressions
        result.value = "Error";
    }
}

function calculatePercentage() {
    try {
        // Divide the current value by 100
        result.value = eval(result.value) / 100 || "";
    } catch (error) {
        // Handle invalid expressions
        result.value = "Error";
    }
}