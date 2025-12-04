let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    let value = button.textContent;

    if (value === "C") {
      currentInput = "";
      display.value = "";
    } 
    else if (value === "=") {
      try {
        currentInput = eval(currentInput);
        display.value = currentInput;
      } catch {
        display.value = "Error";
      }
    } 
    // <-- Ye jagah hai jahan tum decimal logic add karoge
    else if (value === ".") {
  // last number nikalna
          let lastNumber = currentInput.split(/[\+\-\*\/]/).pop();
          if (!lastNumber.includes(".")) {  // sirf last number me dot check karo
              currentInput += value;
              display.value = currentInput;
          }
    }
    else if (value === "⌫") {
        currentInput = currentInput.slice(0, -1); 
        display.value = currentInput;
    }


    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || ["+", "-", "*", "/", "."].includes(e.key)) {
    currentInput += e.key;
    display.value = currentInput;
  } 
  else if (e.key === "Enter") {
    try {
      currentInput = eval(currentInput);
      display.value = currentInput;
    } catch {
      display.value = "Error";
    }
  } 
  else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } 
  else if (e.key === "Escape") { // Esc key se clear
    currentInput = "";
    display.value = "";
  }
});
