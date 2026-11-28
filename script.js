const dayInMs = 24 * 60 * 60 * 1000;
const today = new Date();
today.setHours(12, 0, 0, 0);

function daysAgo(days) {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date;
}

const orders = [
  { id: "ORD-2841", customer: "Olivia Rhye", initials: "OR", product: "Canvas Tote Bag", date: daysAgo(0), status: "Paid", amount: 84.00, region: "North America", channel: "Online store", visits: 31 },
  { id: "ORD-2840", customer: "Phoenix Baker", initials: "PB", product: "Ceramic Coffee Set", date: daysAgo(1), status: "Paid", amount: 128.50, region: "Europe", channel: "Instagram", visits: 28 },
  { id: "ORD-2839", customer: "Lana Steiner", initials: "LS", product: "Everyday Backpack", date: daysAgo(2), status: "Pending", amount: 96.00, region: "North America", channel: "Online store", visits: 37 },
  { id: "ORD-2838", customer: "Demi Wilkinson", initials: "DW", product: "Linen Table Runner", date: daysAgo(3), status: "Paid", amount: 54.00, region: "Asia Pacific", channel: "Marketplace", visits: 29 },
  { id: "ORD-2837", customer: "Candice Wu", initials: "CW", product: "Ceramic Coffee Set", date: daysAgo(5), status: "Refunded", amount: 128.50, region: "Europe", channel: "Instagram", visits: 25 },
  { id: "ORD-2836", customer: "Natali Craig", initials: "NC", product: "Canvas Tote Bag", date: daysAgo(8), status: "Paid", amount: 42.00, region: "North America", channel: "Online store", visits: 32 },
  { id: "ORD-2835", customer: "Drew Cano", initials: "DC", product: "Everyday Backpack", date: daysAgo(11), status: "Paid", amount: 96.00, region: "Asia Pacific", channel: "Marketplace", visits: 34 },
  { id: "ORD-2834", customer: "Orlando Diggs", initials: "OD", product: "Linen Table Runner", date: daysAgo(14), status: "Pending", amount: 72.00, region: "Europe", channel: "Online store", visits: 36 },
  { id: "ORD-2833", customer: "Andi Lane", initials: "AL", product: "Ceramic Coffee Set", date: daysAgo(19), status: "Paid", amount: 128.50, region: "North America", channel: "Instagram", visits: 26 },
  { id: "ORD-2832", customer: "Kate Morrison", initials: "KM", product: "Canvas Tote Bag", date: daysAgo(24), status: "Paid", amount: 42.00, region: "Europe", channel: "Online store", visits: 30 },
  { id: "ORD-2831", customer: "Elena Gilbert", initials: "EG", product: "Everyday Backpack", date: daysAgo(37), status: "Paid", amount: 96.00, region: "Asia Pacific", channel: "Marketplace", visits: 38 },
  { id: "ORD-2830", customer: "Jackie Brown", initials: "JB", product: "Linen Table Runner", date: daysAgo(51), status: "Paid", amount: 54.00, region: "North America", channel: "Online store", visits: 29 },
  { id: "ORD-2829", customer: "Sarah Chen", initials: "SC", product: "Ceramic Coffee Set", date: daysAgo(68), status: "Refunded", amount: 128.50, region: "Europe", channel: "Instagram", visits: 34 },
  { id: "ORD-2828", customer: "Cody Fisher", initials: "CF", product: "Canvas Tote Bag", date: daysAgo(83), status: "Paid", amount: 84.00, region: "North America", channel: "Online store", visits: 31 }
];

const channelColors = {
  "Online store": "#7968ed",
  Instagram: "#f2b84f",
  Marketplace: "#55c5a1",
  "In person": "#f28c96"
};
const searchInput = document.querySelector("#search-input");
const regionFilter = document.querySelector("#region-filter");
const dateFilter = document.querySelector("#date-filter");
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
const compactCurrency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

function filteredOrders() {
  const query = searchInput.value.trim().toLowerCase();
  const region = regionFilter.value;
  const range = dateFilter.value;
  const cutoff = range === "all" ? null : new Date(today.getTime() - (Number(range) - 1) * dayInMs);

  return orders.filter((order) => {
    const matchesSearch = !query || [order.id, order.customer, order.product, order.region, order.channel]
      .some((value) => value.toLowerCase().includes(query));
    const matchesRegion = region === "all" || order.region === region;
    const matchesDate = !cutoff || order.date >= cutoff;
    return matchesSearch && matchesRegion && matchesDate;
  }).sort((a, b) => b.date - a.date);
}

function renderStats(data) {
  const revenue = data.reduce((sum, order) => sum + order.amount, 0);
  const visits = data.reduce((sum, order) => sum + order.visits, 0);
  document.querySelector("#revenue-value").textContent = compactCurrency.format(revenue);
  document.querySelector("#orders-value").textContent = data.length.toLocaleString("en-US");
  document.querySelector("#aov-value").textContent = currency.format(data.length ? revenue / data.length : 0);
  document.querySelector("#conversion-value").textContent = (visits ? data.length / visits * 100 : 0).toFixed(2);
  document.querySelector("#chart-total").textContent = compactCurrency.format(revenue);
}

