import React, { useState } from 'react';
import { expenseAPI } from '../services/api';
import CategorySelect from './CategorySelect';

const CAT_OPTIONS = [
  { value: 'Food',          label: '🍕 Food' },
  { value: 'Travel',        label: '✈️ Travel' },
  { value: 'Bills',         label: '🧾 Bills' },
  { value: 'Entertainment', label: '🎬 Entertainment' },
  { value: 'Shopping',      label: '🛍️ Shopping' },
  { value: 'Health',        label: '💊 Health' },
  { value: 'Education',     label: '📚 Education' },
  { value: 'Other',         label: '📌 Other' },
];

const ExpenseForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({ amount: '', category: 'Food', date: new Date().toISOString().split('T')[0], notes: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await expenseAPI.add(formData);
      onAdd(res.data);
      setFormData({ amount: '', category: 'Food', date: new Date().toISOString().split('T')[0], notes: '' });
    } catch (error) {
      console.error('Error adding expense:', error);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <div className="flex flex-col">
          <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Amount (₹)</label>
          <input
            type="number" step="0.01" min="0"
            className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10 placeholder-text-muted"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            required placeholder="0.00"
          />
        </div>
        <div className="flex flex-col">
          <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Category</label>
          <CategorySelect 
            value={formData.category} 
            onChange={(e) => setFormData({...formData, category: e.target.value})} 
            options={CAT_OPTIONS}
            required
          />
        </div>
        <div className="flex flex-col">
          <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Date</label>
          <input
            type="date"
            className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10 placeholder-text-muted"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
          />
        </div>
        <div className="flex flex-col">
          <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">Notes (optional)</label>
          <input
            type="text"
            className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10 placeholder-text-muted"
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
            placeholder="e.g. Dinner at restaurant"
          />
        </div>
      </div>
      <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 px-7 py-3 font-bold rounded-lg text-[0.95rem] bg-primary-vibrant text-white border-none cursor-pointer transition-all duration-200 hover:brightness-110 hover:shadow-[0_4px_14px_rgba(30,58,95,0.2)] disabled:opacity-50">
        {loading ? '⏳ Adding...' : '➕ Add Expense'}
      </button>
    </form>
  );
};

export default ExpenseForm;
