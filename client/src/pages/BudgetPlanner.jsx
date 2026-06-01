import React, { useState, useEffect } from 'react';
import { budgetAPI } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import CategorySelect from '../components/CategorySelect';

const CATEGORIES = ['Food','Travel','Bills','Entertainment','Shopping','Health','Education','Other'];
const CAT_ICONS = { Food:'🍕', Travel:'✈️', Bills:'🧾', Entertainment:'🎬', Shopping:'🛍️', Health:'💊', Education:'📚', Other:'📌' };

const CAT_OPTIONS = CATEGORIES.map(c => ({ value: c, label: `${CAT_ICONS[c]} ${c}` }));

const BudgetPlanner = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [newBudget, setNewBudget] = useState({ category: 'Food', amount: '', spent: '0' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => { fetchBudgets(); }, []);

  const fetchBudgets = async () => {
    try {
      const res = await budgetAPI.getAll();
      setBudgets(res.data);
    } catch (error) {
      console.error('Error fetching budgets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await budgetAPI.add(newBudget);
      setBudgets([res.data, ...budgets]);
      setNewBudget({ category: 'Food', amount: '', spent: '0' });
    } catch (error) {
      alert(error.msg || 'Error adding budget');
    }
  };

  const handleDelete = (id) => {
    setItemToDelete(id);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      if (itemToDelete) {
        await budgetAPI.delete(itemToDelete);
        setBudgets(budgets.filter(b => b._id !== itemToDelete));
        if (itemToDelete === editingId) {
          setEditingId(null);
          setEditData({});
        }
      }
    } catch (error) {
      console.error('Error deleting budget:', error);
    } finally {
      setIsModalOpen(false);
      setItemToDelete(null);
    }
  };

  const handleEdit = (budget) => { setEditingId(budget._id); setEditData(budget); };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await budgetAPI.update(editingId, editData);
      setBudgets(budgets.map(b => b._id === editingId ? res.data : b));
      setEditingId(null);
      setEditData({});
    } catch (error) {
      alert('Error updating budget');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px] text-text-secondary dark:text-slate-450 text-lg gap-3">
        <span>⏳</span> Loading your budgets...
      </div>
    );
  }

  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const remaining = totalBudget - totalSpent;

  return (
    <div className="max-w-[1300px] mx-auto">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-indigo-deep to-indigo-soft rounded-[20px] p-8 md:p-10 mb-8 text-white relative overflow-hidden shadow-lg">
        <div className="absolute -top-[40px] -right-[40px] w-[200px] h-[200px] bg-white/5 rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-[60px] -left-[20px] w-[280px] h-[280px] bg-white/5 rounded-full pointer-events-none"></div>
        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] mb-2">Budget Planner</h1>
            <p className="text-white/80 text-[0.95rem] md:text-base">Set spending limits and track how well you're sticking to your plan.</p>
          </div>
          <span className="text-[3.5rem] opacity-60">📋</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-primary-vibrant">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Total Budget</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{totalBudget.toLocaleString('en-IN')}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">{budgets.length} budgets set</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-coral border-t-coral">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Total Spent</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{totalSpent.toLocaleString('en-IN')}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">
            {totalBudget > 0 ? ((totalSpent/totalBudget)*100).toFixed(1) : 0}% of budget used
          </p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-emerald">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Remaining</h3>
          <div className="text-2xl md:text-3xl font-extrabold tracking-[-0.03em] mb-1" style={{color: remaining >= 0 ? '#10B981' : '#EF4444'}}>₹{Math.abs(remaining).toLocaleString('en-IN')}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">{remaining >= 0 ? 'Available to spend' : 'Over budget!'}</p>
        </div>
      </div>

      {/* Add / Edit Form */}
      <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom mb-8">
        <h3 className="text-lg font-bold text-text-primary dark:text-white mb-6">
          <span>{editingId ? '✏️ Edit Budget' : '➕ Add New Budget'}</span>
        </h3>
        {editingId ? (
          <form onSubmit={handleUpdate}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
              <div className="flex flex-col">
                <label className="font-semibold text-sm text-text-secondary dark:text-slate-400 mb-2 uppercase tracking-[0.04em]">Category</label>
                <CategorySelect 
                  value={editData.category||''} 
                  onChange={(e) => setEditData({...editData, category: e.target.value})} 
                  options={CAT_OPTIONS}
                />
              </div>
              <div className="flex flex-col">
                <label className="font-semibold text-sm text-text-secondary dark:text-slate-400 mb-2 uppercase tracking-[0.04em]">Monthly Amount</label>
                <input type="number" step="0.01" className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10" value={editData.amount}
                  onChange={(e) => setEditData({...editData, amount: parseFloat(e.target.value)})} required />
              </div>
              <div className="flex flex-col">
                <label className="font-semibold text-sm text-text-secondary dark:text-slate-400 mb-2 uppercase tracking-[0.04em]">Amount Spent</label>
                <input type="number" step="0.01" className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10" value={editData.spent}
                  onChange={(e) => setEditData({...editData, spent: parseFloat(e.target.value)})} />
              </div>
            </div>
            <div className="flex gap-4 mt-4">
              <button type="submit" className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-emerald text-white border-none cursor-pointer transition-all duration-200 hover:brightness-110">Update Budget</button>
              <button type="button" onClick={() => {setEditingId(null); setEditData({});}} className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-slate-100 dark:bg-slate-700 text-text-primary dark:text-white border-none cursor-pointer transition-all duration-200 hover:bg-slate-200 dark:hover:bg-slate-600">Cancel</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleAdd}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <div className="flex flex-col">
                <label className="font-semibold text-sm text-text-secondary dark:text-slate-400 mb-2 uppercase tracking-[0.04em]">Category</label>
                <CategorySelect 
                  value={newBudget.category} 
                  onChange={(e) => setNewBudget({...newBudget, category: e.target.value})} 
                  options={CAT_OPTIONS}
                  required
                />
              </div>
              <div className="flex flex-col">
                <label className="font-semibold text-sm text-text-secondary dark:text-slate-400 mb-2 uppercase tracking-[0.04em]">Monthly Amount</label>
                <input type="number" step="0.01" className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10" value={newBudget.amount}
                  onChange={(e) => setNewBudget({...newBudget, amount: e.target.value})}
                  placeholder="e.g. 5000" required />
              </div>
            </div>
            <button type="submit" className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-primary-vibrant text-white border-none cursor-pointer transition-all duration-200 hover:brightness-110">Add Budget</button>
          </form>
        )}
      </div>

      {/* Budgets List */}
      <div>
        <h3 className="mb-5 text-text-primary dark:text-white font-bold text-lg">
          Your Budgets ({budgets.length})
        </h3>
        {budgets.length === 0 ? (
          <div className="text-center p-12 bg-surface-color dark:bg-slate-800 border-2 border-dashed border-border-color dark:border-slate-700 rounded-[20px]">
            <span className="text-[4rem] mb-6 block opacity-60">📋</span>
            <h3 className="text-lg font-bold text-text-primary dark:text-white mb-3">No Budgets Planned Yet</h3>
            <p className="text-text-secondary dark:text-slate-400 max-w-md mx-auto mb-6 text-sm">Create spending limits for categories like Food, Bills, or Entertainment. Staying within budget is the #1 habit of financially free people.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              {['Food 🍕','Bills 🧾','Entertainment 🎬','Travel ✈️'].map(c => (
                <span key={c} className="bg-bg-color dark:bg-slate-900 px-4 py-2 rounded-full text-xs font-semibold text-text-secondary dark:text-slate-400">{c}</span>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {budgets.map((budget) => {
              const progress = budget.amount > 0 ? Math.min((budget.spent / budget.amount) * 100, 100) : 0;
              const isOver = budget.spent > budget.amount;
              return (
                <div key={budget._id} className="p-7 border-l-4 border-l-primary-vibrant bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-2xl shadow-custom transition-all duration-250 hover:shadow-custom-hover hover:-translate-y-[3px] hover:border-border-strong dark:hover:border-slate-600">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-3xl">{CAT_ICONS[budget.category] || '📌'}</span>
                      <h4 className="text-base font-bold text-text-primary dark:text-white mt-2">{budget.category}</h4>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(budget)} className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-bold rounded-[8px] bg-transparent text-teal border border-teal cursor-pointer transition-colors hover:bg-mint-teal">Edit</button>
                      <button onClick={() => handleDelete(budget._id)} className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-bold rounded-[8px] bg-coral text-white border-none cursor-pointer transition-colors hover:brightness-110">Delete</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs text-text-secondary dark:text-slate-450 mb-4 bg-bg-color dark:bg-slate-900 p-3 rounded-lg border border-border-color dark:border-slate-700/50">
                    <div>Budget: <strong className="text-text-primary dark:text-white block mt-0.5">₹{budget.amount.toLocaleString('en-IN')}</strong></div>
                    <div>Spent: <strong className="block mt-0.5" style={{color: isOver ? '#EF4444' : 'inherit'}}>₹{budget.spent.toLocaleString('en-IN')}</strong></div>
                    <div>Left: <strong className="block mt-0.5" style={{color: isOver ? '#EF4444' : '#10B981'}}>₹{(budget.amount - budget.spent).toLocaleString('en-IN')}</strong></div>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex-1 h-[8px] bg-border-color dark:bg-slate-700 rounded-[4px] overflow-hidden">
                      <div className="h-full rounded-[4px] transition-[width] duration-500 bg-gradient-to-r from-indigo-deep to-indigo-soft" style={{width:`${progress}%`, backgroundColor: isOver ? '#EF4444' : undefined, backgroundImage: isOver ? 'none' : undefined}}></div>
                    </div>
                    <span className="text-[0.82rem] font-bold white-space-nowrap" style={{color: isOver ? '#EF4444' : 'var(--text-secondary)'}}>
                      {progress.toFixed(1)}% {isOver ? '⚠️ Over!' : 'used'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <ConfirmModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={confirmDelete}
        title="Delete Budget?"
        message="Are you sure you want to remove this budget category? This cannot be undone."
      />
    </div>
  );
};

export default BudgetPlanner;
