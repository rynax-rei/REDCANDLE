# MarketLab

**An educational paper-trading simulator for Indian-market concepts**

MarketLab is a browser-based learning environment for exploring order types, portfolio accounting, price movements, and leveraged-product mechanics with virtual capital and synthetic prices.

The repository is named REDCANDLE; the application is presented as **MarketLab**.

> **Important:** MarketLab is an educational simulator. It is not connected to NSE/BSE market feeds or a brokerage account, and it does not provide investment recommendations.

## Product scope

The application provides a contained environment to practise basic trading workflows without placing real orders or risking real capital.

### Current features

| Capability | Behaviour |
|---|---|
| Order simulation | Simulated market and limit orders |
| Product illustrations | Delivery, intraday (5× illustration), and MTF (2× illustration) |
| Market overview | Synthetic session prices and gainers/losers |
| Price visualisation | Interactive price-path chart |
| Learning guide | Searchable glossary and leverage explainer |
| Market Academy | Multi-timeframe concepts, intraday/MTF education, six strategy playbooks, candlestick basics, market-driver explainers and a learning-style self-check |
| Portfolio | Virtual holdings and portfolio value |
| Performance | Per-trade and overall profit/loss views |
| Activity | Transaction history |

## Architecture

The application is a static browser frontend. GitHub Pages publishes the frontend/ directory as the site root.

~~~mermaid
flowchart TD
    A[Browser] --> B[frontend/index.html]
    B --> C[frontend/script.js]
    C --> D[Simulation state and calculations]
    C --> E[frontend/market-hours.mjs]
    B --> F[frontend/style.css]
    D --> G[Portfolio and transaction views]
~~~

There is no broker integration or live exchange data connection. The Market Academy currently contains static educational material and official-source links; it does not display live quotes or a live news feed.

## Live demo

[Open MarketLab](https://monika14r-m.github.io/MarketLab---stock-simulator/)

The deployed site is an educational demonstration. It uses synthetic market data and simplified trading assumptions.

## Run locally

Requirements:
- A modern web browser.
- Node.js 22 or newer for the market-hours test suite.
- Python for frontend asset tests.

~~~bash
git clone https://github.com/monika14r-m/REDCANDLE.git
cd REDCANDLE
npx serve frontend
~~~

Open the local URL printed by the server.

## Project structure

~~~text
REDCANDLE/
├── .github/workflows/   # Automated test and Pages workflows
├── frontend/
│   ├── index.html
│   ├── script.js
│   ├── market-hours.mjs
│   └── style.css
├── tests/
│   ├── test_frontend_assets.py
│   └── market-hours.test.mjs
└── README.md
~~~

## Validation

Run the same test commands used by the repository CI workflow:

~~~bash
node --test tests/market-hours.test.mjs
python -m unittest discover -s tests -v
~~~

The tests cover market-hours behaviour and frontend asset checks. Passing tests does not validate the simulator against a real exchange or broker.

## Simulation assumptions

- The session clock models regular Indian cash-market weekdays from 09:15 to 15:30 in Asia/Kolkata.
- Exchange holidays and special trading sessions are not modelled.
- Watchlist prices are synthetic; they are not live or delayed NSE/BSE quotes.
- Intraday exposure is illustrated at 5× and open intraday positions are auto-squared at the simulated session close.
- MTF exposure is illustrated at 2×. Financing interest, broker-specific eligibility, haircuts, maintenance margins, and pledge rules are not modelled.
- Delivery uses 1× exposure.
- Market orders include 0.1% simulated slippage and a flat ₹10 simulated commission.
- Limit orders do not model an order book or partial fills.
- Taxes, liquidity, spreads, brokerage schedules, market impact, and exchange-specific operational rules are outside the current simulation.

These assumptions simplify real market mechanics and should not be used to estimate actual trading costs or outcomes.

## Roadmap

- [x] Basic virtual portfolio management
- [x] Simulated order execution
- [x] Transaction tracking
- [ ] Portfolio analytics and historical performance metrics
- [ ] Verified market-data integration for Indian indices, gold and silver (provider, licensing, timestamps and caching)\n- [ ] Curated India/global news feed with source attribution and market-impact context\n- [ ] Strategy comparison tools
- [ ] Configurable market-event scenarios
- [ ] Expanded risk-management exercises

## Contributing

Bug reports and focused pull requests are welcome. For significant changes, open an issue first and describe the intended behaviour and test coverage.

## Disclaimer

MarketLab is for educational purposes only. It does not execute real trades, connect to a broker, provide financial advice, or guarantee that simulated outcomes resemble real-market results.

## License

MIT. See LICENSE for details.
