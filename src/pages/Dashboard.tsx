import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Plus, Trash2, Loader2, BarChart3, Users, FileText, Share2 } from 'lucide-react';
import HiringTracker from '../components/HiringTracker';
import SOPBuilder from '../components/SOPBuilder';
import PerformanceDashboard from '../components/PerformanceDashboard';
import AffiliateSystem from '../components/AffiliateSystem';

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
}

const API_BASE = '/api';

const Dashboard = () => {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'budgeting' | 'performance' | 'hiring' | 'sops' | 'affiliates'>('budgeting');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');

  useEffect(() => {
    fetch('/api/users/me')
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  useEffect(() => {
    if (activeTab === 'budgeting') {
      fetchTransactions();
    }
  }, [activeTab]);

  const fetchTransactions = async () => {
    try {
      const res = await fetch(`${API_BASE}/transactions`, {
        headers: {
          'x-user-id': user?.id || 'u1',
          'x-user-role': user?.role || 'Owner'
        }
      });
      const data = await res.json();
      setTransactions(data);
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    } finally {
      setLoading(false);
    }
  };

  const addTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount) return;
    
    const newTx = {
      description: desc,
      amount: parseFloat(amount),
      type,
      category: 'General',
    };

    try {
      const res = await fetch(`${API_BASE}/transactions`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-user-id': user?.id || 'u1',
          'x-user-role': user?.role || 'Owner'
        },
        body: JSON.stringify(newTx),
      });
      const savedTx = await res.json();
      setTransactions([savedTx, ...transactions]);
      setDesc('');
      setAmount('');
    } catch (err) {
      console.error("Failed to add transaction:", err);
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      await fetch(`${API_BASE}/transactions/${id}`, { 
        method: 'DELETE',
        headers: {
          'x-user-id': user?.id || 'u1',
          'x-user-role': user?.role || 'Owner'
        }
      });
      setTransactions(transactions.filter(t => t.id !== id));
    } catch (err) {
      console.error("Failed to delete transaction:", err);
    }
  };

  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expenses;

  const tabs = [
    { id: 'budgeting', name: 'Budgeting', icon: DollarSign },
    { id: 'performance', name: 'Performance', icon: BarChart3 },
    { id: 'hiring', name: 'Hiring', icon: Users },
    { id: 'sops', name: 'SOPs', icon: FileText },
    { id: 'affiliates', name: 'Affiliates', icon: Share2 },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Tabs */}
      <div className="flex p-1 bg-white rounded-2xl border border-brand-bg-soft w-fit shadow-sm">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center px-6 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab.id 
                ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                : 'text-brand-secondary hover:text-brand-charcoal hover:bg-brand-bg-soft/50'
            }`}
          >
            <tab.icon size={18} className="mr-2" />
            {tab.name}
          </button>
        ))}
      </div>

      {activeTab === 'budgeting' && (
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-brand-primary to-[#9D00CC] p-6 rounded-2xl shadow-lg shadow-brand-primary/20 text-white border border-brand-purple/10">
              <div className="flex items-center justify-between">
                <p className="text-white/80 font-medium uppercase tracking-wider text-xs">Total Balance</p>
                <div className="bg-white/20 p-2 rounded-lg"><DollarSign size={20} /></div>
              </div>
              <p className="text-4xl font-black mt-2 font-montserrat">${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg shadow-brand-charcoal/5 border border-brand-bg-soft/50">
              <div className="flex items-center justify-between text-brand-slate">
                <p className="font-medium uppercase tracking-wider text-xs">Monthly Income</p>
                <div className="bg-green-50 p-2 rounded-lg text-green-600"><TrendingUp size={20} /></div>
              </div>
              <p className="text-4xl font-black mt-2 text-brand-charcoal font-montserrat">${income.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg shadow-brand-charcoal/5 border border-brand-bg-soft/50">
              <div className="flex items-center justify-between text-brand-slate">
                <p className="font-medium uppercase tracking-wider text-xs">Monthly Expenses</p>
                <div className="bg-red-50 p-2 rounded-lg text-red-600"><TrendingDown size={20} /></div>
              </div>
              <p className="text-4xl font-black mt-2 text-brand-charcoal font-montserrat">${expenses.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add Transaction Form */}
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-brand-bg-soft/50 shadow-lg shadow-brand-charcoal/5 h-fit">
              <h2 className="text-lg font-bold mb-6 flex items-center text-brand-charcoal">
                <span className="w-2 h-6 bg-brand-primary rounded-full mr-3"></span>
                Add Transaction
              </h2>
              <form onSubmit={addTransaction} className="space-y-5">
                <div>
                  <label className="block text-[10px] font-black text-brand-secondary uppercase tracking-widest mb-2">Description</label>
                  <input 
                    type="text" 
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    className="w-full p-3 bg-brand-bg-soft/20 border border-brand-bg-soft rounded-xl focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition-all outline-none font-medium"
                    placeholder="e.g. Stripe Payout"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-brand-secondary uppercase tracking-widest mb-2">Amount</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full p-3 bg-brand-bg-soft/20 border border-brand-bg-soft rounded-xl focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition-all outline-none font-montserrat font-bold"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-brand-secondary uppercase tracking-widest mb-2">Type</label>
                  <div className="flex p-1 bg-brand-bg-soft/30 rounded-xl">
                    <button 
                      type="button"
                      onClick={() => setType('income')}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${type === 'income' ? 'bg-white shadow-sm text-brand-primary' : 'text-brand-secondary hover:text-brand-text'}`}
                    >
                      Income
                    </button>
                    <button 
                      type="button"
                      onClick={() => setType('expense')}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${type === 'expense' ? 'bg-white shadow-sm text-brand-primary' : 'text-brand-secondary hover:text-brand-text'}`}
                    >
                      Expense
                    </button>
                  </div>
                </div>
                <button type="submit" className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold hover:bg-brand-primary/90 transition-all flex items-center justify-center shadow-lg shadow-brand-primary/30 active:scale-95 hover:scale-[1.02]">
                  <Plus size={20} className="mr-2" /> Add to Operations
                </button>
              </form>
            </div>

            {/* Transaction History */}
            <div className="lg:col-span-2 bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-brand-bg-soft/50 shadow-lg shadow-brand-charcoal/5">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-bold flex items-center text-brand-charcoal">
                  <span className="w-2 h-6 bg-brand-primary rounded-full mr-3"></span>
                  Recent Operations
                </h2>
                <button className="text-xs font-bold text-brand-primary hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                {loading ? (
                  <div className="flex items-center justify-center py-12"><Loader2 className="animate-spin text-brand-primary" /></div>
                ) : transactions.map((tx) => (
                  <div key={tx.id} className="group flex items-center justify-between p-5 bg-brand-bg-soft/10 hover:bg-brand-bg-soft/20 rounded-2xl border border-transparent hover:border-brand-bg-soft transition-all">
                    <div className="flex items-center">
                      <div className={`p-3 rounded-xl mr-5 shadow-sm ${tx.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {tx.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                      </div>
                      <div>
                        <p className="font-bold text-brand-charcoal">{tx.description}</p>
                        <p className="text-[10px] text-brand-secondary font-black uppercase tracking-widest mt-0.5">{tx.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className={`font-bold mr-6 font-montserrat text-lg ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                        {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                      <button 
                        onClick={() => deleteTransaction(tx.id)}
                        className="p-2 text-brand-secondary hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
                {!loading && transactions.length === 0 && (
                  <div className="text-center py-16">
                    <div className="bg-brand-bg-soft/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-secondary">
                       <DollarSign size={32} />
                    </div>
                    <p className="text-brand-secondary font-bold">No operations recorded yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'performance' && <PerformanceDashboard user={user} />}
      
      {activeTab === 'hiring' && (
        user?.tier === 'Engine' ? (
          <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-16 border border-brand-bg-soft shadow-xl text-center space-y-8 animate-in zoom-in-95 duration-500">
             <div className="w-24 h-24 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto border-2 border-brand-primary/20">
                <Users size={48} className="text-brand-primary" />
             </div>
             <div className="max-w-md mx-auto space-y-4">
                <h3 className="text-3xl font-black text-brand-charcoal">Advanced Hiring <span className="text-brand-primary">Support</span></h3>
                <p className="text-brand-secondary font-medium">Unlock the Elite Hiring Framework used by 7-figure founders to build world-class teams.</p>
             </div>
             <div className="bg-brand-bg-soft/30 p-8 rounded-3xl border border-brand-bg-soft max-w-lg mx-auto text-left space-y-4">
                <div className="flex items-start space-x-3">
                   <div className="p-1 bg-brand-primary text-white rounded-full flex-shrink-0 mt-1"><Plus size={10} /></div>
                   <p className="text-sm font-bold text-brand-charcoal">AI-Powered JD Generator & Auditor</p>
                </div>
                <div className="flex items-start space-x-3">
                   <div className="p-1 bg-brand-primary text-white rounded-full flex-shrink-0 mt-1"><Plus size={10} /></div>
                   <p className="text-sm font-bold text-brand-charcoal">Pre-Vetted Talent Directory</p>
                </div>
                <div className="flex items-start space-x-3">
                   <div className="p-1 bg-brand-primary text-white rounded-full flex-shrink-0 mt-1"><Plus size={10} /></div>
                   <p className="text-sm font-bold text-brand-charcoal">Aria-Led Interview Intelligence</p>
                </div>
             </div>
             <button 
                onClick={() => window.location.href = "https://buy.stripe.com/00w3cveZT87dgIRaOSdAk04"}
                className="bg-brand-primary text-white px-12 py-5 rounded-2xl font-black shadow-2xl shadow-brand-primary/30 hover:scale-105 transition-all uppercase tracking-widest text-sm"
             >
                Upgrade to Elite Sprint
             </button>
          </div>
        ) : <HiringTracker />
      )}

      {activeTab === 'sops' && (
        user?.tier === 'Engine' ? (
          <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-16 border border-brand-bg-soft shadow-xl text-center space-y-8 animate-in zoom-in-95 duration-500">
             <div className="w-24 h-24 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto border-2 border-brand-primary/20">
                <FileText size={48} className="text-brand-primary" />
             </div>
             <div className="max-w-md mx-auto space-y-4">
                <h3 className="text-3xl font-black text-brand-charcoal">Custom <span className="text-brand-primary">Ops Building</span></h3>
                <p className="text-brand-secondary font-medium">Standard Operating Procedures are the DNA of a scalable empire. Let Aria build them for you.</p>
             </div>
             <button 
                onClick={() => window.location.href = "https://buy.stripe.com/00w3cveZT87dgIRaOSdAk04"}
                className="bg-brand-primary text-white px-12 py-5 rounded-2xl font-black shadow-2xl shadow-brand-primary/30 hover:scale-105 transition-all uppercase tracking-widest text-sm"
             >
                Unlock Operations Suite
             </button>
          </div>
        ) : <SOPBuilder />
      )}
      
      {activeTab === 'affiliates' && <AffiliateSystem />}
    </div>
  );
};

export default Dashboard;
