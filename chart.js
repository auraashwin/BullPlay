const canvas = document.getElementById("stockChart");
const chartStatus = document.getElementById("chart-status");
let stockChart;

document.getElementById("chart-stock").addEventListener("change", updateChart);

async function updateChart() {
  const symbol = document.getElementById("chart-stock").value;
  if (!apiKey || apiKey === "YOUR_TWELVE_DATA_API_KEY") {
    if (chartStatus) chartStatus.textContent = "Add a Twelve Data API key to load chart history.";
    return;
  }
  if (chartStatus) chartStatus.textContent = "Loading chart history…";
  try {
    const url = new URL("https://api.twelvedata.com/time_series");
    url.searchParams.set("symbol", symbol);
    url.searchParams.set("interval", "1day");
    url.searchParams.set("apikey", apiKey);
    url.searchParams.set("outputsize", "30");
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Chart request failed (${response.status}).`);
    const data = await response.json();
    if (!Array.isArray(data.values) || data.values.length === 0) {
      throw new Error(data.message || "No historical data was returned.");
    }

    const values = [...data.values].reverse();
    const labels = values.map(item => item.datetime);
    const prices = values.map(item => Number(item.close));
    if (prices.some(price => !Number.isFinite(price))) {
      throw new Error("The provider returned invalid price data.");
    }

    if (stockChart) stockChart.destroy();
    stockChart = new Chart(canvas.getContext("2d"), {
      type: "line",
      data: {
        labels,
        datasets: [{
          label: `${symbol} Price`,
          data: prices,
          borderColor: "blue",
          fill: false,
          tension: 0.1
        }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });
    if (chartStatus) chartStatus.textContent = "Chart updated.";
  } catch (error) {
    if (chartStatus) chartStatus.textContent = `Chart unavailable: ${error.message}`;
    console.error(error);
  }
}

updateChart();
