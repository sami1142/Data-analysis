// Sample dataset: Monthly sales in dollars
const salesData = [
  { month: "January", sales: 1200 },
  { month: "February", sales: 900 },
  { month: "March", sales: 1500 },
  { month: "April", sales: 800 },
  { month: "May", sales: 1700 },
  { month: "June", sales: 1400 },
];

// --- Calculate statistics ---
const total = salesData.reduce((sum, item) => sum + item.sales, 0);
const avg = total / salesData.length;
const max = salesData.reduce((a, b) => (a.sales > b.sales ? a : b));
const min = salesData.reduce((a, b) => (a.sales < b.sales ? a : b));

// --- Display stats ---
document.getElementById("totalSales").textContent = `$${total}`;
document.getElementById("avgSales").textContent = `$${avg.toFixed(2)}`;
document.getElementById("maxMonth").textContent = `${max.month} ($${max.sales})`;
document.getElementById("minMonth").textContent = `${min.month} ($${min.sales})`;

// --- Draw simple bar chart ---
const canvas = document.getElementById("salesChart");
const ctx = canvas.getContext("2d");

ctx.fillStyle = "#007bff";
const barWidth = 70;
const spacing = 30;

salesData.forEach((data, index) => {
  const x = index * (barWidth + spacing) + 40;
  const y = canvas.height - data.sales / 2;
  const height = data.sales / 2;

  ctx.fillRect(x, y, barWidth, height);

  // Labels
  ctx.fillStyle = "#000";
  ctx.font = "14px Arial";
  ctx.fillText(data.month, x, canvas.height - 10);
  ctx.fillText(`$${data.sales}`, x, y - 10);
  ctx.fillStyle = "#007bff";
});
