import { Link, useLocation } from 'react-router-dom';
import { useWallet } from '@solana/wallet-adapter-react';
import {
  BarChart3,
  Wallet,
  ArrowLeftRight,
  FileText,
  Layers,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/app', label: 'Dashboard', icon: BarChart3 },
  { path: '/app/portfolio', label: 'Portfolio', icon: Wallet },
  { path: '/app/defi', label: 'DeFi', icon: Layers },
  { path: '/app/swap', label: 'Swap', icon: ArrowLeftRight },
  { path: '/app/transactions', label: 'History', icon: FileText },
];

export default function Layout({ children }) {
  const location = useLocation();
  const { publicKey, disconnect, connected } = useWallet();
  const [mobileOpen, setMobileOpen] = useState(false);

  const address = publicKey?.toBase58();
  const shortAddress = address
    ? `${address.slice(0, 4)}...${address.slice(-4)}`
    : '';

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-solana-card border-r border-solana-border min-h-screen">
        <div className="p-6">
          <Link to="/app" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-solana-purple to-solana-green flex items-center justify-center font-bold text-lg">
              E
            </div>
            <div>
              <h1 className="font-bold text-lg">EitherWay</h1>
              <p className="text-solana-muted text-xs">Solana Dashboard</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${active
                    ? 'bg-solana-purple/20 text-white border border-solana-purple/30'
                    : 'text-solana-muted hover:text-white hover:bg-solana-dark'
                  }`}
              >
                <Icon size={18} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Wallet info */}
        <div className="p-4 border-t border-solana-border">
          {connected && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-solana-green animate-pulse" />
                <span className="text-sm font-mono text-solana-muted">
                  {shortAddress}
                </span>
              </div>
              <button
                onClick={disconnect}
                className="text-solana-muted hover:text-red-400 transition-colors p-1"
                title="Disconnect"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-solana-card border-b border-solana-border">
        <Link to="/app" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-solana-purple to-solana-green flex items-center justify-center font-bold text-sm">
            E
          </div>
          <span className="font-bold">EitherWay</span>
        </Link>
        <div className="flex items-center gap-3">
          {connected && (
            <span className="text-xs font-mono text-solana-muted">
              {shortAddress}
            </span>
          )}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-solana-muted hover:text-white"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-solana-card border-b border-solana-border">
          <nav className="p-2 space-y-1">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                    ${active
                      ? 'bg-solana-purple/20 text-white'
                      : 'text-solana-muted hover:text-white'
                    }`}
                >
                  <Icon size={18} />
                  {label}
                </Link>
              );
            })}
            {connected && (
              <button
                onClick={() => { disconnect(); setMobileOpen(false); }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 w-full"
              >
                <LogOut size={18} />
                Disconnect
              </button>
            )}
          </nav>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
