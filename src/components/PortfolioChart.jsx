import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { format } from 'date-fns';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-solana-card border border-solana-border rounded-xl p-3 shadow-xl">
      <p className="text-xs text-solana-muted mb-1">
        {label ? format(new Date(label), 'MMM d, HH:mm') : ''}
      </p>
      <p className="text-sm font-mono font-bold text-white">
        ${payload[0].value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
    </div>
  );
};

export default function PortfolioChart({ data, height = 300, loading = false }) {
  if (loading) {
    return (
      <div className="card">
        <div className="skeleton w-full" style={{ height }} />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="card flex items-center justify-center" style={{ height: height + 48 }}>
        <div className="text-center text-solana-muted">
          <p className="text-lg mb-1">No portfolio data yet</p>
          <p className="text-sm">Connect your wallet to see your portfolio history</p>
        </div>
      </div>
    );
  }

  const latestValue = data[data.length - 1]?.value || 0;
  const firstValue = data[0]?.value || 0;
  const change = firstValue > 0 ? ((latestValue - firstValue) / firstValue) * 100 : 0;
  const isPositive = change >= 0;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="stat-label">Portfolio Value</p>
          <p className="text-xl font-bold font-mono">
            ${latestValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className={`flex items-center gap-1 text-sm font-mono ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '↑' : '↓'} {Math.abs(change).toFixed(2)}%
        </div>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <defs>
            <linearGradient id="gradientValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={isPositive ? '#14F195' : '#ef4444'} stopOpacity={0.3} />
              <stop offset="95%" stopColor={isPositive ? '#14F195' : '#ef4444'} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2D2650" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(ts) => format(new Date(ts), 'MMM d')}
            tick={{ fill: '#8B83A8', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
            tick={{ fill: '#8B83A8', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke={isPositive ? '#14F195' : '#ef4444'}
            strokeWidth={2}
            fill="url(#gradientValue)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
