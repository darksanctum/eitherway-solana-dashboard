import { motion } from 'framer-motion';
import { usePortfolioData } from '../hooks/usePortfolioData';
import TransactionRow from '../components/TransactionRow';
import { RefreshCw, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';

export default function Transactions() {
  const { transactions, loading, refresh } = usePortfolioData();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Transaction History</h1>
          <p className="text-solana-muted text-sm mt-1">
            {transactions.length} recent transactions
          </p>
        </div>
        <button onClick={refresh} disabled={loading} className="btn-secondary flex items-center gap-2">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      <div className="card">
        {loading ? (
          <div className="space-y-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="skeleton h-14 w-full" />
            ))}
          </div>
        ) : transactions.length > 0 ? (
          <div>
            {transactions.map((tx) => (
              <div key={tx.signature} className="group">
                <div className="flex items-center justify-between py-3 px-2 hover:bg-solana-dark/30 rounded-xl transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${
                      tx.err ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                    }`}>
                      {tx.err ? '✕' : '✓'}
                    </div>
                    <div>
                      <p className="text-sm font-medium font-mono">
                        {tx.signature.slice(0, 12)}...{tx.signature.slice(-8)}
                      </p>
                      <p className="text-xs text-solana-muted">
                        Slot {tx.slot?.toLocaleString()}
                        {tx.blockTime && ` · ${format(new Date(tx.blockTime * 1000), 'MMM d, HH:mm:ss')}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`badge ${tx.confirmationStatus === 'confirmed' ? 'badge-green' : 'badge-purple'}`}>
                      {tx.confirmationStatus}
                    </span>
                    <a
                      href={`https://solscan.io/tx/${tx.signature}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-solana-muted hover:text-white transition-colors p-1 opacity-0 group-hover:opacity-100"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-solana-muted">
            <p className="text-lg mb-2">No transactions found</p>
            <p className="text-sm">Transaction history will appear here once you make your first transaction</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
