const display = document.getElementById("display");
const buttons = document.querySelectorAll("[data-value]");
const clearBtn = document.getElementById("clear");
const deleteBtn = document.getElementById("delete");
const equalBtn = document.getElementById("equal");

let expression = "";
let isResultShown = false;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");
    addToDisplay(value);
  });
});

clearBtn.addEventListener("click", clearDisplay);
deleteBtn.addEventListener("click", deleteLast);
equalBtn.addEventListener("click", calculateResult);

function addToDisplay(value) {
  const operators = ["+", "-", "*", "/"];
  const lastChar = expression.slice(-1);

  if (isResultShown && !operators.includes(value)) {
    expression = "";
    isResultShown = false;
  }

  if (operators.includes(value)) {
    isResultShown = false;

    if (expression === "" && value !== "-") {
      return;
    }

    if (operators.includes(lastChar)) {
      expression = expression.slice(0, -1);
    }
  }

  if (value === ".") {
    const lastNumber = expression.split(/[+\-*/]/).pop();

    if (lastNumber.includes(".")) {
      return;
    }

    if (expression === "" || operators.includes(lastChar)) {
      expression += "0";
    }
  }

  expression += value;
  display.value = expression;
}

function clearDisplay() {
  expression = "";
  display.value = "0";
  isResultShown = false;
}

function deleteLast() {
  expression = expression.slice(0, -1);
  display.value = expression || "0";
}

function calculateResult() {
  if (expression === "") {
    return;
  }

  const validExpression = /^[0-9+\-*/. ]+$/.test(expression);

  if (!validExpression) {
    display.value = "Error";
    expression = "";
    return;
  }

  try {
    const result = Function(`"use strict"; return (${expression})`)();

    if (!Number.isFinite(result)) {
      display.value = "Error";
      expression = "";
      return;
    }

    expression = String(Number(result.toFixed(10)));
    display.value = expression;
    isResultShown = true;
  } catch (error) {
    display.value = "Error";
    expression = "";
  }
}

const lengthInput = document.getElementById("lengthInput");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const resultText = document.getElementById("result");

convertBtn.addEventListener("click", convertLength);

function convertLength() {
  const value = Number(lengthInput.value);

  if (lengthInput.value === "" || Number.isNaN(value)) {
    resultText.textContent = "Masukkan angka yang valid";
    return;
  }

  const unitToMeter = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000
  };

  const valueInMeter = value * unitToMeter[fromUnit.value];
  const convertedValue = valueInMeter / unitToMeter[toUnit.value];

  resultText.textContent = `${formatNumber(convertedValue)} ${toUnit.value}`;
}

function formatNumber(number) {
  return Number(number.toFixed(10)).toLocaleString("id-ID");
}