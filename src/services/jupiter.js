import { JUPITER_PRICE_API, TOKENS } from '../config';

/**
 * Fetch price for a token from Jupiter Price API
 */
export async function getTokenPrice(mint) {
  try {
    const response = await fetch(`${JUPITER_PRICE_API}/price?ids=${mint}`);
    const data = await response.json();
    return data.data?.[mint]?.price || 0;
  } catch (err) {
    console.error(`Failed to fetch price for ${mint}:`, err);
    return 0;
  }
}

/**
 * Fetch multiple token prices at once
 */
export async function getMultiplePrices(mints) {
  try {
    const ids = mints.join(',');
    const response = await fetch(`${JUPITER_PRICE_API}/price?ids=${ids}`);
    const data = await response.json();
    return data.data || {};
  } catch (err) {
    console.error('Failed to fetch prices:', err);
    return {};
  }
}

/**
 * Get a swap quote from Jupiter
 */
export async function getSwapQuote(inputMint, outputMint, amount, slippageBps = 50) {
  try {
    const params = new URLSearchParams({
      inputMint,
      outputMint,
      amount: Math.floor(amount).toString(),
      slippageBps: slippageBps.toString(),
    });
    const response = await fetch(`https://quote-api.jup.ag/v6/quote?${params}`);
    if (!response.ok) {
      throw new Error(`Quote failed: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    console.error('Failed to get swap quote:', err);
    throw err;
  }
}

/**
 * Get swap transaction from Jupiter
 */
export async function getSwapTransaction(quoteResponse, userPublicKey) {
  try {
    const response = await fetch('https://quote-api.jup.ag/v6/swap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        quoteResponse,
        userPublicKey,
        wrapAndUnwrapSol: true,
        dynamicComputeUnitLimit: true,
        prioritizationFeeLamports: 'auto',
      }),
    });
    if (!response.ok) {
      throw new Error(`Swap transaction failed: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    console.error('Failed to get swap transaction:', err);
    throw err;
  }
}

/**
 * Get price chart data from Jupiter (simulated with time-based fetch)
 */
export async function getPriceHistory(mint, days = 30) {
  // Jupiter doesn't have a historical price API
  // We generate mock data points for the chart since real historical data
  // would require a premium API like Birdeye or CoinGecko
  try {
    const currentPrice = await getTokenPrice(mint);
    if (!currentPrice) return [];

    const points = [];
    const now = Date.now();
    const interval = (days * 24 * 60 * 60 * 1000) / 30;

    for (let i = 0; i < 30; i++) {
      const variation = 1 + (Math.random() - 0.5) * 0.15; // ±7.5% random variation
      points.push({
        timestamp: now - (30 - i) * interval,
        value: currentPrice * variation,
      });
    }
    return points;
  } catch (err) {
    console.error('Failed to get price history:', err);
    return [];
  }
}
