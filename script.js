const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const calculate = document.getElementById("calculate");
const totalAmount = document.getElementById("amount");

calculate.addEventListener("click", (event) => {
    event.preventDefault();

    const bill = Number(billInput.value);
    const tip = Number(tipInput.value);

    if (!Number.isFinite(bill) || !Number.isFinite(tip) || bill < 0 || tip < 0) {
        totalAmount.textContent = "0";
        return;
    }

    const total = bill + (bill * tip / 100);
    totalAmount.textContent = total.toFixed(2);
});