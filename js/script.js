const page = document.body.dataset.page;
const navLinks = document.querySelectorAll(".nav-link");
const sidebarToggle = document.getElementById("sidebarToggle");
const overlay = document.getElementById("pageOverlay");
const themeToggle = document.getElementById("themeToggle");

const analyticsData = {
  revenue: [4.2, 4.8, 4.6, 5.1, 5.6, 5.2, 6.1, 5.8, 6.4, 6.9, 6.6, 7.1],
  orders: [820, 910, 860, 1040, 1120, 980, 1240, 1180, 1320, 1460, 1380, 1580],
  channels: [42, 28, 18, 12],
  activity: [210, 260, 240, 300, 280, 320, 340, 310, 360, 390, 370, 420],
};

const transactions = [
  { customer: "Avery Lane", order: "#90821", status: "Paid", amount: "$1,240", channel: "Card" },
  { customer: "Selene Cruz", order: "#90814", status: "Pending", amount: "$860", channel: "ACH" },
  { customer: "Jordan Park", order: "#90802", status: "Paid", amount: "$2,180", channel: "Card" },
  { customer: "Vera Malik", order: "#90798", status: "Failed", amount: "$690", channel: "Wallet" },
  { customer: "Theo Nguyen", order: "#90792", status: "Paid", amount: "$1,520", channel: "Card" },
];

const orders = [
  { customer: "Nova Atelier", order: "#12014", status: "Paid", amount: "$4,980", items: "12 items" },
  { customer: "Studio Lume", order: "#12006", status: "Pending", amount: "$1,420", items: "5 items" },
  { customer: "Arc & Co.", order: "#11998", status: "Paid", amount: "$2,140", items: "7 items" },
  { customer: "Kite Supply", order: "#11976", status: "Failed", amount: "$940", items: "3 items" },
  { customer: "Marlow Ridge", order: "#11971", status: "Paid", amount: "$3,420", items: "9 items" },
];

const topProducts = [
  { name: "Aether Runner", units: "12.4k", revenue: "$428k" },
  { name: "Pulse Jacket", units: "9.1k", revenue: "$366k" },
  { name: "Halo Tote", units: "8.7k", revenue: "$292k" },
  { name: "Drift Sneakers", units: "7.3k", revenue: "$248k" },
  { name: "Lumen Bottle", units: "6.8k", revenue: "$214k" },
];

const applyActiveNav = () => {
  navLinks.forEach((link) => {
    if (link.dataset.page === page) {
      link.classList.add("active");
    }
  });
};

const toggleSidebar = () => {
  document.body.classList.toggle("sidebar-open");
};

const setTheme = (mode) => {
  if (mode === "dim") {
    document.body.classList.add("theme-dim");
  } else {
    document.body.classList.remove("theme-dim");
  }
  if (themeToggle) {
    themeToggle.textContent = mode === "dim" ? "Dim" : "Dark";
  }
  localStorage.setItem("datapulse-theme", mode);
};

const setupThemeToggle = () => {
  const stored = localStorage.getItem("datapulse-theme");
  setTheme(stored === "dim" ? "dim" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.body.classList.contains("theme-dim") ? "dark" : "dim";
      setTheme(next);
    });
  }
};

const setupSidebarToggle = () => {
  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", toggleSidebar);
  }
  if (overlay) {
    overlay.addEventListener("click", toggleSidebar);
  }
};

const statusClass = (status) => {
  if (status === "Paid") return "success";
  if (status === "Pending") return "pending";
  return "failed";
};

const renderTransactions = () => {
  const body = document.getElementById("transactionsBody");
  if (!body) return;
  body.innerHTML = transactions
    .map(
      (item) =>
        `<tr>
          <td>${item.customer}</td>
          <td>${item.order}</td>
          <td><span class="badge ${statusClass(item.status)}">${item.status}</span></td>
          <td>${item.amount}</td>
          <td>${item.channel}</td>
        </tr>`
    )
    .join("");
};