function renderChart(data) {
  const chart = document.querySelector("#revenue-chart");
  const range = dateFilter.value;
  const rangeDays = range === "all" ? 90 : Number(range);
  const buckets = Array.from({ length: 7 }, (_, index) => {
    const minAge = Math.ceil(rangeDays * (6 - index) / 7);
    const maxAge = Math.ceil(rangeDays * (7 - index) / 7);
    const bucketStart = new Date(today.getTime() - maxAge * dayInMs);
    const amount = data.reduce((sum, order) => {
      const age = Math.round((today - order.date) / dayInMs);
      return age >= minAge && age < maxAge ? sum + order.amount : sum;
    }, 0);
    const label = rangeDays <= 7 ? shortDate.format(new Date(today.getTime() - minAge * dayInMs)) : shortDate.format(bucketStart);
    return { label, amount };
  });
  const maxAmount = Math.max(...buckets.map((bucket) => bucket.amount), 1);
  chart.innerHTML = buckets.map((bucket) => {
    const height = Math.max(3, (bucket.amount / maxAmount) * 112);
    return `<div class="chart-column"><div class="chart-bar" style="height:${height}px" data-value="${currency.format(bucket.amount)}"></div><span>${bucket.label}</span></div>`;
  }).join("");
  chart.setAttribute("aria-label", `Revenue chart showing ${currency.format(data.reduce((sum, order) => sum + order.amount, 0))} from ${rangeDays} days of filtered orders`);
}

function renderChannels(data) {
  const channelTotals = data.reduce((totals, order) => {
    totals[order.channel] = (totals[order.channel] || 0) + 1;
    return totals;
  }, {});
  const channels = Object.keys(channelColors).map((name) => ({ name, count: channelTotals[name] || 0 }));
  const total = data.length || 1;
  let start = 0;
  const gradient = channels.map((channel) => {
    const end = start + channel.count / total * 100;
    const segment = `${channelColors[channel.name]} ${start}% ${end}%`;
    start = end;
    return segment;
  });
  document.querySelector("#channel-donut").style.background = data.length
    ? `conic-gradient(${gradient.join(", ")})`
    : "conic-gradient(#eceef3 0 100%)";
  document.querySelector("#channel-total").textContent = data.length.toLocaleString("en-US");
  document.querySelector("#channel-legend").innerHTML = channels
    .filter((channel) => channel.count || !data.length)
    .map((channel) => `<div class="channel-item"><span class="channel-dot" style="background:${channelColors[channel.name]}"></span><span>${channel.name}</span><strong>${data.length ? Math.round(channel.count / data.length * 100) : 0}%</strong></div>`)
    .join("");
}

function renderTable(data) {
  const body = document.querySelector("#orders-body");
  const emptyState = document.querySelector("#empty-state");
  const table = body.closest("table");
  table.hidden = data.length === 0;
  emptyState.hidden = data.length !== 0;
  body.innerHTML = data.slice(0, 5).map((order) => {
    const statusClass = order.status.toLowerCase();
    return `<tr>
      <td class="order-id">${order.id}</td>
      <td><span class="customer-cell"><span class="customer-avatar">${order.initials}</span>${order.customer}</span></td>
      <td class="product-cell">${order.product}</td>
      <td>${shortDate.format(order.date)}</td>
      <td><span class="status ${statusClass}">${order.status}</span></td>
      <td class="amount-cell">${currency.format(order.amount)}</td>
    </tr>`;
  }).join("");
  const shown = Math.min(data.length, 5);
  document.querySelector("#results-count").textContent = `Showing ${shown} of ${data.length} ${data.length === 1 ? "order" : "orders"}`;
}

function updateDashboard() {
  const data = filteredOrders();
  renderStats(data);
  renderChart(data);
  renderChannels(data);
  renderTable(data);
}

function resetFilters() {
  searchInput.value = "";
  regionFilter.value = "all";
  dateFilter.value = "30";
  updateDashboard();
}

[searchInput, regionFilter, dateFilter].forEach((control) => {
  control.addEventListener(control === searchInput ? "input" : "change", updateDashboard);
});
document.querySelector("#reset-button").addEventListener("click", resetFilters);
document.querySelector("#empty-reset").addEventListener("click", resetFilters);
document.querySelector("#export-button").addEventListener("click", () => {
  const headers = ["Order", "Customer", "Product", "Date", "Status", "Amount", "Region", "Channel"];
  const rows = filteredOrders().map((order) => [
    order.id, order.customer, order.product, order.date.toISOString().slice(0, 10),
    order.status, order.amount.toFixed(2), order.region, order.channel
  ]);
  const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "pulse-orders.csv";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector(".eyebrow").textContent = new Intl.DateTimeFormat("en-US", {
  weekday: "long", month: "long", day: "numeric", year: "numeric"
}).format(today).toUpperCase();
updateDashboard();
