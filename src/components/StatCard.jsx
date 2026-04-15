import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ title, value, change, icon: Icon, prefix = '', suffix = '', loading = false }) {
  const isPositive = change >= 0;

  if (loading) {
    return (
      <div className="card">
        <div className="skeleton h-4 w-24 mb-3" />
        <div className="skeleton h-8 w-40 mb-2" />
        <div className="skeleton h-4 w-16" />
      </div>
    );
  }

  return (
    <div className="card-hover">
      <div className="flex items-center justify-between mb-3">
        <span className="stat-label">{title}</span>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-solana-dark flex items-center justify-center">
            <Icon size={20} className="text-solana-purple" />
          </div>
        )}
      </div>
      <p className="stat-value">
        {prefix}{typeof value === 'number' ? value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : value}{suffix}
      </p>
      {change !== undefined && change !== null && (
        <div className={`flex items-center gap-1 mt-2 text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{isPositive ? '+' : ''}{change.toFixed(2)}%</span>
          <span className="text-solana-muted text-xs ml-1">24h</span>
        </div>
      )}
    </div>
  );
}
