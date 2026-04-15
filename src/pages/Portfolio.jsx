import { motion } from 'framer-motion';
import { RefreshCw, PieChart } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import TokenRow from '../components/TokenRow';
import { formatUsd } from '../utils/formatters';

export default function Portfolio() {
  const { tokens, totalValue, loading, refresh } = usePortfolioData();

  const sortedTokens = [...tokens].sort((a, b) => (b.valueUsd || 0) - (a.valueUsd || 0));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Portfolio</h1>
          <p className="text-solana-muted text-sm mt-1">
            Total Value: {formatUsd(totalValue)}
          </p>
        </div>
        <button onClick={refresh} disabled={loading} className="btn-secondary flex items-center gap-2">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Allocation Bar */}
      <div className="card mb-6">
        <div className="flex items-center gap-2 mb-3">
          <PieChart size={18} className="text-solana-purple" />
          <h2 className="text-sm font-semibold">Allocation</h2>
        </div>
        <div className="h-4 rounded-full bg-solana-dark overflow-hidden flex">
          {sortedTokens.slice(0, 8).map((token) => (
            <div
              key={token.mint}
              className="h-full transition-all duration-500"
              style={{
                width: `${token.allocation || 0}%`,
                background: `hsl(${(sortedTokens.indexOf(token) * 47) % 360}, 70%, 60%)`,
              }}
              title={`${token.symbol}: ${(token.allocation || 0).toFixed(1)}%`}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-3 mt-3">
          {sortedTokens.slice(0, 8).map((token, i) => (
            <div key={token.mint} className="flex items-center gap-1.5">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: `hsl(${(i * 47) % 360}, 70%, 60%)` }}
              />
              <span className="text-xs text-solana-muted">{token.symbol} {(token.allocation || 0).toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Token List */}
      <div className="card">
        <div className="flex items-center justify-between py-2 px-2 border-b border-solana-border mb-2">
          <span className="stat-label">Token</span>
          <div className="flex items-center gap-8">
            <span className="stat-label">Balance</span>
            <span className="stat-label w-20 text-right">24h</span>
            <span className="stat-label w-24 text-right hidden md:block">Allocation</span>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3 py-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton h-14 w-full" />
            ))}
          </div>
        ) : sortedTokens.length > 0 ? (
          <div>
            {sortedTokens.map((token) => (
              <TokenRow key={token.mint} token={token} />
            ))}
          </div>
        ) : (
          <p className="text-solana-muted text-sm py-8 text-center">No tokens found in your wallet</p>
        )}
      </div>
    </motion.div>
  );
}
