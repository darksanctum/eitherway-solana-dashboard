# EitherWay dApp — Solana DeFi Dashboard

> Your Solana DeFi command center. Portfolio analytics, DeFi positions, token swaps, and transaction history — all in one dashboard.

![Solana](https://img.shields.io/badge/Solana-mainnet-9945FF?style=flat-square)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Overview

EitherWay is a production-quality Solana dApp that serves as a comprehensive wallet command center. It provides real-time portfolio tracking, DeFi position monitoring, Jupiter-powered token swaps, and human-readable transaction history.

## Features

### 📊 Dashboard
- Real-time portfolio value with 30-day sparkline chart
- SOL balance and token count at a glance
- Top holdings with allocation percentages
- Recent transaction feed with status indicators

### 💼 Portfolio
- Full token inventory with USD values
- Allocation bar chart showing distribution
- Sorted by value with 24h change indicators
- Supports all SPL tokens in your wallet

### 🔄 Token Swap
- Jupiter Aggregator integration for best-price execution
- Select from 10+ popular Solana tokens
- Configurable slippage tolerance (0.25%, 0.5%, 1%, 3%)
- Quote preview with price impact and route info
- One-click swap with wallet signature

### ⬡ DeFi Positions
- View lending, staking, LP, and perp positions
- APY tracking and PnL display
- Protocol-level breakdown with external links
- Weighted portfolio APY calculation

### 📝 Transaction History
- Recent transactions with confirmation status
- Solscan links for detailed view
- Timestamp and slot information
- Auto-refresh every 30 seconds

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + React Router 6 |
| Styling | Tailwind CSS 3 with custom theme |
| Charts | Recharts (area, bar, pie) |
| Animations | Framer Motion |
| Wallet | Solana Wallet Adapter (Phantom, Solflare, Ledger) |
| RPC | Helius (with public fallback) |
| Prices | Jupiter Price API v6 |
| Swaps | Jupiter Swap API v6 |
| Icons | Lucide React |
| Build | Vite 5 with code splitting |

## Project Structure

```
eitherway-dapp/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Layout.jsx          # Sidebar + mobile nav shell
│   │   ├── PortfolioChart.jsx   # Recharts area chart
│   │   ├── StatCard.jsx         # Metric display card
│   │   ├── TokenRow.jsx         # Token list item
│   │   ├── TransactionRow.jsx   # Transaction list item
│   │   └── WalletProvider.jsx   # Solana wallet context
│   ├── hooks/
│   │   └── usePortfolioData.jsx # Global state + data fetching
│   ├── pages/
│   │   ├── Dashboard.jsx        # Main overview page
│   │   ├── Defi.jsx             # DeFi positions tracker
│   │   ├── Landing.jsx          # Hero/landing page
│   │   ├── Portfolio.jsx        # Full token portfolio
│   │   ├── Swap.jsx             # Jupiter swap interface
│   │   └── Transactions.jsx     # Transaction history
│   ├── services/
│   │   ├── jupiter.js           # Jupiter Price & Swap API
│   │   └── solana.js            # RPC calls (balance, tokens, txs)
│   ├── utils/
│   │   └── formatters.js        # Number/address formatting
│   ├── App.jsx                  # Routes + auth guard
│   ├── config.js                # RPC URLs, token mints, constants
│   ├── index.css                # Tailwind + custom styles
│   └── main.jsx                 # React entry point
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- A Solana wallet (Phantom, Solflare, or Ledger)

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/eitherway-dapp.git
cd eitherway-dapp

# Install dependencies
npm install

# (Optional) Set up Helius RPC for better performance
cp .env.example .env
# Edit .env and add your Helius API key
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_HELIUS_API_KEY=your_helius_api_key_here
```

> Without a Helius key, the app falls back to the public Solana RPC which has rate limits. Get a free Helius key at [dev.helius.xyz](https://dev.helius.xyz).

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run preview  # Preview the build locally
```

## API Integrations

### Jupiter Price API
- **Endpoint**: `https://price.jup.ag/v6/price?ids={mint}`
- **Usage**: Fetches real-time token prices for portfolio valuation
- **Rate Limit**: Free tier available

### Jupiter Swap API
- **Quote**: `https://quote-api.jup.ag/v6/quote`
- **Swap**: `https://quote-api.jup.ag/v6/swap`
- **Usage**: Gets best swap routes and builds swap transactions

### Solana RPC (via Helius)
- **Balance queries**: SOL and SPL token balances
- **Transaction history**: Recent signatures and parsed transactions
- **DAS API**: Enhanced asset data (with Helius)

## Extending the dApp

### Add New Tokens
Edit `src/config.js` to add new token mints and metadata:
```js
export const TOKENS = {
  // ...existing tokens
  YOUR_TOKEN: 'YourTokenMintAddress...',
};

export const TOKEN_METADATA = {
  // ...
  [TOKENS.YOUR_TOKEN]: { symbol: 'TKN', name: 'Your Token', decimals: 9 },
};
```

### Integrate Real DeFi Positions
Replace mock data in `src/pages/Defi.jsx` with on-chain reads:
1. **Kamino**: Read obligation accounts via their SDK
2. **MarginFi**: Use `@mrgnlabs/marginfi-client`
3. **Drift**: Use `@drift-labs/sdk`
4. **Marinade**: Use `@marinade.finance/marinade-ts-sdk`

### Add Historical Price Data
For real portfolio charts, integrate:
- **Birdeye API**: Historical OHLCV data
- **CoinGecko API**: Historical prices with free tier
- **Helius DAS**: Parse historical transaction values

## Security

- Non-custodial: Private keys never leave your wallet
- All transactions require explicit wallet approval
- No backend server or database — fully client-side
- Swap transactions are built by Jupiter and verified client-side

## Deployment

### Vercel
```bash
npm run build
# Deploy the dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy dist/ to Netlify with SPA redirect: /* → /index.html
```

### GitHub Pages
```bash
# Add to vite.config.js: base: '/eitherway-dapp/'
npm run build
# Deploy dist/ to gh-pages branch
```

## License

MIT License — free to use, modify, and distribute.

## Acknowledgments

- [Solana Wallet Adapter](https://github.com/solana-labs/wallet-adapter) — Wallet connection
- [Jupiter Aggregator](https://jup.ag) — Token pricing and swaps
- [Helius](https://helius.xyz) — Enhanced Solana RPC
- [Recharts](https://recharts.org) — Chart library
- [Tailwind CSS](https://tailwindcss.com) — Styling
- [Lucide](https://lucide.dev) — Icons
