let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let chart;

/* 🌙 Dark Mode Toggle */
function toggleDarkMode() {
    document.body.classList.toggle("dark");
    updateChart(); // update chart colors when toggling
}

/* 🔄 Update UI */
function updateUI() {
    const list = document.getElementById("list");
    const balanceEl = document.getElementById("balance");

    list.innerHTML = "";

    let balance = 0;

    transactions.forEach((t, index) => {
        balance += t.amount;

        const li = document.createElement("li");

        const typeClass = t.amount >= 0 ? "income" : "expense";
        li.classList.add(typeClass);

        li.innerHTML = `
            ${t.desc}: $${t.amount}
            <button onclick="deleteTransaction(${index})">❌</button>
        `;

        list.appendChild(li);
    });

    balanceEl.innerText = balance;

    updateChart();
}

/* ➕ Add Transaction */
function addTransaction() {
    const desc = document.getElementById("desc").value;
    const amount = Number(document.getElementById("amount").value);

    if (!desc || !amount) return;

    transactions.push({ desc, amount });

    localStorage.setItem("transactions", JSON.stringify(transactions));

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";

    updateUI();
}

/* ❌ Delete Transaction */
function deleteTransaction(index) {
    transactions.splice(index, 1);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateUI();
}

/* 📊 Chart */
function updateChart() {
    const income = transactions
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + t.amount, 0);

    if (chart) chart.destroy();

    const ctx = document.getElementById("chart");

    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Income", "Expenses"],
            datasets: [{
                data: [income, Math.abs(expense)],
                backgroundColor: ["#4CAF50", "#ff4d4d"]
            }]
        },
        options: {
            plugins: {
                datalabels: {
                    color: "#fff",
                    font: {
                        weight: "bold",
                        size: 14
                    },
                    formatter: (value) => "$" + value
                },
                legend: {
                    labels: {
                        color: document.body.classList.contains("dark") ? "#fff" : "#000"
                    }
                }
            }
        },
        plugins: [ChartDataLabels]
    });
}

/* 🚀 Initialize App */
updateUI();