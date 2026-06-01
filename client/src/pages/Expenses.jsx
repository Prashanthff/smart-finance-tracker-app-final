import React, { useState, useEffect } from 'react';
import { expenseAPI } from '../services/api';
import ExpenseForm from '../components/ExpenseForm';
import ConfirmModal from '../components/ConfirmModal';

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => { fetchExpenses(); }, []);

  const fetchExpenses = async () => {
    try {
      const res = await expenseAPI.getAll();
      setExpenses(res.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    setItemToDelete(id);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      if (itemToDelete) {
        await expenseAPI.delete(itemToDelete);
        setExpenses(expenses.filter(exp => exp._id !== itemToDelete));
      }
    } catch (error) {
      console.error('Error deleting expense:', error);
    } finally {
      setIsModalOpen(false);
      setItemToDelete(null);
    }
  };

  const handleEdit = (expense) => { setEditingId(expense._id); setEditData(expense); };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await expenseAPI.update(editingId, editData);
      setExpenses(expenses.map(exp => exp._id === editingId ? res.data : exp));
      setEditingId(null);
      setEditData({});
    } catch (error) {
      console.error('Error updating expense:', error);
    }
  };

  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);

  const categoryIcons = { Food: '🍕', Travel: '✈️', Bills: '🧾', Entertainment: '🎬', Shopping: '🛍️', Health: '💊', Education: '📚', Other: '📌' };

  const getCategoryBadgeClass = (category) => {
    const mapping = {
      Food: 'bg-cat-food text-cat-food-text border-cat-food-text/10',
      Travel: 'bg-cat-travel text-cat-travel-text border-cat-travel-text/10',
      Bills: 'bg-cat-bills text-cat-bills-text border-cat-bills-text/10',
      Entertainment: 'bg-cat-entertainment text-cat-entertainment-text border-cat-entertainment-text/10',
      Shopping: 'bg-cat-shopping text-cat-shopping-text border-cat-shopping-text/10',
      Health: 'bg-cat-health text-cat-health-text border-cat-health-text/10',
      Education: 'bg-cat-education text-cat-education-text border-cat-education-text/10',
      Other: 'bg-cat-other text-cat-other-text border-cat-other-text/10',
    };
    return `px-3 py-1 rounded-full text-xs font-semibold border ${mapping[category] || 'bg-bg-color text-text-primary'}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px] text-text-secondary dark:text-slate-450 text-lg gap-3">
        <span>⏳</span> Loading your expenses...
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-indigo-deep to-indigo-soft rounded-[20px] p-8 md:p-10 mb-8 text-white relative overflow-hidden shadow-lg">
        <div className="absolute -top-[40px] -right-[40px] w-[200px] h-[200px] bg-white/5 rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-[60px] -left-[20px] w-[280px] h-[280px] bg-white/5 rounded-full pointer-events-none"></div>
        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] mb-2">Expense Tracker</h1>
            <p className="text-white/80 text-[0.95rem] md:text-base">Monitor and manage your daily spending with ease.</p>
          </div>
          <span className="text-[3.5rem] opacity-60">💸</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-coral">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Total Spent</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{total.toLocaleString('en-IN', {minimumFractionDigits: 2})}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">{expenses.length} transaction{expenses.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-emerald">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">This Month</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">
            ₹{expenses.filter(e => new Date(e.date).getMonth() === new Date().getMonth())
              .reduce((s,e) => s + parseFloat(e.amount||0), 0)
              .toLocaleString('en-IN', {minimumFractionDigits: 2})}
          </div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">Current month</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-primary-vibrant">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Categories</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">{new Set(expenses.map(e => e.category)).size}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">Unique categories</p>
        </div>
      </div>

      {/* Add Expense Form */}
      <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom mb-8">
        <h3 className="text-lg font-bold text-text-primary dark:text-white mb-6 flex items-center gap-2">
          <span>➕</span> Add New Expense
        </h3>
        <ExpenseForm onAdd={(expense) => setExpenses([expense, ...expenses])} />
      </div>

      {/* Expenses Table */}
      <div>
        <h3 className="mb-4 text-text-primary dark:text-white font-bold text-lg">
          Transaction History ({expenses.length})
        </h3>
        {expenses.length === 0 ? (
          <div className="text-center p-12 bg-surface-color dark:bg-slate-800 border-2 border-dashed border-border-color dark:border-slate-700 rounded-[20px]">
            <span className="text-[4rem] mb-6 block opacity-60">💸</span>
            <h3 className="text-lg font-bold text-text-primary dark:text-white mb-3">No Expenses Recorded Yet</h3>
            <p className="text-text-secondary dark:text-slate-400 max-w-md mx-auto mb-6 text-sm">Start tracking your spending by adding your first expense above. Every rupee counts toward a smarter financial future!</p>
            <div className="flex gap-4 justify-center flex-wrap">
              {['Food 🍕', 'Travel ✈️', 'Bills 🧾', 'Shopping 🛍️'].map(c => (
                <span key={c} className="bg-bg-color dark:bg-slate-900 px-4 py-2 rounded-full text-xs font-semibold text-text-secondary dark:text-slate-400">{c}</span>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full overflow-x-auto bg-surface-color dark:bg-slate-800 rounded-2xl shadow-custom border border-border-color dark:border-slate-700">
            <table className="w-full border-collapse">
              <thead className="bg-bg-color dark:bg-slate-900 border-b border-border-color dark:border-slate-700">
                <tr>
                  <th className="px-5 py-4 text-left text-xs font-extrabold text-text-secondary dark:text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-5 py-4 text-left text-xs font-extrabold text-text-secondary dark:text-slate-400 uppercase tracking-wider">Category</th>
                  <th className="px-5 py-4 text-left text-xs font-extrabold text-text-secondary dark:text-slate-400 uppercase tracking-wider">Amount</th>
                  <th className="px-5 py-4 text-left text-xs font-extrabold text-text-secondary dark:text-slate-400 uppercase tracking-wider">Notes</th>
                  <th className="px-5 py-4 text-left text-xs font-extrabold text-text-secondary dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map(expense => (
                  <tr key={expense._id} className="hover:bg-bg-color/50 dark:hover:bg-slate-900/30 transition-colors duration-150">
                    <td className="px-5 py-4 text-sm text-text-primary dark:text-white border-b border-border-color dark:border-slate-700/50">{new Date(expense.date).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}</td>
                    <td className="px-5 py-4 text-sm text-text-primary dark:text-white border-b border-border-color dark:border-slate-700/50">
                      <span className={getCategoryBadgeClass(expense.category)}>
                        {categoryIcons[expense.category] || '📌'} {expense.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-coral border-b border-border-color dark:border-slate-700/50">
                      -₹{parseFloat(expense.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}
                    </td>
                    <td className="px-5 py-4 text-sm text-text-secondary dark:text-slate-400 border-b border-border-color dark:border-slate-700/50 truncate max-w-xs">{expense.notes || '—'}</td>
                    <td className="px-5 py-4 text-sm border-b border-border-color dark:border-slate-700/50">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(expense)} className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-[8px] bg-transparent text-teal border border-teal cursor-pointer transition-colors hover:bg-mint-teal">Edit</button>
                        <button onClick={() => handleDelete(expense._id)} className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-[8px] bg-coral text-white border-none cursor-pointer transition-colors hover:brightness-110">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingId && (
        <div className="fixed inset-0 w-full h-full bg-black/40 backdrop-blur-[8px] flex items-center justify-center z-[2000]">
          <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[20px] p-8 w-[90%] max-w-[450px] shadow-2xl relative">
            <h3 className="text-lg font-bold text-text-primary dark:text-white mb-6">✏️ Edit Expense</h3>
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Amount</label>
                <input type="number" className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10" value={editData.amount} onChange={(e) => setEditData({...editData, amount: e.target.value})} />
              </div>
              <div className="flex flex-col">
                <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Category</label>
                <select className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10" value={editData.category} onChange={(e) => setEditData({...editData, category: e.target.value})}>
                  {['Food','Travel','Bills','Entertainment','Shopping','Health','Education','Other'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex gap-4 mt-2">
                <button type="submit" className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-primary-vibrant text-white border-none cursor-pointer transition-all duration-200 hover:brightness-110 hover:shadow-[0_4px_14px_rgba(30,58,95,0.2)]">Update</button>
                <button type="button" onClick={() => setEditingId(null)} className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-slate-100 dark:bg-slate-700 text-text-primary dark:text-white border-none cursor-pointer transition-all duration-200 hover:bg-slate-200 dark:hover:bg-slate-600">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={confirmDelete}
        title="Delete Expense?"
        message="Are you sure you want to remove this transaction? This will affect your budget and reports."
      />
    </div>
  );
};

export default Expenses;
