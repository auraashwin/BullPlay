# BullPlay — Stock Market Simulator

A browser-based stock-trading simulator for practicing basic portfolio and transaction logic with virtual money. It uses plain HTML, CSS, and JavaScript, with Chart.js for historical price visualisation and Twelve Data for market data.

## Features

- Starts with ₹100,000 in virtual cash.
- Simulates buying and selling AAPL, MSFT, and TSLA shares.
- Tracks cash, share quantities, and estimated portfolio value in the current browser session.
- Requests price data from Twelve Data and refreshes prices periodically.
- Displays a historical price chart using Chart.js.

## Tech stack

- HTML5 and CSS3
- Vanilla JavaScript
- Chart.js
- Twelve Data API

## Run locally

1. Clone the repository.
2. Open `index.html` through a local development server.
3. Configure a Twelve Data API key before using the live price and chart requests.

**API key warning:** Never commit a real API key to a public repository. The browser-based implementation exposes any key included in client-side JavaScript to visitors. For a public deployment, move market-data requests behind a backend service and keep the key in a server-side environment variable. The key previously present in the repository should be revoked/rotated; replacing it in the latest commit does not erase it from Git history.

## Current limitations

- Trades and portfolio state are held in JavaScript memory and are lost when the page is refreshed.
- This is a learning simulator, not a brokerage or financial product.
- It does not model fees, taxes, slippage, order books, or guaranteed real-time execution.
- API availability and rate limits depend on the Twelve Data plan.
- Add input validation, loading/error states, tests, and a backend proxy before public deployment.

## Project files

- `index.html` — page structure
- `style.css` — styling
- `script.js` — simulated trading and price updates
- `chart.js` — historical chart rendering

