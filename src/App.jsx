import { Routes, Route, Navigate } from 'react-router-dom';
import { useWallet } from '@solana/wallet-adapter-react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Portfolio from './pages/Portfolio';
import Swap from './pages/Swap';
import Transactions from './pages/Transactions';
import Defi from './pages/Defi';
import Landing from './pages/Landing';

function App() {
  const { connected } = useWallet();

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/app"
        element={
          connected ? (
            <Layout>
              <Dashboard />
            </Layout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/app/portfolio"
        element={
          connected ? (
            <Layout>
              <Portfolio />
            </Layout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/app/defi"
        element={
          connected ? (
            <Layout>
              <Defi />
            </Layout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/app/swap"
        element={
          connected ? (
            <Layout>
              <Swap />
            </Layout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/app/transactions"
        element={
          connected ? (
            <Layout>
              <Transactions />
            </Layout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
