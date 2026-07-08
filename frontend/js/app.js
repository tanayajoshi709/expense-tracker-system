/* ==========================================================
   ExpenseTracker System - Frontend logic
   Talks to the Spring Boot REST API at API_BASE
   ========================================================== */

const API_BASE = "http://localhost:8080/api";

let dashboardChart, monthlyChart, yearlyMonthChart, yearlyCategoryChart;

// ---------------- Utilities ----------------

function formatCurrency(value) {
  const num = Number(value || 0);
  return "₹" + num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.background = isError ? "#A94438" : "#1C2534";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}

async function apiRequest(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      msg = body.message || JSON.stringify(body.messages) || msg;
    } catch (_) {}
    throw new Error(msg);
  }
  if (res.status === 204) return null;
  return res.json();
}

// ---------------- Navigation ----------------

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`view-${btn.dataset.view}`).classList.add("active");

    if (btn.dataset.view === "dashboard") loadDashboard();
    if (btn.dataset.view === "expenses") loadAllExpenses();
  });
});

// ---------------- Connection check ----------------

async function checkConnection() {
  const dot = document.getElementById("connStatus");
  try {
    await apiRequest("/categories");
    dot.classList.add("online");
    dot.title = "Connected";
  } catch (e) {
    dot.classList.remove("online");
    dot.title = "Backend not reachable — start the Spring Boot app on port 8080";
  }
}

// ---------------- Add Expense Modal ----------------

const addModal = document.getElementById("addModal");

function openModal() {
  document.getElementById("fDate").value = new Date().toISOString().split("T")[0];
  populateCategoryDatalist();
  addModal.classList.add("open");
}
function closeModal() {
  addModal.classList.remove("open");
  document.getElementById("expenseForm").reset();
}

document.getElementById("openAddModal").addEventListener("click", openModal);
document.getElementById("openAddModal2").addEventListener("click", openModal);
document.getElementById("closeAddModal").addEventListener("click", closeModal);
document.getElementById("cancelAdd").addEventListener("click", closeModal);

async function populateCategoryDatalist() {
  try {
    const categories = await apiRequest("/categories");
    const list = document.getElementById("categoryList");
    list.innerHTML = categories.map((c) => `<option value="${c.name}">`).join("");
  } catch (_) {}
}

document.getElementById("expenseForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    title: document.getElementById("fTitle").value.trim(),
    amount: parseFloat(document.getElementById("fAmount").value),
    date: document.getElementById("fDate").value,
    notes: document.getElementById("fNotes").value.trim(),
    categoryName: document.getElementById("fCategory").value.trim(),
  };
  try {
    await apiRequest("/expenses", { method: "POST", body: JSON.stringify(payload) });
    showToast("Expense added");
    closeModal();
    refreshCurrentView();
  } catch (err) {
    showToast(err.message, true);
  }
});

function refreshCurrentView() {
  const active = document.querySelector(".view.active").id;
  if (active === "view-dashboard") loadDashboard();
  if (active === "view-expenses") loadAllExpenses();
}

// ---------------- Table rendering ----------------

function renderExpenseTable(expenses, container, { withActions = false } = {}) {
  if (!expenses || expenses.length === 0) {
    container.innerHTML = `<div class="empty-state">No entries yet. Add your first expense to get started.</div>`;
    return;
  }

  const rows = expenses
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(
      (e) => `
      <tr>
        <td>${e.date}</td>
        <td>${e.title}</td>
        <td><span class="pill">${e.categoryName || "Uncategorized"}</span></td>
        <td>${e.notes || ""}</td>
        <td class="amount">${formatCurrency(e.amount)}</td>
        ${withActions ? `<td class="row-actions"><button data-id="${e.id}" class="delete-btn">Delete</button></td>` : ""}
      </tr>`
    )
    .join("");

  container.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Date</th><th>Title</th><th>Category</th><th>Notes</th><th class="amount">Amount</th>
          ${withActions ? "<th></th>" : ""}
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;

  if (withActions) {
    container.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this expense?")) return;
        try {
          await apiRequest(`/expenses/${btn.dataset.id}`, { method: "DELETE" });
          showToast("Expense deleted");
          refreshCurrentView();
        } catch (err) {
          showToast(err.message, true);
        }
      });
    });
  }
}

// ---------------- Dashboard ----------------

async function loadDashboard() {
  try {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    const [monthly, yearly, allExpenses] = await Promise.all([
      apiRequest(`/reports/monthly?year=${year}&month=${month}`),
      apiRequest(`/reports/yearly?year=${year}`),
      apiRequest("/expenses"),
    ]);

    document.getElementById("statMonthTotal").textContent = formatCurrency(monthly.totalAmount);
    document.getElementById("statMonthCount").textContent = `${monthly.totalTransactions} entries`;
    document.getElementById("statYearTotal").textContent = formatCurrency(yearly.totalAmount);
    document.getElementById("statYearCount").textContent = `${yearly.totalTransactions} entries`;

    const catEntries = Object.entries(monthly.categoryWiseTotal || {});
    if (catEntries.length) {
      catEntries.sort((a, b) => b[1] - a[1]);
      document.getElementById("statTopCategory").textContent = catEntries[0][0];
      document.getElementById("statTopCategoryAmount").textContent = formatCurrency(catEntries[0][1]);
    } else {
      document.getElementById("statTopCategory").textContent = "—";
      document.getElementById("statTopCategoryAmount").textContent = formatCurrency(0);
    }

    renderCategoryChart("dashboardCategoryChart", monthly.categoryWiseTotal, (c) => (dashboardChart = c), dashboardChart);

    const recent = allExpenses.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
    renderExpenseTable(recent, document.getElementById("recentEntriesTable"));
  } catch (err) {
    showToast(err.message, true);
  }
}

