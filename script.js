let balance = 0;
let transactions = [];
function addIncome() {
    let income = Number(document.getElementById("income").value);
    balance = balance + income;
    updateBalance();
}
function addExpense() {
    let name = document.getElementById("expenseName").value;
    let amount = Number(document.getElementById("expenseAmount").value);
    let category = document.getElementById("category").value;

    balance = balance - amount;

    let expense = {
        name: name,
        amount: amount,
        category: category
    };

    transactions.push(expense);
    showTransactions();
    updateBalance();
}
function updateBalance() {
    document.getElementById("balance").innerText = balance;
}
function showTransactions() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    transactions.forEach(function(item) {
        let li = document.createElement("li");
        li.innerText = item.name + " - ₹" + item.amount + " (" + item.category + ")";
        list.appendChild(li);
    });
}
function monthlySummary() {
    let total = 0;

    transactions.forEach(function(item) {
        total = total + item.amount;
    });

    alert("Total Expense This Month: ₹" + total);
}
