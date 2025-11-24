import React from 'react';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, History, CreditCard, MoreHorizontal, Plus, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const Wallet: React.FC = () => {
  const transactions = [
    { id: 1, type: 'incoming', desc: 'Payment from NeonTech', date: 'Today, 10:23 AM', amount: 1200, status: 'Completed' },
    { id: 2, type: 'outgoing', desc: 'Software License Subscription', date: 'Yesterday', amount: -45, status: 'Completed' },
    { id: 3, type: 'incoming', desc: 'Escrow Release - Project X', date: 'Oct 24, 2023', amount: 3500, status: 'Completed' },
    { id: 4, type: 'pending', desc: 'Withdrawal to Bank Account', date: 'Oct 22, 2023', amount: -2000, status: 'Processing' },
  ];

  const chartData = [
    { name: 'Mon', val: 1200 }, { name: 'Tue', val: 900 }, { name: 'Wed', val: 300 }, 
    { name: 'Thu', val: 1500 }, { name: 'Fri', val: 2000 }, { name: 'Sat', val: 100 }, { name: 'Sun', val: 0 }
  ];

  return (
    <div className="animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-center mb-8">
        <div>
           <h1 className="text-3xl font-bold font-display">My Wallet</h1>
           <p className="text-slate-400">Manage your crypto and fiat earnings</p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 glass-panel hover:bg-white/10 rounded-lg flex items-center gap-2">
            <Download className="w-4 h-4" /> Reports
          </button>
          <button className="px-4 py-2 bg-neon-purple text-white rounded-lg hover:bg-neon-pink transition-colors shadow-lg shadow-neon-purple/20 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Top Up
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Balance Cards */}
        <div className="glass-panel p-6 rounded-2xl border-t border-neon-cyan/50 bg-gradient-to-b from-neon-cyan/5 to-transparent">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-neon-cyan/20 rounded-xl text-neon-cyan"><WalletIcon className="w-6 h-6" /></div>
            <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded">+12.5%</span>
          </div>
          <p className="text-slate-400 text-sm">Total Balance</p>
          <h2 className="text-4xl font-display font-bold text-white">$4,250.00</h2>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-t border-neon-purple/50 bg-gradient-to-b from-neon-purple/5 to-transparent">
           <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-neon-purple/20 rounded-xl text-neon-purple"><ArrowDownLeft className="w-6 h-6" /></div>
          </div>
          <p className="text-slate-400 text-sm">Available for Withdrawal</p>
          <h2 className="text-4xl font-display font-bold text-white">$3,850.00</h2>
        </div>

         <div className="glass-panel p-6 rounded-2xl border-t border-yellow-500/50 bg-gradient-to-b from-yellow-500/5 to-transparent">
           <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-yellow-500/20 rounded-xl text-yellow-500"><History className="w-6 h-6" /></div>
          </div>
          <p className="text-slate-400 text-sm">In Escrow (Pending)</p>
          <h2 className="text-4xl font-display font-bold text-white">$400.00</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transactions List */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-6">Recent Transactions</h3>
          <div className="space-y-4">
            {transactions.map(tx => (
              <div key={tx.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.type === 'incoming' ? 'bg-green-500/20 text-green-400' : 
                    tx.type === 'outgoing' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {tx.type === 'incoming' ? <ArrowDownLeft className="w-5 h-5" /> : 
                     tx.type === 'outgoing' ? <ArrowUpRight className="w-5 h-5" /> : <History className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{tx.desc}</h4>
                    <p className="text-xs text-slate-400">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold font-mono ${tx.amount > 0 ? 'text-green-400' : 'text-white'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()} USD
                  </p>
                  <span className={`text-[10px] px-2 py-0.5 rounded ${
                    tx.status === 'Completed' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                  }`}>{tx.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">
           {/* Cards */}
           <div className="glass-panel p-6 rounded-2xl">
             <div className="flex justify-between mb-4">
               <h3 className="font-bold">My Cards</h3>
               <button className="text-neon-purple text-sm hover:underline">Add New</button>
             </div>
             <div className="w-full h-40 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 p-6 relative overflow-hidden mb-4 shadow-lg shadow-indigo-500/20 transition-transform hover:scale-105">
               <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl" />
               <div className="flex justify-between items-start mb-6">
                 <span className="font-display font-bold text-lg italic tracking-wider">TalentSphere</span>
                 <CreditCard className="w-6 h-6 text-white/80" />
               </div>
               <p className="font-mono text-lg tracking-widest mb-1">**** **** **** 4289</p>
               <div className="flex justify-between text-xs text-white/70">
                 <span>ALEX CYBER</span>
                 <span>12/25</span>
               </div>
             </div>
           </div>

           {/* Mini Chart */}
           <div className="glass-panel p-6 rounded-2xl">
             <h3 className="font-bold mb-4">Weekly Income</h3>
             <div className="h-40">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={chartData}>
                   <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                     {chartData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.val > 1000 ? '#b000ff' : '#334155'} />
                     ))}
                   </Bar>
                   <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: '#0f172a', border: 'none', fontSize: '12px'}} />
                 </BarChart>
               </ResponsiveContainer>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
