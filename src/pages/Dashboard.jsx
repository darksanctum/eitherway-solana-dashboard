import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { motion } from 'framer-motion';
import { BarChart3, Wallet, RefreshCw, TrendingUp } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import StatCard from '../components/StatCard';
import PortfolioChart from '../components/PortfolioChart';
import TokenRow from '../components/TokenRow';
import TransactionRow from '../components/TransactionRow';
import { formatUsd, shortenAddress } from '../utils/formatters';

export default function Dashboard() {
  const { publicKey } = useWallet();
  const { solBalance, tokens, totalValue, transactions, portfolioHistory, loading, refresh, lastUpdated } = usePortfolioData();

  const topTokens = tokens.slice(0, 5);
  const recentTxs = transactions.slice(0, 5).map((tx) => ({
    signature: tx.signature,
    type: 'unknown',
    description: `Slot ${tx.slot}`,
    status: tx.err ? 'failed' : 'confirmed',
    timestamp: tx.blockTime,
  }));

  const solToken = tokens.find((t) => t.symbol === 'SOL');
  const tokenCount = tokens.filter((t) => t.symbol !== 'SOL').length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-solana-muted text-sm mt-1">
            {publicKey ? `Connected: ${shortenAddress(publicKey.toBase58())}` : ''}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs text-solana-muted hidden sm:block">
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={refresh}
            disabled={loading}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Portfolio Value"
          value={formatUsd(totalValue)}
          change={null}
          icon={Wallet}
          loading={loading}
        />
        <StatCard
          title="SOL Balance"
          value={solBalance.toFixed(4)}
          suffix=" SOL"
          icon={TrendingUp}
          loading={loading}
        />
        <StatCard
          title="Tokens Held"
          value={tokenCount}
          change={null}
          icon={BarChart3}
          loading={loading}
        />
        <StatCard
          title="SOL Price"
          value={solToken?.priceUsd ? `$${solToken.priceUsd.toFixed(2)}` : '—'}
          change={null}
          icon={TrendingUp}
          loading={loading}
        />
      </div>

      {/* Chart */}
      <div className="mb-8">
        <PortfolioChart data={portfolioHistory} loading={loading} />
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Holdings */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Top Holdings</h2>
          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="skeleton h-12 w-full" />
              ))}
            </div>
          ) : topTokens.length > 0 ? (
            <div className="space-y-1">
              {topTokens.map((token) => (
                <TokenRow key={token.mint} token={token} />
              ))}
            </div>
          ) : (
            <p className="text-solana-muted text-sm">No tokens found</p>
          )}
        </div>

        {/* Recent Transactions */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="skeleton h-12 w-full" />
              ))}
            </div>
          ) : recentTxs.length > 0 ? (
            <div className="space-y-1">
              {recentTxs.map((tx) => (
                <TransactionRow key={tx.signature} tx={tx} />
              ))}
            </div>
          ) : (
            <p className="text-solana-muted text-sm">No recent transactions</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
