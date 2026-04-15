export default function TokenRow({ token }) {
  const {
    symbol,
    name,
    balance,
    valueUsd,
    change24h,
    allocation,
    logo,
  } = token;

  const isPositive = change24h >= 0;

  return (
    <div className="flex items-center justify-between py-3 px-2 hover:bg-solana-dark/30 rounded-xl transition-colors">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-10 h-10 rounded-full bg-solana-dark flex items-center justify-center overflow-hidden shrink-0">
          {logo ? (
            <img src={logo} alt={symbol} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
          ) : (
            <span className="text-sm font-bold text-solana-purple">{symbol?.charAt(0) || '?'}</span>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate">{symbol || 'Unknown'}</p>
          <p className="text-xs text-solana-muted truncate">{name || ''}</p>
        </div>
      </div>
      <div className="text-right shrink-0 ml-4">
        <p className="text-sm font-mono font-medium">
          {typeof balance === 'number' ? balance.toLocaleString(undefined, { maximumFractionDigits: 4 }) : '0'}
        </p>
        {valueUsd !== undefined && (
          <p className="text-xs text-solana-muted font-mono">
            ${valueUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        )}
      </div>
      <div className="text-right shrink-0 ml-6 w-20">
        {change24h !== undefined && (
          <span className={`text-xs font-mono font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}{change24h.toFixed(2)}%
          </span>
        )}
      </div>
      {allocation !== undefined && (
        <div className="hidden md:block shrink-0 ml-6 w-24">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-solana-dark rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-solana-purple to-solana-green rounded-full"
                style={{ width: `${Math.min(allocation, 100)}%` }}
              />
            </div>
            <span className="text-xs text-solana-muted font-mono w-10">{allocation.toFixed(1)}%</span>
          </div>
        </div>
      )}
    </div>
  );
}
