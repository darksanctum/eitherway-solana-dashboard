import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { getSolBalance, getTokenAccounts, getRecentTransactions } from '../services/solana';
import { getMultiplePrices, getPriceHistory } from '../services/jupiter';
import { calculateAllocations, generatePortfolioHistory } from '../utils/formatters';
import { TOKENS, TOKEN_METADATA } from '../config';

const PortfolioContext = createContext(null);

export function usePortfolioData() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolioData must be used within DataProvider');
  return ctx;
}

export function DataProvider({ children }) {
  const { publicKey, connected } = useWallet();

  const [state, setState] = useState({
    solBalance: 0,
    tokens: [],
    totalValue: 0,
    transactions: [],
    portfolioHistory: [],
    loading: true,
    error: null,
    lastUpdated: null,
  });

  const refresh = useCallback(async () => {
    if (!publicKey || !connected) {
      setState((prev) => ({ ...prev, loading: false }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      // Fetch balances in parallel
      const [solBal, tokenAccounts, transactions] = await Promise.all([
        getSolBalance(publicKey),
        getTokenAccounts(publicKey),
        getRecentTransactions(publicKey, 25),
      ]);

      // Collect all mints for price fetch
      const allMints = [TOKENS.SOL, ...tokenAccounts.map((t) => t.mint)];
      const prices = await getMultiplePrices(allMints);

      // Build token list with prices
      const solPrice = prices[TOKENS.SOL]?.price || 0;
      const solValue = solBal * solPrice;

      const pricedTokens = tokenAccounts.map((t) => {
        const price = prices[t.mint]?.price || 0;
        const valueUsd = t.balance * price;
        return {
          ...t,
          priceUsd: price,
          valueUsd,
        };
      });

      // Add SOL as a token entry
      const solEntry = {
        mint: TOKENS.SOL,
        symbol: 'SOL',
        name: 'Solana',
        balance: solBal,
        decimals: 9,
        priceUsd: solPrice,
        valueUsd: solValue,
        logo: TOKEN_METADATA[TOKENS.SOL]?.logo,
      };

      const allTokens = calculateAllocations([solEntry, ...pricedTokens]);
      const totalValue = allTokens.reduce((sum, t) => sum + (t.valueUsd || 0), 0);

      // Generate portfolio history
      const portfolioHistory = generatePortfolioHistory(totalValue, 30);

      setState({
        solBalance: solBal,
        tokens: allTokens,
        totalValue,
        transactions,
        portfolioHistory,
        loading: false,
        error: null,
        lastUpdated: new Date(),
      });
    } catch (err) {
      console.error('Portfolio refresh failed:', err);
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err.message,
      }));
    }
  }, [publicKey, connected]);

  // Auto-refresh on wallet change and every 30s
  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!connected) return;
    const interval = setInterval(refresh, 30000);
    return () => clearInterval(interval);
  }, [connected, refresh]);

  return (
    <PortfolioContext.Provider value={{ ...state, refresh }}>
      {children}
    </PortfolioContext.Provider>
  );
}
