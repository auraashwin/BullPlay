// Demo-only client configuration. A real key is visible to every browser visitor.
// Use a server-side proxy before deploying this app publicly.
const apiKey = "YOUR_TWELVE_DATA_API_KEY";
const API_BASE = "https://api.twelvedata.com";

let cash = 100000;
const stocks = [
  { symbol: "AAPL", name: "Apple", shares: 0, price: null },
  { symbol: "MSFT", name: "Microsoft", shares: 0, price: null },
  { symbol: "TSLA", name: "Tesla", shares: 0, price: null },
];

function renderStocks() {
  const stockDiv = document.getElementById("stocks");
  stockDiv.replaceChildren();
  stocks.forEach((stock, i) => {
    const card = document.createElement("div");
    card.className = "stock";
    card.innerHTML = `
      <h3>${stock.symbol} (${stock.name})</h3>
      <p>Price: ₹<span id="price-${i}">Loading…</span></p>
      <p>Shares Owned: <span id="owned-${i}">0</span></p>
      <input id="qty-${i}" type="number" min="1" step="1" placeholder="Qty" aria-label="Quantity for ${stock.symbol}" />
      <button type="button" id="buy-${i}">Buy</button>
      <button type="button" id="sell-${i}">Sell</button>
    `;
    card.querySelector(`#buy-${i}`).addEventListener("click", () => buyStock(i));
    card.querySelector(`#sell-${i}`).addEventListener("click", () => sellStock(i));
    stockDiv.appendChild(card);
  });
}

function updateDisplay() {
  document.getElementById("cash").textContent = `₹${cash.toFixed(2)}`;
  let totalValue = cash;
  stocks.forEach((stock, i) => {
    document.getElementById(`price-${i}`).textContent =
      Number.isFinite(stock.price) ? stock.price.toFixed(2) : "Unavailable";
    document.getElementById(`owned-${i}`).textContent = stock.shares;
    if (Number.isFinite(stock.price)) totalValue += stock.shares * stock.price;
  });
  document.getElementById("value").textContent = `₹${totalValue.toFixed(2)}`;
}

async function fetchPrices() {
  const status = document.getElementById("market-status");
  if (!apiKey || apiKey === "YOUR_TWELVE_DATA_API_KEY") {
    if (status) status.textContent = "Add a Twelve Data API key to load market prices.";
    updateDisplay();
    return;
  }
  try {
    const symbols = stocks.map(stock => stock.symbol).join(",");
    const url = new URL(`${API_BASE}/price`);
    url.searchParams.set("symbol", symbols);
    url.searchParams.set("apikey", apiKey);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Market data request failed (${response.status}).`);
    const data = await response.json();
    if (data.status === "error") throw new Error(data.message || "Market data provider error.");
    for (const stock of stocks) {
      const raw = data[stock.symbol]?.price;
      const price = Number(raw);
      if (Number.isFinite(price) && price > 0) stock.price = price;
    }
    if (status) status.textContent = "Market prices updated.";
  } catch (error) {
    if (status) status.textContent = `Price update failed: ${error.message}`;
    console.error(error);
  }
  updateDisplay();
}

function readQuantity(index) {
  const input = document.getElementById(`qty-${index}`);
  const qty = Number(input.value);
  if (!Number.isSafeInteger(qty) || qty <= 0) {
    alert("Enter a whole-number quantity greater than zero.");
    return null;
  }
  return qty;
}

function buyStock(index) {
  const stock = stocks[index];
  if (!Number.isFinite(stock.price) || stock.price <= 0) {
    alert("A valid market price is not available yet.");
    return;
  }
  const qty = readQuantity(index);
  if (qty === null) return;
  const cost = qty * stock.price;
  if (cash < cost) return alert("Not enough cash.");
  cash = Number((cash - cost).toFixed(2));
  stock.shares += qty;
  updateDisplay();
}

function sellStock(index) {
  const stock = stocks[index];
  if (!Number.isFinite(stock.price) || stock.price <= 0) {
    alert("A valid market price is not available yet.");
    return;
  }
  const qty = readQuantity(index);
  if (qty === null) return;
  if (stock.shares < qty) return alert("Not enough shares.");
  cash = Number((cash + qty * stock.price).toFixed(2));
  stock.shares -= qty;
  updateDisplay();
}

renderStocks();
updateDisplay();
fetchPrices();
setInterval(fetchPrices, 60000);