// ---------------- All Expenses view ----------------

async function loadAllExpenses() {
  try {
    const expenses = await apiRequest("/expenses");
    renderExpenseTable(expenses, document.getElementById("allEntriesTable"), { withActions: true });
  } catch (err) {
    showToast(err.message, true);
  }
}

document.getElementById("applyFilter").addEventListener("click", async () => {
  const cat = document.getElementById("filterCategory").value.trim();
  if (!cat) return loadAllExpenses();
  try {
    const expenses = await apiRequest(`/expenses/category/${encodeURIComponent(cat)}`);
    renderExpenseTable(expenses, document.getElementById("allEntriesTable"), { withActions: true });
  } catch (err) {
    showToast(err.message, true);
  }
});
document.getElementById("clearFilter").addEventListener("click", () => {
  document.getElementById("filterCategory").value = "";
  loadAllExpenses();
});

// ---------------- Charts ----------------

const CHART_COLORS = ["#2F6F5E", "#C98A2C", "#A94438", "#5B6472", "#8FBBAE", "#E0B979", "#425466"];

function renderCategoryChart(canvasId, dataObj, setChartRef, existingChart) {
  const ctx = document.getElementById(canvasId).getContext("2d");
  const labels = Object.keys(dataObj || {});
  const values = Object.values(dataObj || {});

  if (existingChart) existingChart.destroy();

  const chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels,
      datasets: [{ data: values, backgroundColor: CHART_COLORS, borderWidth: 0 }],
    },
    options: {
      plugins: { legend: { position: "right", labels: { font: { family: "IBM Plex Sans" } } } },
      cutout: "62%",
    },
  });
  setChartRef(chart);
}

function renderBarChart(canvasId, labels, values, setChartRef, existingChart, color = "#2F6F5E") {
  const ctx = document.getElementById(canvasId).getContext("2d");
  if (existingChart) existingChart.destroy();

  const chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{ label: "Amount", data: values, backgroundColor: color, borderRadius: 4, maxBarThickness: 40 }],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: "#E7E2D4" } },
        x: { grid: { display: false } },
      },
    },
  });
  setChartRef(chart);
}

// ---------------- Monthly Report view ----------------

function populateYearMonthSelectors() {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let y = currentYear - 3; y <= currentYear + 1; y++) years.push(y);

  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  const yearSelects = [document.getElementById("monthlySelectYear"), document.getElementById("yearlySelectYear")];
  yearSelects.forEach((sel) => {
    sel.innerHTML = years.map((y) => `<option value="${y}" ${y === currentYear ? "selected" : ""}>${y}</option>`).join("");
  });

  const monthSelect = document.getElementById("monthlySelectMonth");
  const currentMonth = new Date().getMonth() + 1;
  monthSelect.innerHTML = monthNames
    .map((name, idx) => `<option value="${idx + 1}" ${idx + 1 === currentMonth ? "selected" : ""}>${name}</option>`)
    .join("");
}

document.getElementById("loadMonthlyReport").addEventListener("click", async () => {
  const year = document.getElementById("monthlySelectYear").value;
  const month = document.getElementById("monthlySelectMonth").value;
  try {
    const report = await apiRequest(`/reports/monthly?year=${year}&month=${month}`);
    document.getElementById("monthlyTotal").textContent = formatCurrency(report.totalAmount);
    document.getElementById("monthlyCount").textContent = `${report.totalTransactions} transactions`;
    renderCategoryChart("monthlyChart", report.categoryWiseTotal, (c) => (monthlyChart = c), monthlyChart);
    renderExpenseTable(report.expenses, document.getElementById("monthlyTable"));
  } catch (err) {
    showToast(err.message, true);
  }
});

// ---------------- Yearly Report view ----------------

document.getElementById("loadYearlyReport").addEventListener("click", async () => {
  const year = document.getElementById("yearlySelectYear").value;
  try {
    const report = await apiRequest(`/reports/yearly?year=${year}`);
    document.getElementById("yearlyTotal").textContent = formatCurrency(report.totalAmount);
    document.getElementById("yearlyCount").textContent = `${report.totalTransactions} transactions`;

    const monthLabels = Object.keys(report.monthWiseTotal).map((m) => m.slice(0, 3));
    const monthValues = Object.values(report.monthWiseTotal);
    renderBarChart("yearlyMonthChart", monthLabels, monthValues, (c) => (yearlyMonthChart = c), yearlyMonthChart, "#2F6F5E");

    renderCategoryChart("yearlyCategoryChart", report.categoryWiseTotal, (c) => (yearlyCategoryChart = c), yearlyCategoryChart);
  } catch (err) {
    showToast(err.message, true);
  }
});

// ---------------- Init ----------------

populateYearMonthSelectors();
checkConnection();
loadDashboard();
