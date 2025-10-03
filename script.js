let expression = "0";
let isHistoryVisible = true; 


document.getElementById("openBtn").addEventListener("click", () => {
    document.getElementById("calculatorPopup").style.display = "block";
});


document.getElementById("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});


document.getElementById("toggleHistoryBtn").addEventListener("click", () => {
    const historyDiv = document.getElementById("history");
    historyDiv.style.display = historyDiv.style.display === "none" ? "block" : "none";
    document.getElementById("toggleHistoryBtn").textContent = 
        historyDiv.style.display === "none" ? "Afficher l'historique" : "Cacher l'historique";
});


document.querySelectorAll(".buttons button:not(#clearBtn):not(#calculateBtn)").forEach(button => {
    button.addEventListener("click", () => {
        if (expression === "0" || expression === "Error") expression = "";
        expression += button.value;
        updateScreen();
    });
});


document.getElementById("clearBtn").addEventListener("click", () => {
    expression = "0";
    updateScreen();
});


document.getElementById("calculateBtn").addEventListener("click", () => {
    try {
        const result = eval(expression);
        addToHistory(`${expression}=${result}`);
        expression = result.toString();
        updateScreen();
    } catch {
        expression = "Error";
        updateScreen();
    }
});


function updateScreen() {
    document.getElementById("screen").textContent = expression;
}


function addToHistory(equation) {
    const historyDiv = document.getElementById("history");
    historyDiv.insertAdjacentHTML("afterbegin", `<div>${equation}</div>`);
} 