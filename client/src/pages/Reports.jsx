import React, { useState, useEffect } from 'react';
import { expenseAPI } from '../services/api';
import jsPDF from 'jspdf';

const CAT_ICONS = { Food:'🍕', Travel:'✈️', Bills:'🧾', Entertainment:'🎬', Shopping:'🛍️', Health:'💊', Education:'📚', Other:'📌' };

const Reports = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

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

  const filterExpenses = () => {
    if (!dateRange.start && !dateRange.end) return expenses;
    return expenses.filter(exp => {
      const expDate = new Date(exp.date);
      const start = dateRange.start ? new Date(dateRange.start) : new Date(0);
      const end = dateRange.end ? new Date(dateRange.end) : new Date();
      return expDate >= start && expDate <= end;
    });
  };

  const filteredExpenses = filterExpenses();
  const total = filteredExpenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
  const avg = filteredExpenses.length > 0 ? total / filteredExpenses.length : 0;

  // Category breakdown
  const categoryTotals = filteredExpenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount || 0);
    return acc;
  }, {});

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text('SmartFinance - Financial Report', 20, 20);
    doc.setFontSize(12);
    doc.text(`Generated: ${new Date().toLocaleDateString('en-IN')}`, 20, 30);
    doc.text(`Period: ${dateRange.start || 'All time'} → ${dateRange.end || 'Now'}`, 20, 38);
    doc.text(`Total Expenses: Rs. ${total.toLocaleString('en-IN')}`, 20, 48);
    doc.text(`Transactions: ${filteredExpenses.length}`, 20, 56);
    let y = 70;
    doc.setFontSize(10);
    filteredExpenses.forEach((exp) => {
      if (y > 280) { doc.addPage(); y = 20; }
      doc.text(`${new Date(exp.date).toLocaleDateString()} | ${exp.category} | Rs. ${parseFloat(exp.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})} | ${exp.notes || ''}`, 20, y);
      y += 8;
    });
    doc.save('smartfinance-report.pdf');
  };

  const exportCSV = () => {
    const rows = [
      ['Date', 'Category', 'Amount', 'Notes'],
      ...filteredExpenses.map(exp => [
        new Date(exp.date).toLocaleDateString(),
        exp.category,
        parseFloat(exp.amount).toFixed(2),
        exp.notes || ''
      ])
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartfinance-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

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
        <span>⏳</span> Generating your reports...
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
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] mb-2">Reports & Analytics</h1>
            <p className="text-white/80 text-[0.95rem] md:text-base">Analyze your spending patterns and export detailed financial reports.</p>
          </div>
          <span className="text-[3.5rem] opacity-60">📊</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-coral">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Total Expenses</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{total.toLocaleString('en-IN', {minimumFractionDigits:2})}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">{filteredExpenses.length} transactions</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-amber">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Average Expense</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{avg.toLocaleString('en-IN', {minimumFractionDigits:2})}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">Per transaction</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover border-t-4 border-t-emerald">
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Top Category</h3>
          <div className="text-xl md:text-2xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">
            {Object.keys(categoryTotals).length > 0
              ? `${CAT_ICONS[Object.entries(categoryTotals).sort((a,b)=>b[1]-a[1])[0][0]] || '📌'} ${Object.entries(categoryTotals).sort((a,b)=>b[1]-a[1])[0][0]}`
              : '—'}
          </div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">Highest spending</p>
        </div>
      </div>

      {/* Filters + Export */}
      <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom mb-8">
        <h3 className="text-lg font-bold text-text-primary dark:text-white mb-6 flex items-center gap-2">
          <span>🔍</span> Filter & Export
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <div className="flex flex-col">
            <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">From Date</label>
            <input type="date" className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10" value={dateRange.start} onChange={(e) => setDateRange({...dateRange, start: e.target.value})} />
          </div>
          <div className="flex flex-col">
            <label className="block text-text-secondary dark:text-slate-400 font-semibold mb-2 text-[0.85rem] uppercase tracking-[0.04em]">To Date</label>
            <input type="date" className="w-full px-4 h-[46px] border border-border-color dark:border-slate-700 rounded-[12px] text-[0.95rem] bg-surface-color dark:bg-slate-800 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10" value={dateRange.end} onChange={(e) => setDateRange({...dateRange, end: e.target.value})} />
          </div>
        </div>
        <div className="flex gap-4 flex-wrap flex-col sm:flex-row">
          <button onClick={exportPDF} className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-primary-vibrant text-white border-none cursor-pointer transition-all duration-200 hover:brightness-110 hover:shadow-[0_4px_14px_rgba(30,58,95,0.2)]">📄 Export PDF Report</button>
          <button onClick={exportCSV} className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-slate-100 dark:bg-slate-700 text-text-primary dark:text-white border-none cursor-pointer transition-all duration-200 hover:bg-slate-200 dark:hover:bg-slate-600">📊 Export CSV Spreadsheet</button>
          {(dateRange.start || dateRange.end) && (
            <button onClick={() => setDateRange({start:'', end:''})} className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg text-[0.95rem] bg-slate-100 dark:bg-slate-700 text-text-primary dark:text-white border-none cursor-pointer transition-all duration-200 hover:bg-slate-200 dark:hover:bg-slate-600">✕ Clear Filter</button>
          )}
        </div>
      </div>

      {/* Category Breakdown */}
      {Object.keys(categoryTotals).length > 0 && (
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom mb-8">
          <h3 className="text-lg font-bold text-text-primary dark:text-white mb-6">📊 Spending by Category</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Object.entries(categoryTotals).sort((a,b)=>b[1]-a[1]).map(([cat, amount]) => {
              const pct = total > 0 ? ((amount/total)*100).toFixed(1) : 0;
              return (
                <div key={cat} className="p-4 bg-bg-color dark:bg-slate-900 rounded-[12px] border border-border-color dark:border-slate-750">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-text-primary dark:text-white">{CAT_ICONS[cat] || '📌'} {cat}</span>
                    <span className="text-[0.85rem] text-text-secondary dark:text-slate-450 font-bold">{pct}%</span>
                  </div>
                  <div className="font-extrabold text-text-primary dark:text-white text-[1.1rem]">₹{amount.toLocaleString('en-IN', {minimumFractionDigits:2})}</div>
                  <div className="h-[4px] bg-border-color dark:bg-slate-700 rounded-[2px] mt-2 overflow-hidden">
                    <div className="h-full bg-primary-vibrant dark:bg-blue-400 rounded-[2px]" style={{width:`${pct}%`}}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Transactions Table */}
      <div>
        <h3 className="mb-4 text-text-primary dark:text-white font-bold text-lg">Recent Transactions ({filteredExpenses.length})</h3>
        {filteredExpenses.length === 0 ? (
          <div className="text-center p-12 bg-surface-color dark:bg-slate-800 border-2 border-dashed border-border-color dark:border-slate-700 rounded-[20px]">
            <span className="text-[4rem] mb-6 block opacity-60">📊</span>
            <h3 className="text-lg font-bold text-text-primary dark:text-white mb-3">No Data to Report</h3>
            <p className="text-text-secondary dark:text-slate-450 max-w-md mx-auto text-sm">Add some expenses first, then come back here to generate beautiful PDF and CSV reports with spending breakdowns.</p>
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
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.slice(0,25).map(expense => (
                  <tr key={expense._id} className="hover:bg-bg-color/50 dark:hover:bg-slate-900/30 transition-colors duration-150">
                    <td className="px-5 py-4 text-sm text-text-primary dark:text-white border-b border-border-color dark:border-slate-700/50">{new Date(expense.date).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}</td>
                    <td className="px-5 py-4 text-sm text-text-primary dark:text-white border-b border-border-color dark:border-slate-700/50">
                      <span className={getCategoryBadgeClass(expense.category)}>
                        {CAT_ICONS[expense.category] || '📌'} {expense.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-coral border-b border-border-color dark:border-slate-700/50">-₹{parseFloat(expense.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                    <td className="px-5 py-4 text-sm text-text-secondary dark:text-slate-400 border-b border-border-color dark:border-slate-700/50 truncate max-w-xs">{expense.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredExpenses.length > 25 && (
              <div className="px-5 py-4 text-text-secondary dark:text-slate-450 text-[0.85rem] border-t border-border-color dark:border-slate-700/50">
                Showing 25 of {filteredExpenses.length} transactions. Export PDF/CSV to see all.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
