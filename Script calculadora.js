let display = document.getElementById("display");
let historyList = document.getElementById("historyList");
let themeButton = document.getElementById("themeToggle");

// Alternar tema claro/escuro
themeButton.onclick = () => {
    document.body.classList.toggle("dark");
};

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

// Apaga último dígito
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Porcentagem simples: divide o valor por 100
function percent() {
    if (display.value !== "") {
        display.value = parseFloat(display.value) / 100;
    }
}

function calculate() {
    try {
        if (display.value === "") return;

        let expression = display.value;
        let result = eval(expression);

        if (result === Infinity || result === -Infinity || isNaN(result)) {
            display.value = "Erro";
            return;
        }

        display.value = result;
        addToHistory(`${expression} = ${result}`);

    } catch {
        display.value = "Erro";
    }
}

function addToHistory(item) {
    let li = document.createElement("li");
    li.textContent = item;

    li.onclick = () => {
        let lastPart = item.split("=")[1].trim();
        display.value = lastPart;
    };

    historyList.appendChild(li);
}
