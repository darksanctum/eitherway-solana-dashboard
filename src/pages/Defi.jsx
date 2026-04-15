import { motion } from 'framer-motion';
import { Layers, TrendingUp, Droplets, ArrowUpRight, ExternalLink } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { formatUsd } from '../utils/formatters';

const MOCK_DEFI_POSITIONS = [
  {
    protocol: 'Marinade Finance',
    type: 'Liquid Staking',
    symbol: 'mSOL',
    amount: 12.5,
    valueUsd: 2187.50,
    apy: 6.82,
    color: '#14F195',
    url: 'https://marinade.finance',
  },
  {
    protocol: 'Kamino Finance',
    type: 'Lending',
    symbol: 'SOL',
    amount: 8.0,
    valueUsd: 1400.00,
    apy: 3.15,
    color: '#9945FF',
    url: 'https://kamino.finance',
  },
  {
    protocol: 'Orca',
    type: 'LP Position',
    symbol: 'SOL/USDC',
    amount: null,
    valueUsd: 950.25,
    apy: 12.45,
    color: '#6366F1',
    url: 'https://orca.so',
  },
  {
    protocol: 'MarginFi',
    type: 'Borrowing',
    symbol: 'USDC',
    amount: 500,
    valueUsd: 500.00,
    apy: 5.20,
    color: '#F59E0B',
    url: 'https://marginfi.com',
    isDebt: true,
  },
  {
    protocol: 'Drift Protocol',
    type: 'Perp Position',
    symbol: 'SOL-PERP',
    amount: 25,
    valueUsd: 4375.00,
    apy: null,
    color: '#EC4899',
    url: 'https://drift.trade',
    pnl: 312.50,
  },
];

export default function Defi() {
  const { totalValue, loading } = usePortfolioData();

  const defiValue = MOCK_DEFI_POSITIONS.reduce((sum, p) => sum + (p.isDebt ? -p.valueUsd : p.valueUsd), 0);
  const totalApy = MOCK_DEFI_POSITIONS.filter((p) => p.apy).reduce((sum, p) => sum + (p.apy * p.valueUsd), 0) / defiValue;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">DeFi Positions</h1>
        <p className="text-solana-muted text-sm mt-1">
          Track your lending, staking, and LP positions across Solana DeFi
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="card">
          <p className="stat-label mb-1">Total DeFi Value</p>
          <p className="stat-value text-green-400">{formatUsd(defiValue)}</p>
        </div>
        <div className="card">
          <p className="stat-label mb-1">Active Positions</p>
          <p className="stat-value">{MOCK_DEFI_POSITIONS.length}</p>
        </div>
        <div className="card">
          <p className="stat-label mb-1">Weighted APY</p>
          <p className="stat-value text-solana-green">{totalApy.toFixed(2)}%</p>
        </div>
      </div>

      {/* Positions */}
      <div className="space-y-4">
        {MOCK_DEFI_POSITIONS.map((position, i) => (
          <motion.div
            key={position.protocol}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card-hover flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${position.color}20` }}
              >
                {position.type === 'LP Position' ? (
                  <Droplets size={22} style={{ color: position.color }} />
                ) : position.type === 'Borrowing' ? (
                  <ArrowUpRight size={22} style={{ color: position.color }} />
                ) : (
                  <Layers size={22} style={{ color: position.color }} />
                )}
              </div>
              <div>
                <p className="font-semibold text-sm">{position.protocol}</p>
                <p className="text-xs text-solana-muted">
                  {position.type} · {position.symbol}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              {position.apy && (
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-solana-muted">APY</p>
                  <p className="text-sm font-mono text-green-400">{position.apy}%</p>
                </div>
              )}
              {position.pnl !== undefined && (
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-solana-muted">PnL</p>
                  <p className="text-sm font-mono text-green-400">+{formatUsd(position.pnl)}</p>
                </div>
              )}
              <div className="text-right">
                <p className="text-xs text-solana-muted">{position.isDebt ? 'Borrowed' : 'Value'}</p>
                <p className={`text-sm font-mono font-bold ${position.isDebt ? 'text-red-400' : 'text-white'}`}>
                  {position.isDebt ? '-' : ''}{formatUsd(position.valueUsd)}
                </p>
              </div>
              <a
                href={position.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-solana-muted hover:text-white transition-colors"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Info note */}
      <div className="mt-8 card bg-solana-dark/50">
        <p className="text-solana-muted text-sm">
          <strong className="text-white">Note:</strong> DeFi positions shown are sample data. 
          To track real positions, integrate with protocols like Kamino, MarginFi, Drift, and Marinade 
          via their on-chain programs and DAS API. See the README for integration guides.
        </p>
      </div>
    </motion.div>
  );
}
