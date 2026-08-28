import React, { useState } from 'react';
import { CreditCard, Eye, EyeOff, Send, ArrowDownLeft, QrCode, TrendingUp, ShieldCheck, Check, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const NovaPayApp: React.FC = () => {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [balance, setBalance] = useState(24850.75);
  const [currency, setCurrency] = useState<'USD' | 'PHP' | 'EUR' | 'BTC'>('USD');
  const [modalOpen, setModalOpen] = useState<'send' | 'receive' | null>(null);
  const [recipient, setRecipient] = useState('');
  const [sendAmount, setSendAmount] = useState('');
  const [transferSuccess, setTransferSuccess] = useState(false);

  const cryptoAssets = [
    { name: 'Ethereum (ETH)', symbol: 'ETH', price: '$3,480.20', change: '+4.2%', color: 'text-indigo-400', isUp: true },
    { name: 'Solana (SOL)', symbol: 'SOL', price: '$184.60', change: '+8.9%', color: 'text-purple-400', isUp: true },
    { name: 'Bitcoin (BTC)', symbol: 'BTC', price: '$94,200.00', change: '-1.1%', color: 'text-amber-400', isUp: false },
    { name: 'USD Coin (USDC)', symbol: 'USDC', price: '$1.00', change: '+0.01%', color: 'text-blue-400', isUp: true },
  ];

  const recentTransactions = [
    { title: 'Payment to Mark Terente (Expo EAS)', date: 'Today, 2:40 PM', amount: '-$149.00', type: 'out' },
    { title: 'UM Capstone Project Grant', date: 'Yesterday, 10:15 AM', amount: '+$1,200.00', type: 'in' },
    { title: 'Apple Developer Membership', date: 'Aug 24, 2026', amount: '-$99.00', type: 'out' },
  ];

  const handleSendMoney = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(sendAmount);
    if (!isNaN(val) && val > 0 && val <= balance) {
      setBalance((b) => b - val);
      setTransferSuccess(true);
      confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
      setTimeout(() => {
        setTransferSuccess(false);
        setModalOpen(null);
        setSendAmount('');
        setRecipient('');
      }, 1800);
    }
  };

  const getCurrencySymbol = () => {
    switch (currency) {
      case 'USD': return '$';
      case 'PHP': return '₱';
      case 'EUR': return '€';
      case 'BTC': return '₿';
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none text-xs">
      {/* Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-violet-500 to-purple-400 flex items-center justify-center text-slate-950 font-bold shadow-sm shadow-violet-500/20">
            <CreditCard className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="font-bold text-slate-100 leading-tight">NovaPay Wallet</div>
            <div className="text-[10px] text-violet-400 font-mono flex items-center gap-1">
              <ShieldCheck className="w-2.5 h-2.5" /> MMKV Encrypted
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {(['USD', 'PHP', 'BTC'] as const).map((curr) => (
            <button
              key={curr}
              onClick={() => setCurrency(curr)}
              className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-all ${
                currency === curr ? 'bg-violet-500 text-white font-bold' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {curr}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar">
        {/* Balance Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-900/60 via-slate-900 to-purple-950/40 border border-violet-500/40 shadow-xl shadow-violet-950/30">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-medium">Total Liquid Net Worth</span>
            <button
              onClick={() => setBalanceVisible(!balanceVisible)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200"
            >
              {balanceVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black text-white font-display">
              {balanceVisible ? `${getCurrencySymbol()}${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••••••'}
            </span>
            {balanceVisible && (
              <span className="text-[10px] font-mono text-emerald-400 font-bold ml-2">
                +14.8% APY
              </span>
            )}
          </div>

          <div className="text-[10px] text-slate-400 font-mono mt-1">
            Account: <span className="text-slate-300">UM-RN-MARK-99</span>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-3 gap-2 mt-4">
            <button
              onClick={() => setModalOpen('send')}
              className="py-2 px-1 rounded-xl bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold flex flex-col items-center justify-center gap-1 active:scale-95 transition-all shadow-md shadow-violet-500/20"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="text-[10px]">Send</span>
            </button>
            <button
              onClick={() => setModalOpen('receive')}
              className="py-2 px-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-violet-300 font-bold flex flex-col items-center justify-center gap-1 active:scale-95 transition-all border border-slate-700"
            >
              <ArrowDownLeft className="w-3.5 h-3.5" />
              <span className="text-[10px]">Receive</span>
            </button>
            <button
              onClick={() => {
                setBalance((b) => b + 500);
                confetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
              }}
              className="py-2 px-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold flex flex-col items-center justify-center gap-1 active:scale-95 transition-all border border-slate-700"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[10px]">Top Up</span>
            </button>
          </div>
        </div>

        {/* Live Market Feeds */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center px-1">
            <span className="text-[11px] font-semibold text-slate-400">Live Crypto Rates</span>
            <span className="text-[9px] text-violet-400 font-mono flex items-center gap-1">
              <TrendingUp className="w-2.5 h-2.5" /> WebSocket Feed
            </span>
          </div>

          <div className="space-y-1.5">
            {cryptoAssets.map((asset, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex justify-between items-center"
              >
                <div>
                  <div className="font-semibold text-slate-200 text-xs">{asset.name}</div>
                  <div className="text-[10px] text-slate-500 font-mono">{asset.symbol}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-slate-100 font-bold">{asset.price}</div>
                  <div className={`text-[10px] font-mono ${asset.isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {asset.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold text-slate-400 px-1">Recent Activity</div>
          {recentTransactions.map((tx, idx) => (
            <div key={idx} className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/80 flex justify-between items-center">
              <div>
                <div className="text-xs text-slate-300">{tx.title}</div>
                <div className="text-[9px] text-slate-500 font-mono">{tx.date}</div>
              </div>
              <span className={`font-mono text-xs font-bold ${tx.type === 'in' ? 'text-emerald-400' : 'text-slate-300'}`}>
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal: Send Money */}
      {modalOpen === 'send' && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-30 p-4 flex flex-col justify-end">
          <div className="bg-slate-900 border border-violet-500/40 rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-100 text-sm">Send Instant Payment</span>
              <button onClick={() => setModalOpen(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            {transferSuccess ? (
              <div className="text-center py-4 space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <div className="font-bold text-emerald-400">Transfer Completed!</div>
                <div className="text-[10px] text-slate-400">Sent via Zero-Fee Lightning Channel</div>
              </div>
            ) : (
              <form onSubmit={handleSendMoney} className="space-y-2.5">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Recipient Handle or Tag</label>
                  <input
                    type="text"
                    required
                    placeholder="@markterente or wallet address"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Amount ($ USD)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    placeholder="50.00"
                    value={sendAmount}
                    onChange={(e) => setSendAmount(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-violet-500 text-slate-950 font-bold rounded-xl active:scale-95 transition-all text-xs shadow-md shadow-violet-500/30"
                >
                  Authorize FaceID & Send
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Modal: Receive Money */}
      {modalOpen === 'receive' && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-30 p-4 flex flex-col justify-end">
          <div className="bg-slate-900 border border-violet-500/40 rounded-2xl p-4 space-y-3 text-center">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-100 text-sm">Your NovaPay QR Code</span>
              <button onClick={() => setModalOpen(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <div className="w-36 h-36 bg-white p-2 rounded-xl mx-auto flex items-center justify-center shadow-lg">
              <QrCode className="w-32 h-32 text-slate-950" />
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              novapay.me/markterente
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