const renderOrders = () => {
  const body = document.getElementById("ordersBody");
  if (!body) return;
  body.innerHTML = orders
    .map(
      (item) =>
        `<tr>
          <td>${item.customer}</td>
          <td>${item.order}</td>
          <td>${item.items}</td>
          <td><span class="badge ${statusClass(item.status)}">${item.status}</span></td>
          <td>${item.amount}</td>
        </tr>`
    )
    .join("");
};

const renderTopProducts = () => {
  const body = document.getElementById("productsBody");
  if (!body) return;
  body.innerHTML = topProducts
    .map(
      (item) =>
        `<tr>
          <td>${item.name}</td>
          <td>${item.units}</td>
          <td>${item.revenue}</td>
        </tr>`
    )
    .join("");
};

const chartColors = () => {
  const styles = getComputedStyle(document.body);
  return {
    accent: styles.getPropertyValue("--accent").trim(),
    accent2: styles.getPropertyValue("--accent-2").trim(),
    muted: styles.getPropertyValue("--muted").trim(),
  };
};

const createLineChart = (canvasId, labels, data, label) => {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !window.Chart) return;
  const { accent, accent2, muted } = chartColors();
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 0, 260);
  gradient.addColorStop(0, "rgba(59, 130, 246, 0.4)");
  gradient.addColorStop(1, "rgba(59, 130, 246, 0)");

  new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label,
          data,
          borderColor: accent,
          backgroundColor: gradient,
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "rgba(10, 18, 42, 0.9)",
          borderColor: accent2,
          borderWidth: 1,
          titleColor: "#fff",
          bodyColor: "#cbd5f5",
        },
      },
      scales: {
        x: {
          grid: { color: "rgba(59, 130, 246, 0.08)" },
          ticks: { color: muted, font: { size: 10 } },
        },
        y: {
          grid: { color: "rgba(59, 130, 246, 0.08)" },
          ticks: { color: muted, font: { size: 10 } },
        },
      },
    },
  });
};

const createBarChart = (canvasId, labels, data, label) => {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !window.Chart) return;
  const { accent, accent2, muted } = chartColors();

  new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label,
          data,
          backgroundColor: [accent, accent2, "rgba(59, 130, 246, 0.55)", "rgba(56, 189, 248, 0.4)"],
          borderRadius: 10,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: muted, font: { size: 10 } },
        },
        y: {
          grid: { color: "rgba(59, 130, 246, 0.08)" },
          ticks: { color: muted, font: { size: 10 } },
        },
      },
    },
  });
};

const createDoughnutChart = (canvasId, labels, data) => {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !window.Chart) return;
  const { accent, accent2 } = chartColors();

  new Chart(canvas, {
    type: "doughnut",
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: [accent, accent2, "rgba(59, 130, 246, 0.6)", "rgba(56, 189, 248, 0.4)"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "70%",
      plugins: {
        legend: { position: "bottom", labels: { color: "#94a3b8", boxWidth: 10 } },
      },
    },
  });
};

const renderCharts = () => {
  const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  createLineChart("salesChart", monthLabels, analyticsData.revenue, "Revenue");
  createBarChart("activityChart", ["Organic", "Paid", "Email", "Referral"], analyticsData.channels, "Channels");
  createLineChart("revenueChart", monthLabels, analyticsData.revenue, "Revenue");
  createLineChart("ordersChart", monthLabels, analyticsData.orders, "Orders");
  createDoughnutChart("channelChart", ["Organic", "Paid", "Email", "Referral"], analyticsData.channels);
  createLineChart("retentionChart", monthLabels, analyticsData.activity, "Active Users");
};

const clearLoading = () => {
  setTimeout(() => {
    document.body.classList.remove("is-loading");
  }, 900);
};

applyActiveNav();
setupSidebarToggle();
setupThemeToggle();
renderTransactions();
renderOrders();
renderTopProducts();
renderCharts();
clearLoading();
