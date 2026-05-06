const display = document.getElementById('display');
const historyList = document.getElementById('historyList');
const themeButton = document.getElementById('themeButton');
const history = [];

function appendToDisplay(input) {
  if (display.value === 'Error') {
    display.value = '';
  }
  display.value += input;
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.substring(0, display.value.length - 1);
}

function deleteLast() {
  backspace();
}

function appendPower() {
  if (display.value === 'Error') {
    display.value = '';
  }
  display.value += '**';
}

function getFactorial() {
  const value = Number(display.value);
  if (!Number.isInteger(value) || value < 0) {
    display.value = 'Error';
    return;
  }

  function fact(num) {
    return num <= 1 ? 1 : num * fact(num - 1);
  }

  const result = fact(value);
  const formatted = formatResult(result);
  display.value = formatted;
  addHistory(`${value}!`, formatted);
}

function insertBrackets() {
  if (display.value === 'Error') {
    display.value = '';
  }

  const value = display.value;
  const open = (value.match(/\(/g) || []).length;
  const close = (value.match(/\)/g) || []).length;
  const lastChar = value[value.length - 1] || '';

  if (open > close && /[0-9\)]/.test(lastChar)) {
    display.value += ')';
  } else {
    display.value += '(';
  }
}

function toggleSign() {
  const value = display.value;
  if (!value) {
    display.value = '-';
    return;
  }
  if (value.startsWith('-')) {
    display.value = value.slice(1);
  } else {
    display.value = '-' + value;
  }
}

function addHistory(expression, result) {
  const formatted = `${expression} = ${result}`;
  history.unshift(formatted);
  if (history.length > 6) {
    history.pop();
  }
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = '';
  if (history.length === 0) {
    historyList.innerHTML = '<li class="history-empty">No history yet</li>';
    return;
  }

  history.forEach(entry => {
    const item = document.createElement('li');
    item.textContent = entry;
    historyList.appendChild(item);
  });
}

function calculateSin() {
  const value = parseFloat(display.value);
  if (Number.isNaN(value)) {
    display.value = 'Error';
    return;
  }
  const result = Math.sin(value * Math.PI / 180);
  const formatted = formatResult(result);
  display.value = formatted;
  addHistory(`sin(${value})`, formatted);
}

function calculateCos() {
  const value = parseFloat(display.value);
  if (Number.isNaN(value)) {
    display.value = 'Error';
    return;
  }
  const result = Math.cos(value * Math.PI / 180);
  const formatted = formatResult(result);
  display.value = formatted;
  addHistory(`cos(${value})`, formatted);
}

function calculateTan() {
  const value = parseFloat(display.value);
  if (Number.isNaN(value)) {
    display.value = 'Error';
    return;
  }
  const result = Math.tan(value * Math.PI / 180);
  const formatted = formatResult(result);
  display.value = formatted;
  addHistory(`tan(${value})`, formatted);
}

function calculateSqrt() {
  const value = parseFloat(display.value);
  if (Number.isNaN(value) || value < 0) {
    display.value = 'Error';
    return;
  }
  const result = Math.sqrt(value);
  const formatted = formatResult(result);
  display.value = formatted;
  addHistory(`√(${value})`, formatted);
}

function calculate() {
  try {
    const expression = display.value.replace(/÷/g, '/').replace(/×/g, '*').trim();
    if (!expression) {
      return;
    }

    if (/\/\s*0(?![\d.])/.test(expression)) {
      display.value = 'Error: Div by 0';
      return;
    }

    const result = eval(expression);
    if (result === Infinity || result === -Infinity || Number.isNaN(result)) {
      display.value = 'Error';
      return;
    }

    const formatted = formatResult(result);
    display.value = formatted;
    addHistory(expression, formatted);
  } catch (error) {
    display.value = 'Error';
  }
}

function formatResult(value) {
  if (Number.isNaN(value) || !Number.isFinite(value)) {
    return 'Error';
  }

  const absValue = Math.abs(value);
  
  if (absValue >= 1e10 || (absValue < 1e-6 && absValue !== 0)) {
    return value.toExponential(6);
  }

  return value;
}

function clearHistory() {
  history.length = 0;
  renderHistory();
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  themeButton.textContent = isLight ? 'Light' : 'Dark';
  localStorage.setItem('calculatorTheme', isLight ? 'light' : 'dark');
}

function initTheme() {
  const savedTheme = localStorage.getItem('calculatorTheme');
  const useLight = savedTheme === 'light';
  if (useLight) {
    document.body.classList.add('light-mode');
  }
  themeButton.textContent = useLight ? 'Light' : 'Dark';
}

document.addEventListener('keydown', event => {
  if (event.target !== document.body && event.target !== display) {
    return;
  }

  if (event.key === 'Enter') {
    event.preventDefault();
    calculate();
    return;
  }

  if (event.key === 'Backspace') {
    event.preventDefault();
    deleteLast();
    return;
  }

  if (event.key === 'Escape' || event.key === 'Delete') {
    event.preventDefault();
    clearDisplay();
    return;
  }

  if (event.key === '^') {
    event.preventDefault();
    appendToDisplay('**');
    return;
  }

  const allowed = '0123456789.+-*/()';
  if (allowed.includes(event.key)) {
    event.preventDefault();
    appendToDisplay(event.key);
  }
});

initTheme();
renderHistory();
