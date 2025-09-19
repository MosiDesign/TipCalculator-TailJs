const inputBillEl = document.getElementById("bill");

const inputTipEl = document.getElementById("tip");

const btnCulEl = document.getElementById("calculate");

const totalEl = document.getElementById("total");

addEventListener("click", () => {
    const sum = Number(inputBillEl.value) + Number(inputTipEl.value);

    totalEl.innerText = sum;
});