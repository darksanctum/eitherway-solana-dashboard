import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { getSwapQuote, getSwapTransaction } from '../services/jupiter';
import { TOKENS, TOKEN_METADATA } from '../config';
import { connection } from '../services/solana';
import {
  Transaction,
  VersionedTransaction,
} from '@solana/web3.js';

const swapTokens = Object.entries(TOKENS).map(([key, mint]) => ({
  key,
  mint,
  ...TOKEN_METADATA[mint],
})).filter(Boolean);

export default function Swap() {
  const { publicKey, signTransaction } = useWallet();
  const [inputToken, setInputToken] = useState(TOKENS.SOL);
  const [outputToken, setOutputToken] = useState(TOKENS.USDC);
  const [inputAmount, setInputAmount] = useState('');
  const [slippage, setSlippage] = useState(50);
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [swapping, setSwapping] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const inputMeta = TOKEN_METADATA[inputToken] || { symbol: 'Unknown', decimals: 9 };
  const outputMeta = TOKEN_METADATA[outputToken] || { symbol: 'Unknown', decimals: 6 };

  async function handleGetQuote() {
    if (!inputAmount || parseFloat(inputAmount) <= 0) return;
    setLoading(true);
    setError(null);
    setQuote(null);

    try {
      const rawAmount = parseFloat(inputAmount) * Math.pow(10, inputMeta.decimals);
      const quoteResult = await getSwapQuote(inputToken, outputToken, rawAmount, slippage);
      setQuote(quoteResult);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSwap() {
    if (!quote || !publicKey || !signTransaction) return;
    setSwapping(true);
    setError(null);

    try {
      const { swapTransaction } = await getSwapTransaction(quote, publicKey.toBase58());
      const transactionBuf = Buffer.from(swapTransaction, 'base64');
      const transaction = VersionedTransaction.deserialize(transactionBuf);
      const signed = await signTransaction(transaction);
      const txid = await connection.sendRawTransaction(signed.serialize(), {
        skipPreflight: false,
        maxRetries: 3,
      });
      await connection.confirmTransaction(txid, 'confirmed');
      setSuccess(`Swap successful! TX: ${txid.slice(0, 12)}...`);
      setQuote(null);
      setInputAmount('');
    } catch (err) {
      setError(err.message || 'Swap failed');
    } finally {
      setSwapping(false);
    }
  }

  function flipTokens() {
    setInputToken(outputToken);
    setOutputToken(inputToken);
    setQuote(null);
    setInputAmount('');
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Swap</h1>
        <p className="text-solana-muted text-sm mt-1">Swap tokens at the best rates via Jupiter Aggregator</p>
      </div>

      <div className="max-w-lg mx-auto">
        <div className="card glow-purple">
          {/* Input */}
          <div className="mb-2">
            <label className="stat-label text-xs mb-2 block">You Pay</label>
            <div className="flex items-center gap-3 bg-solana-dark rounded-xl p-4">
              <select
                value={inputToken}
                onChange={(e) => { setInputToken(e.target.value); setQuote(null); }}
                className="bg-solana-card border border-solana-border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:border-solana-purple"
              >
                {swapTokens.map((t) => (
                  <option key={t.mint} value={t.mint}>{t.symbol}</option>
                ))}
              </select>
              <input
                type="number"
                value={inputAmount}
                onChange={(e) => { setInputAmount(e.target.value); setQuote(null); setError(null); }}
                placeholder="0.00"
                className="flex-1 bg-transparent text-right text-xl font-mono font-bold focus:outline-none placeholder:text-solana-border"
              />
            </div>
          </div>

          {/* Flip button */}
          <div className="flex justify-center -my-2 relative z-10">
            <button
              onClick={flipTokens}
              className="w-10 h-10 rounded-full bg-solana-card border border-solana-border flex items-center justify-center hover:border-solana-purple/50 transition-colors"
            >
              <ArrowLeftRight size={18} className="text-solana-purple" />
            </button>
          </div>

          {/* Output */}
          <div className="mb-4">
            <label className="stat-label text-xs mb-2 block">You Receive</label>
            <div className="flex items-center gap-3 bg-solana-dark rounded-xl p-4">
              <select
                value={outputToken}
                onChange={(e) => { setOutputToken(e.target.value); setQuote(null); }}
                className="bg-solana-card border border-solana-border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:border-solana-purple"
              >
                {swapTokens.map((t) => (
                  <option key={t.mint} value={t.mint}>{t.symbol}</option>
                ))}
              </select>
              <div className="flex-1 text-right text-xl font-mono font-bold text-solana-muted">
                {quote
                  ? (parseFloat(quote.outAmount) / Math.pow(10, outputMeta.decimals)).toFixed(6)
                  : '0.00'
                }
              </div>
            </div>
          </div>

          {/* Slippage */}
          <div className="mb-4">
            <label className="stat-label text-xs mb-2 block">Slippage Tolerance</label>
            <div className="flex gap-2">
              {[25, 50, 100, 300].map((bps) => (
                <button
                  key={bps}
                  onClick={() => setSlippage(bps)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                    ${slippage === bps
                      ? 'bg-solana-purple text-white'
                      : 'bg-solana-dark text-solana-muted hover:text-white'
                    }`}
                >
                  {(bps / 100).toFixed(bps >= 100 ? 0 : 2)}%
                </button>
              ))}
            </div>
          </div>

          {/* Quote info */}
          {quote && (
            <div className="bg-solana-dark rounded-xl p-3 mb-4 text-xs space-y-1">
              <div className="flex justify-between text-solana-muted">
                <span>Price Impact</span>
                <span className="text-white">{quote.priceImpactPct || '0.00'}%</span>
              </div>
              <div className="flex justify-between text-solana-muted">
                <span>Network Fee</span>
                <span className="text-white">~0.000005 SOL</span>
              </div>
              <div className="flex justify-between text-solana-muted">
                <span>Route</span>
                <span className="text-white">{inputMeta.symbol} → {outputMeta.symbol}</span>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-4 text-sm text-red-400">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-xl p-3 mb-4 text-sm text-green-400">
              <CheckCircle size={16} />
              {success}
            </div>
          )}

          {/* Buttons */}
          {!quote ? (
            <button
              onClick={handleGetQuote}
              disabled={loading || !inputAmount}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : null}
              {loading ? 'Getting Quote...' : 'Get Quote'}
            </button>
          ) : (
            <div className="flex gap-3">
              <button onClick={() => setQuote(null)} className="btn-secondary flex-1">Cancel</button>
              <button
                onClick={handleSwap}
                disabled={swapping}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                {swapping ? <Loader2 size={18} className="animate-spin" /> : null}
                {swapping ? 'Swapping...' : 'Confirm Swap'}
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
