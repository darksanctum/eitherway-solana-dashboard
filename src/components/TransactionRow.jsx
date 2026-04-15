import { formatDistanceToNow } from 'date-fns';

const typeColors = {
  swap: 'bg-blue-500/20 text-blue-400',
  transfer: 'bg-solana-purple/20 text-solana-purple',
  stake: 'bg-green-500/20 text-green-400',
  unknown: 'bg-solana-border text-solana-muted',
};

const typeIcons = {
  swap: '⇄',
  transfer: '→',
  stake: '◇',
  unknown: '?',
};

export default function TransactionRow({ tx }) {
  const { signature, type, description, amount, token, timestamp, status } = tx;
  const colorClass = typeColors[type] || typeColors.unknown;
  const icon = typeIcons[type] || typeIcons.unknown;
  const timeAgo = timestamp ? formatDistanceToNow(new Date(timestamp * 1000), { addSuffix: true }) : '';

  return (
    <div className="flex items-center justify-between py-3 px-4 hover:bg-solana-dark/50 rounded-xl transition-colors group">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${colorClass}`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium">{description || type}</p>
          <p className="text-xs text-solana-muted font-mono">
            {signature ? `${signature.slice(0, 8)}...${signature.slice(-8)}` : ''}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-mono font-medium">
          {amount !== undefined ? `${amount.toFixed(4)} ${token || 'SOL'}` : '—'}
        </p>
        <div className="flex items-center gap-2 justify-end">
          <span className={`text-xs ${status === 'confirmed' ? 'text-green-400' : 'text-yellow-400'}`}>
            {status === 'confirmed' ? '✓' : '⏳'}
          </span>
          <span className="text-xs text-solana-muted">{timeAgo}</span>
        </div>
      </div>
    </div>
  );
}
