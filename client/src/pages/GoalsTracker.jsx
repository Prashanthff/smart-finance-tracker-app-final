import React, { useState, useEffect } from 'react';
import { goalAPI } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';

const GoalsTracker = () => {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState({ title: '', targetAmount: '' });
  const [loading, setLoading] = useState(true);
  const [addingAmountId, setAddingAmountId] = useState(null);
  const [amountInput, setAmountInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => { fetchGoals(); }, []);

  const fetchGoals = async () => {
    try {
      const res = await goalAPI.getAll();
      setGoals(res.data);
    } catch (error) {
      console.error('Error fetching goals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddGoal = async (e) => {
    e.preventDefault();
    try {
      const res = await goalAPI.add(newGoal);
      setGoals([res.data, ...goals]);
      setNewGoal({ title: '', targetAmount: '' });
    } catch (error) {
      console.error('Error adding goal:', error);
    }
  };

  const handleAddAmount = async (goalId) => {
    if (!amountInput || isNaN(amountInput)) return;
    try {
      await goalAPI.addAmount(goalId, { amount: parseFloat(amountInput) });
      setAddingAmountId(null);
      setAmountInput('');
      fetchGoals();
    } catch (error) {
      console.error('Error adding to goal:', error);
    }
  };

  const handleDeleteGoal = (id) => {
    setItemToDelete(id);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      if (itemToDelete) {
        await goalAPI.delete(itemToDelete);
        setGoals(goals.filter(g => g._id !== itemToDelete));
      }
    } catch (error) {
      console.error('Error deleting goal:', error);
    } finally {
      setIsModalOpen(false);
      setItemToDelete(null);
    }
  };

  const totalSaved = goals.reduce((s, g) => s + g.currentAmount, 0);
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);
  const completed = goals.filter(g => g.currentAmount >= g.targetAmount).length;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px] text-text-secondary dark:text-slate-450 text-lg gap-3">
        <span>⏳</span> Loading your goals...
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
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] mb-2">Savings Goals</h1>
            <p className="text-white/80 text-[0.95rem] md:text-base">Define your financial dreams and track your progress toward achieving them.</p>
          </div>
          <span className="text-[3.5rem] opacity-60">🎯</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-emerald">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Total Saved</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{totalSaved.toLocaleString('en-IN')}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">Across all goals</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-primary-vibrant">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Target Amount</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{totalTarget.toLocaleString('en-IN')}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">Combined target</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-amber">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Completed</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">{completed} / {goals.length}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">Goals achieved</p>
        </div>
      </div>

      {/* Create Goal Form */}
      <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom mb-8">
        <h3 className="text-lg font-bold text-text-primary dark:text-white mb-6 flex items-center gap-2">
          <span>➕</span> Create New Goal
        </h3>
        <form onSubmit={handleAddGoal}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div className="flex flex-col">
              <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Goal Name</label>
              <input
                type="text"
                className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10 placeholder-text-muted"
                value={newGoal.title}
                onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                placeholder="e.g. Emergency Fund, New Laptop"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Target Amount</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10 placeholder-text-muted"
                value={newGoal.targetAmount}
                onChange={(e) => setNewGoal({...newGoal, targetAmount: e.target.value})}
                placeholder="e.g. 50000"
                required
              />
            </div>
          </div>
          <button type="submit" className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-emerald text-white border-none cursor-pointer transition-all duration-200 hover:brightness-110">Create Goal</button>
        </form>
      </div>

      {/* Goals Grid */}
      <h3 className="mb-5 text-text-primary dark:text-white font-bold text-lg">
        Your Goals ({goals.length})
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.length === 0 ? (
          <div className="col-span-full text-center p-12 bg-surface-color dark:bg-slate-800 border-2 border-dashed border-border-color dark:border-slate-700 rounded-[20px]">
            <span className="text-[4rem] mb-6 block opacity-60">🎯</span>
            <h3 className="text-lg font-bold text-text-primary dark:text-white mb-3">No Savings Goals Yet</h3>
            <p className="text-text-secondary dark:text-slate-400 max-w-md mx-auto mb-6 text-sm">Great wealth starts with a clear goal. Add your first savings target — whether it's an emergency fund, a vacation, or a new gadget!</p>
            <div className="flex gap-4 justify-center flex-wrap">
              {['Emergency Fund 🛡️','Vacation ✈️','New Car 🚗','Education 📚'].map(g => (
                <span key={g} className="bg-bg-color dark:bg-slate-900 px-4 py-2 rounded-full text-xs font-semibold text-text-secondary dark:text-slate-400">{g}</span>
              ))}
            </div>
          </div>
        ) : (
          goals.map((goal) => {
            const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100).toFixed(1);
            const isComplete = goal.currentAmount >= goal.targetAmount;
            return (
              <div key={goal._id} className="p-7 bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-2xl shadow-custom transition-all duration-250 hover:shadow-custom-hover hover:-translate-y-[3px] hover:border-border-strong dark:hover:border-slate-600">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-base font-bold text-text-primary dark:text-white mt-1">{isComplete ? '✅' : '🎯'} {goal.title}</h4>
                  {isComplete && (
                    <span className="bg-emerald/10 text-emerald border border-emerald/20 px-2 py-0.5 rounded-full text-xs font-bold">
                      Complete!
                    </span>
                  )}
                </div>

                <div className="my-4">
                  <div className="h-[10px] bg-border-color dark:bg-slate-700 rounded-full overflow-hidden mb-1.5">
                    <div className="h-full bg-gradient-to-r from-emerald to-[#059669] rounded-full transition-[width] duration-500" style={{width:`${progress}%`, backgroundColor: isComplete ? '#10B981' : undefined}}></div>
                  </div>
                  <span className="font-bold text-emerald text-[0.9rem]">{progress}%</span>
                </div>

                <div className="flex justify-between mb-5 text-[0.875rem] text-text-secondary dark:text-slate-450 bg-bg-color dark:bg-slate-900 p-3 px-4 rounded-lg border border-border-color dark:border-slate-700/50">
                  <span>Saved: <strong className="text-text-primary dark:text-white font-bold ml-1">₹{goal.currentAmount.toLocaleString('en-IN')}</strong></span>
                  <span>Target: <strong className="text-text-primary dark:text-white font-bold ml-1">₹{goal.targetAmount.toLocaleString('en-IN')}</strong></span>
                </div>

                <div className="flex gap-2 flex-wrap items-center">
                  {addingAmountId === goal._id ? (
                    <div className="flex gap-2 items-center flex-1">
                      <input
                        type="number"
                        className="flex-1 px-3 h-[38px] text-[0.9rem] rounded-lg border border-border-color dark:border-slate-700 bg-surface-color dark:bg-slate-850 text-text-primary dark:text-white transition-all outline-none focus:border-indigo-deep focus:ring-2 focus:ring-blue-400/10 min-w-0"
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        placeholder="Amount"
                        autoFocus
                      />
                      <button onClick={() => handleAddAmount(goal._id)} className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-[8px] bg-emerald text-white border-none cursor-pointer transition-colors hover:brightness-110">Save</button>
                      <button onClick={() => setAddingAmountId(null)} className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-[8px] bg-slate-100 dark:bg-slate-750 text-text-primary dark:text-white border-none cursor-pointer transition-colors hover:bg-slate-200 dark:hover:bg-slate-700">✕</button>
                    </div>
                  ) : (
                    <>
                      {!isComplete && (
                        <button
                          onClick={() => { setAddingAmountId(goal._id); setAmountInput(''); }}
                          className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-[8px] bg-primary-vibrant text-white border-none cursor-pointer transition-colors hover:brightness-110"
                        >
                          + Add Funds
                        </button>
                      )}
                      <button onClick={() => handleDeleteGoal(goal._id)} className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-[8px] bg-coral text-white border-none cursor-pointer transition-colors hover:brightness-110">Delete</button>
                    </>
                  )}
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
        title="Delete Savings Goal?"
        message="Are you sure you want to remove this financial goal? Your progress tracking for this goal will be permanently lost."
      />
    </div>
  );
};

export default GoalsTracker;
