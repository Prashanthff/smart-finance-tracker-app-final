import React, { useState, useEffect } from 'react';
import { investmentAPI } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import CategorySelect from '../components/CategorySelect';

const TYPE_CONFIG = {
  'SIP':         { icon: '📈', label: 'SIP', badgeClass: 'bg-emerald/10 text-emerald dark:bg-emerald/20 border-emerald/20', color: '#10B981' },
  'Stock':       { icon: '📊', label: 'Stock', badgeClass: 'bg-blue-500/10 text-blue-500 dark:bg-blue-500/20 border-blue-500/20', color: '#3B82F6' },
  'Mutual Fund': { icon: '🏦', label: 'Mutual Fund', badgeClass: 'bg-indigo-500/10 text-indigo-500 dark:bg-indigo-500/20 border-indigo-500/20', color: '#6366F1' },
  'FD':          { icon: '🔒', label: 'FD', badgeClass: 'bg-amber-500/10 text-amber-500 dark:bg-amber-500/20 border-amber-500/20', color: '#F59E0B' },
  'Other':       { icon: '💼', label: 'Other', badgeClass: 'bg-slate-500/10 text-slate-500 dark:bg-slate-500/20 border-slate-500/20', color: '#6B7280' },
};

const TYPE_OPTIONS = Object.entries(TYPE_CONFIG).map(([val, cfg]) => ({
  value: val,
  label: `${cfg.icon} ${cfg.label}`
}));

