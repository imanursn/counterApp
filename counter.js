let count = 0;
const maxLimit = 10;
const minLimit = -10;

const countDisplay = document.getElementById("count");
const messageLimit = document.getElementById("message");
const btnPlus = document.getElementById("btnPlus");
const btnMinus = document.getElementById("btnMinus");
const btnReset = document.getElementById("btnReset");

function updateDisplay() {
    countDisplay.textContent = count;

    countDisplay.style.transform= "scale(1.2)";
    setTimeout(() => {
        countDisplay.style.transform = "scale(1)"        
    }, 200);

    if (count >= maxLimit) {
        btnPlus.disabled = true;
        messageLimit.textContent = "Maksimal Limit!";
    } else if (count <= minLimit) {
        btnMinus.disabled = true;
        messageLimit.textContent = "Minimal Limit!";
    } else {
        messageLimit.textContent = "";
        btnPlus.disabled = false;
        btnMinus.disabled = false;
    }
}

btnPlus.addEventListener("click",function () {
    count++;
    updateDisplay();
})

btnMinus.addEventListener("click", () => {
    count--;
    updateDisplay();
})

btnReset.addEventListener("click", () => {
    count = 0;
    updateDisplay();
})

updateDisplay()

