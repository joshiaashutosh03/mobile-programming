let balance = 10000;
const pin = "1234";

function updateBalance() {
    document.getElementById("balance").innerText = "Rs. " + balance;
}

function checkBalance() {
    alert("Your current balance is Rs. " + balance);
}

function withdrawMoney() {

    let enteredPin = prompt("Enter Transaction PIN:");

    if (enteredPin !== pin) {
        alert("Incorrect PIN!");
        return;
    }

    let amount = parseFloat(document.getElementById("amount").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance.");
        return;
    }

    balance -= amount;
    updateBalance();

    alert("Withdrawal Successful!\nWithdrawn Amount: Rs. " + amount);
}

function depositMoney() {

    let enteredPin = prompt("Enter Transaction PIN:");

    if (enteredPin !== pin) {
        alert("Incorrect PIN!");
        return;
    }

    let amount = parseFloat(document.getElementById("amount").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    balance += amount;
    updateBalance();

    alert("Deposit Successful!\nDeposited Amount: Rs. " + amount);
}