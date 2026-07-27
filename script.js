let expenses = [];

function addExpense() {
    let desc = document.getElementById("desc").value;
    let amount = parseFloat(document.getElementById("amount").value);

    if (desc === "" || isNaN(amount)) {
        alert("Please enter valid data");
        return;
    }

    expenses.push({ desc, amount });

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";

    displayExpenses();
}

function displayExpenses() {
    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        let li = document.createElement("li");
        li.innerHTML = `
            ${expense.desc} - ₹${expense.amount}
            <button class="delete" onclick="deleteExpense(${index})">X</button>
        `;

        list.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    displayExpenses();
}