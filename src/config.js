// Configuration for EitherWay dApp
// Uses environment variables with sensible defaults

export const HELIUS_API_KEY = import.meta.env.VITE_HELIUS_API_KEY || '';
export const HELIUS_RPC_URL = HELIUS_API_KEY
  ? `https://mainnet.helius-rpc.com/?api-key=${HELIUS_API_KEY}`
  : 'https://api.mainnet-beta.solana.com';

export const JUPITER_PRICE_API = 'https://price.jup.ag/v6';
export const JUPITER_QUOTE_API = 'https://quote-api.jup.ag/v6';
export const JUPITER_SWAP_API = 'https://quote-api.jup.ag/v6/swap';

// Known token mints
export const TOKENS = {
  SOL: 'So11111111111111111111111111111111111111112',
  USDC: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
  USDT: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
  BONK: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
  JTO: 'jtojtomepa8beP8AuQc6eXt5FriJwfFMwQx2v2f9mDJ',
  JUP: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
  RNDR: 'rndrizKT3MK1iimdxRdWabcF7Zg7QR5MARgfbtdMJkE',
  PYTH: 'HZ1JovNiVvGrGNiiYvEozEVgZ58txU1mKSFfpGmNzVXd',
  WIF: 'EKpQGSJtjMFqWZvSfojXpdNdG1QCpPG3LmhBxs1BXm7g',
  MNGO: 'MangoCzJ36AjZyKwVj3VnYU4GTonjfVEnJmvvWaxLac',
  RAY: '4k3Dyjzvz8plyq5mgHggN8PGMj7jKyW5P7hKABE2XCNQ',
};

// Token metadata (name, symbol, logo)
export const TOKEN_METADATA = {
  [TOKENS.SOL]: { symbol: 'SOL', name: 'Solana', decimals: 9, logo: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png' },
  [TOKENS.USDC]: { symbol: 'USDC', name: 'USD Coin', decimals: 6, logo: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png' },
  [TOKENS.USDT]: { symbol: 'USDT', name: 'Tether USD', decimals: 6 },
  [TOKENS.BONK]: { symbol: 'BONK', name: 'Bonk', decimals: 5 },
  [TOKENS.JTO]: { symbol: 'JTO', name: 'Jito', decimals: 9 },
  [TOKENS.JUP]: { symbol: 'JUP', name: 'Jupiter', decimals: 6 },
  [TOKENS.RNDR]: { symbol: 'RNDR', name: 'Render', decimals: 8 },
  [TOKENS.PYTH]: { symbol: 'PYTH', name: 'Pyth Network', decimals: 6 },
  [TOKENS.WIF]: { symbol: 'WIF', name: 'dogwifhat', decimals: 6 },
  [TOKENS.MNGO]: { symbol: 'MNGO', name: 'Mango', decimals: 6 },
  [TOKENS.RAY]: { symbol: 'RAY', name: 'Raydium', decimals: 6 },
};

export const COMMITMENT = 'confirmed';
export const NETWORK = 'mainnet-beta';
