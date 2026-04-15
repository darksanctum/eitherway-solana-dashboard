import { Connection, PublicKey } from '@solana/web3.js';
import { getAssociatedTokenAddressSync, TOKEN_PROGRAM_ID } from '@solana/spl-token';
import { HELIUS_RPC_URL, TOKENS, TOKEN_METADATA } from '../config';

const connection = new Connection(HELIUS_RPC_URL, 'confirmed');

/**
 * Fetch SOL balance for a given public key
 */
export async function getSolBalance(publicKey) {
  try {
    const balance = await connection.getBalance(publicKey);
    return balance / 1e9; // lamports to SOL
  } catch (err) {
    console.error('Failed to fetch SOL balance:', err);
    return 0;
  }
}

/**
 * Fetch all SPL token accounts for a wallet
 */
export async function getTokenAccounts(publicKey) {
  try {
    const response = await connection.getParsedTokenAccountsByOwner(publicKey, {
      programId: TOKEN_PROGRAM_ID,
    });

    return response.value.map((account) => {
      const info = account.account.data.parsed.info;
      const mint = info.mint;
      const balance = info.tokenAmount.uiAmount || 0;
      const decimals = info.tokenAmount.decimals || 0;
      const metadata = TOKEN_METADATA[mint] || { symbol: 'Unknown', name: 'Unknown Token', decimals };

      return {
        mint,
        symbol: metadata.symbol,
        name: metadata.name,
        balance,
        decimals,
        logo: metadata.logo,
      };
    }).filter(t => t.balance > 0);
  } catch (err) {
    console.error('Failed to fetch token accounts:', err);
    return [];
  }
}

/**
 * Fetch recent transaction signatures
 */
export async function getRecentTransactions(publicKey, limit = 25) {
  try {
    const signatures = await connection.getSignaturesForAddress(publicKey, { limit });
    return signatures.map((sig) => ({
      signature: sig.signature,
      slot: sig.slot,
      err: sig.err,
      memo: sig.memo,
      timestamp: sig.blockTime,
      confirmationStatus: sig.confirmationStatus,
    }));
  } catch (err) {
    console.error('Failed to fetch transactions:', err);
    return [];
  }
}

/**
 * Get parsed transaction details
 */
export async function getTransactionDetails(signature) {
  try {
    const tx = await connection.getParsedTransaction(signature, {
      maxSupportedTransactionVersion: 0,
    });
    return tx;
  } catch (err) {
    console.error('Failed to fetch transaction details:', err);
    return null;
  }
}

/**
 * Classify transaction type from parsed transaction
 */
export function classifyTransaction(tx) {
  if (!tx || !tx.meta) return { type: 'unknown', description: 'Unknown transaction' };

  const { logMessages, preBalances, postBalances } = tx.meta;
  const instructions = tx.transaction.message.instructions;

  // Check for known program IDs
  const programIds = instructions.map((ix) => ix.programId || ix.program);

  if (logMessages?.some((m) => m.includes('swap') || m.includes('Jupiter'))) {
    return { type: 'swap', description: 'Token swap via Jupiter' };
  }

  if (logMessages?.some((m) => m.includes('transfer'))) {
    return { type: 'transfer', description: 'SOL/SPL transfer' };
  }

  if (logMessages?.some((m) => m.includes('stake') || m.includes('Stake'))) {
    return { type: 'stake', description: 'Stake operation' };
  }

  // Check for SOL balance changes
  if (preBalances && postBalances) {
    const changes = preBalances.filter((pre, i) => Math.abs(postBalances[i] - pre) > 5000);
    if (changes.length > 0) {
      return { type: 'transfer', description: 'SOL transfer' };
    }
  }

  return { type: 'unknown', description: 'Contract interaction' };
}

export { connection };
