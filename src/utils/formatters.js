/**
 * Utility functions for formatting and display
 */

/**
 * Format a number as USD currency
 */
export function formatUsd(value, decimals = 2) {
  if (value === undefined || value === null) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Format a number with K/M/B suffixes
 */
export function formatCompact(value) {
  if (value === undefined || value === null) return '0';
  if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(2)}K`;
  return value.toFixed(2);
}

/**
 * Shorten a Solana address for display
 */
export function shortenAddress(address, chars = 4) {
  if (!address) return '';
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

/**
 * Format a token balance with appropriate decimals
 */
export function formatTokenBalance(balance, decimals = 4) {
  if (balance === undefined || balance === null) return '0';
  if (balance === 0) return '0';
  if (balance < 0.0001) return '<0.0001';
  return balance.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

/**
 * Calculate allocation percentages from token values
 */
export function calculateAllocations(tokens) {
  const totalValue = tokens.reduce((sum, t) => sum + (t.valueUsd || 0), 0);
  return tokens.map((t) => ({
    ...t,
    allocation: totalValue > 0 ? ((t.valueUsd || 0) / totalValue) * 100 : 0,
  }));
}

/**
 * Generate mock portfolio history data
 * In production, this would come from a backend API or on-chain indexing
 */
export function generatePortfolioHistory(currentValue, days = 30) {
  const points = [];
  const now = Date.now();
  const interval = (days * 24 * 60 * 60 * 1000) / days;

  let runningValue = currentValue * (0.7 + Math.random() * 0.3);

  for (let i = 0; i < days; i++) {
    const change = (Math.random() - 0.45) * 0.05; // slight positive bias
    runningValue = Math.max(runningValue * (1 + change), currentValue * 0.3);
    points.push({
      timestamp: now - (days - i) * interval,
      value: Math.round(runningValue * 100) / 100,
    });
  }
  return points;
}