const InvestmentDashboard = () => {
  const [investments, setInvestments] = useState([]);
  const [newInvestment, setNewInvestment] = useState({ type: 'SIP', name: '', amount: '' });
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => { fetchInvestments(); }, []);

  const fetchInvestments = async () => {
    try {
      const res = await investmentAPI.getAll();
      setInvestments(res.data);
    } catch (error) {
      console.error('Error fetching investments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await investmentAPI.add(newInvestment);
      setInvestments([res.data, ...investments]);
      setNewInvestment({ type: 'SIP', name: '', amount: '' });
    } catch (error) {
      console.error('Error adding investment:', error);
    }
  };

  const handleDeleteInvestment = (id) => {
    setItemToDelete(id);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      if (itemToDelete) {
        await investmentAPI.delete(itemToDelete);
        setInvestments(investments.filter(i => i._id !== itemToDelete));
      }
    } catch (error) {
      console.error('Error deleting investment:', error);
    } finally {
      setIsModalOpen(false);
      setItemToDelete(null);
    }
  };

  const totalPortfolio = investments.reduce((sum, i) => sum + i.amount, 0);
  const typeBreakdown = Object.keys(TYPE_CONFIG).map(type => ({
    type,
    total: investments.filter(i => i.type === type).reduce((s, i) => s + i.amount, 0),
    count: investments.filter(i => i.type === type).length,
  })).filter(t => t.count > 0);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px] text-text-secondary dark:text-slate-450 text-lg gap-3">
        <span>⏳</span> Loading your portfolio...
      </div>
    );
  }

  return (
    <div className="max-w-[1300px] mx-auto">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-indigo-deep to-indigo-soft rounded-[20px] p-8 md:p-10 mb-8 text-white relative overflow-hidden shadow-lg">
        <div className="absolute -top-[40px] -right-[40px] w-[200px] h-[200px] bg-white/5 rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-[60px] -left-[20px] w-[280px] h-[280px] bg-white/5 rounded-full pointer-events-none"></div>
        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] mb-2">Investment Portfolio</h1>
            <p className="text-white/80 text-[0.95rem] md:text-base">Track your SIPs, stocks, mutual funds, and FDs in one place.</p>
          </div>
          <span className="text-[3.5rem] opacity-60">📈</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-primary-vibrant">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Total Portfolio</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{totalPortfolio.toLocaleString('en-IN')}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">{investments.length} investment{investments.length !== 1 ? 's' : ''}</p>
        </div>
        {typeBreakdown.slice(0, 2).map(t => (
          <div key={t.type} className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4" style={{borderTopColor: TYPE_CONFIG[t.type]?.color}}>
            <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">{TYPE_CONFIG[t.type]?.icon} {t.type}</h3>
            <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{t.total.toLocaleString('en-IN')}</div>
            <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">{t.count} position{t.count !== 1 ? 's' : ''}</p>
          </div>
        ))}
        {typeBreakdown.length === 0 && (
          <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom flex items-center justify-center text-text-secondary dark:text-slate-400 text-sm font-semibold">
            Add your first investment →
          </div>
        )}
      </div>

      {/* Add Investment Form */}
      <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom mb-8">
        <h3 className="text-lg font-bold text-text-primary dark:text-white mb-6 flex items-center gap-2">
          <span>➕</span> Add New Investment
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
            <div className="flex flex-col">
              <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Investment Type</label>
              <CategorySelect 
                value={newInvestment.type} 
                onChange={(e) => setNewInvestment({...newInvestment, type: e.target.value})} 
                options={TYPE_OPTIONS}
              />
            </div>
            <div className="flex flex-col">
              <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Investment Name</label>
              <input
                type="text"
                className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10 placeholder-text-muted"
                value={newInvestment.name}
                onChange={(e) => setNewInvestment({...newInvestment, name: e.target.value})}
                placeholder="e.g. HDFC Flexi Cap Fund"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Amount Invested</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10 placeholder-text-muted"
                value={newInvestment.amount}
                onChange={(e) => setNewInvestment({...newInvestment, amount: e.target.value})}
                placeholder="e.g. 10000"
                required
              />
            </div>
          </div>
          <button type="submit" className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-primary-vibrant text-white border-none cursor-pointer transition-all duration-200 hover:brightness-110">Add Investment</button>
        </form>
      </div>

      {/* Investments Grid */}
      <h3 className="mb-5 text-text-primary dark:text-white font-bold text-lg">
        Your Investments ({investments.length})
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {investments.length === 0 ? (
          <div className="col-span-full text-center p-12 bg-surface-color dark:bg-slate-800 border-2 border-dashed border-border-color dark:border-slate-700 rounded-[20px]">
            <span className="text-[4rem] mb-6 block opacity-60">📈</span>
            <h3 className="text-lg font-bold text-text-primary dark:text-white mb-3">No Investments Tracked Yet</h3>
            <p className="text-text-secondary dark:text-slate-400 max-w-md mx-auto mb-6 text-sm">Start building your wealth by adding your first investment. Track SIPs, stocks, and mutual funds all in one place.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              {['SIP 📈', 'Stocks 📊', 'Mutual Funds 🏦', 'FD 🔒'].map(t => (
                <span key={t} className="bg-bg-color dark:bg-slate-900 px-4 py-2 rounded-full text-xs font-semibold text-text-secondary dark:text-slate-400">{t}</span>
              ))}
            </div>
          </div>
        ) : (
          investments.map((investment) => {
            const cfg = TYPE_CONFIG[investment.type] || TYPE_CONFIG['Other'];
            return (
              <div key={investment._id} className="p-7 bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-2xl shadow-custom transition-all duration-250 hover:shadow-custom-hover hover:-translate-y-[3px] hover:border-border-strong dark:hover:border-slate-600">
                <div className="flex justify-between items-center mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${cfg.badgeClass}`}>
                    {cfg.icon} {investment.type}
                  </span>
                  <button onClick={() => handleDeleteInvestment(investment._id)} className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-bold rounded-[8px] bg-coral text-white border-none cursor-pointer transition-colors hover:brightness-110">Delete</button>
                </div>
                <h4 className="text-base font-bold text-text-primary dark:text-white my-3">{investment.name}</h4>
                <div className="text-2xl md:text-3xl font-extrabold text-primary-vibrant dark:text-blue-400 my-1 tracking-tight">₹{parseFloat(investment.amount).toLocaleString('en-IN')}</div>
                <div className="flex items-center gap-3 bg-[#E6F4F0] dark:bg-emerald-950/20 p-2.5 px-3 rounded-lg border border-border-color dark:border-slate-700/50 mt-4">
                  <span className="font-bold text-[#10B981] text-sm">↑ 12.5%</span>
                  <small className="text-text-secondary dark:text-slate-400 font-semibold text-xs">Est. Annual Return</small>
                </div>
                <div className="mt-4 text-[0.82rem] text-text-secondary dark:text-slate-500 font-medium">
                  Added: {new Date(investment.createdAt || Date.now()).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}
                </div>
              </div>
            );
          })
        )}
      </div>
      <ConfirmModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={confirmDelete}
        title="Delete Investment?"
        message="Are you sure you want to remove this investment from your portfolio? This will update your total net worth tracking."
      />
    </div>
  );
};

export default InvestmentDashboard;
