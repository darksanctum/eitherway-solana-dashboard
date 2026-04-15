import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { motion } from 'framer-motion';
import { BarChart3, Wallet, ArrowLeftRight, Layers, Zap, Shield } from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Portfolio Analytics',
    desc: 'Real-time portfolio tracking with PnL, allocation charts, and 30-day sparklines.',
  },
  {
    icon: Layers,
    title: 'DeFi Positions',
    desc: 'Track your lending, borrowing, and LP positions across Solana DeFi protocols.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Jupiter Swap',
    desc: 'Swap tokens at the best rates via Jupiter aggregator, right from your dashboard.',
  },
  {
    icon: Wallet,
    title: 'Wallet Command Center',
    desc: 'Human-readable transaction history with pre-sign review and real-time updates.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    desc: 'Built on Solana with 400ms block times. Data refreshes every 30 seconds.',
  },
  {
    icon: Shield,
    title: 'Non-Custodial',
    desc: 'Your keys, your tokens. We never touch your private keys or seed phrases.',
  },
];

export default function Landing() {
  const { connected } = useWallet();

  if (connected) {
    window.location.href = '/app';
    return null;
  }

  return (
    <div className="min-h-screen bg-solana-dark">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-solana-purple/20 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-solana-card border border-solana-border text-sm text-solana-muted mb-8">
              <span className="w-2 h-2 rounded-full bg-solana-green animate-pulse" />
              Built on Solana
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Your Solana DeFi
              <br />
              <span className="bg-gradient-to-r from-solana-purple to-solana-green bg-clip-text text-transparent">
                Command Center
              </span>
            </h1>
            <p className="text-xl text-solana-muted max-w-2xl mx-auto mb-10">
              EitherWay gives you a clear view of your Solana portfolio — token balances,
              DeFi positions, swaps, and transaction history — all in one dashboard.
            </p>
            <div className="flex items-center justify-center gap-4">
              <WalletMultiButton />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="card-hover group"
            >
              <div className="w-12 h-12 rounded-xl bg-solana-dark flex items-center justify-center mb-4 group-hover:bg-solana-purple/20 transition-colors">
                <feature.icon size={24} className="text-solana-purple" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-solana-muted text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-solana-border py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-solana-purple to-solana-green flex items-center justify-center text-xs font-bold">
              E
            </div>
            <span className="text-sm text-solana-muted">EitherWay dApp</span>
          </div>
          <p className="text-xs text-solana-muted">Open source — Built for Solana</p>
        </div>
      </footer>
    </div>
  );
}
