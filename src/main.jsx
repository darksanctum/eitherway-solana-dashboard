import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { WalletProvider } from './components/WalletProvider';
import { DataProvider } from './hooks/usePortfolioData';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <WalletProvider>
        <DataProvider>
          <App />
        </DataProvider>
      </WalletProvider>
    </BrowserRouter>
  </React.StrictMode>
);
