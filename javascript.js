// Get the display element so we can use it later
let display = document.getElementById("display");

// 1. Function to add numbers or symbols to the display
function appendValue(value) {
    display.value = display.value + value;
}

// 2. Function to clear the whole screen
function clearDisplay() {
    display.value = "";
}

// 3. Function to delete just the last character (Backspace)
function deleteLastChar() {
    // slice(0, -1) removes the last character from the string
    display.value = display.value.slice(0, -1);
}

// 4. Function to do the math
function calculateResult() {
    try {
        // eval() is a built-in function that does the math for us automatically
        // e.g., if the text is "2+2", eval calculates 4
        display.value = eval(display.value);
    } catch (error) {
        // If the user types something wrong (like "5++5"), show Error
        display.value = "Error";
    }
}