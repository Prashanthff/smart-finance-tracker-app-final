import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { expenseAPI, budgetAPI, goalAPI, investmentAPI } from '../services/api';
import {
  Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement,
  ArcElement, Title, Tooltip, Legend, Filler, BarElement
} from 'chart.js';
import { Pie, Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler, BarElement);

const Dashboard = () => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [goals, setGoals] = useState([]);
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expRes, budRes, goalRes, invRes] = await Promise.all([
          expenseAPI.getAll(), budgetAPI.getAll(), goalAPI.getAll(), investmentAPI.getAll(),
        ]);
        setExpenses(expRes.data);
        setBudgets(budRes.data);
        setGoals(goalRes.data);
        setInvestments(invRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);

  // Get current theme color for text/grid
  const isDark = document.documentElement.classList.contains('dark') || document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#94A3B8' : '#64748B';
  const gridColor = isDark ? '#334155' : '#E2E8F0';
  const primaryBrand = isDark ? '#60A5FA' : '#1E3A5F';

  // Category breakdown
  const categoryExpenses = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount || 0);
    return acc;
  }, {});

  const categoryData = {
    labels: Object.keys(categoryExpenses),
    datasets: [{
      data: Object.values(categoryExpenses),
      backgroundColor: ['#EF4444','#F59E0B','#10B981','#3B82F6','#8B5CF6','#06B6D4','#84CC16','#EC4899'],
      borderWidth: isDark ? 0 : 2,
      borderColor: isDark ? 'transparent' : '#fff',
    }],
  };

  // 30-day trend
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const expensesByDay = {};
  expenses.filter(exp => new Date(exp.date) >= thirtyDaysAgo).forEach(exp => {
    const dateKey = new Date(exp.date).toISOString().split('T')[0];
    expensesByDay[dateKey] = (expensesByDay[dateKey] || 0) + parseFloat(exp.amount || 0);
  });
  const thirtyDays = Array.from({length: 30}, (_, i) => {
    const date = new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000);
    return date.toISOString().split('T')[0];
  });
  const trendData = {
    labels: thirtyDays.map(date => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [{
      label: 'Daily Spending',
      data: thirtyDays.map(date => expensesByDay[date] || 0),
      borderColor: primaryBrand,
      backgroundColor: isDark ? 'rgba(96, 165, 250, 0.1)' : 'rgba(30, 58, 95, 0.08)',
      tension: 0.4,
      fill: true,
      pointRadius: 3,
      pointBackgroundColor: primaryBrand,
    }],
  };

  // Budget vs Spent bar chart
  const budgetChartData = {
    labels: budgets.map(b => b.category),
    datasets: [
      {
        label: 'Budget',
        data: budgets.map(b => b.amount),
        backgroundColor: isDark ? 'rgba(96, 165, 250, 0.6)' : 'rgba(30, 58, 95, 0.7)',
        borderRadius: 6,
      },
      {
        label: 'Spent',
        data: budgets.map(b => b.spent),
        backgroundColor: 'rgba(239, 68, 68, 0.7)',
        borderRadius: 6,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { padding: 16, font: { size: 12, family: 'Inter' }, color: textColor } }
    },
    scales: { 
      y: { 
        beginAtZero: true, 
        grid: { color: gridColor },
        ticks: { font: { size: 11 }, color: textColor } 
      },
      x: {
        grid: { display: false },
        ticks: { color: textColor }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { padding: 14, font: { size: 12, family: 'Inter' }, color: textColor } }
    }
  };

  const totalExpenses = expenses.reduce((s, e) => s + parseFloat(e.amount || 0), 0);
  const totalInvestments = investments.reduce((s, i) => s + parseFloat(i.currentValue || i.amount || 0), 0);
  const completedGoals = goals.filter(g => g.currentAmount >= g.targetAmount).length;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px] text-text-secondary dark:text-slate-450 text-lg gap-3">
        <span>⏳</span> Loading your dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-indigo-deep to-indigo-soft rounded-[20px] p-8 md:p-10 mb-8 text-white relative overflow-hidden shadow-lg">
        <div className="absolute -top-[40px] -right-[40px] w-[200px] h-[200px] bg-white/5 rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-[60px] -left-[20px] w-[280px] h-[280px] bg-white/5 rounded-full pointer-events-none"></div>
        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] mb-2">Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋</h1>
            <p className="text-white/80 text-[0.95rem] md:text-base">Here's a snapshot of your financial health as of {new Date().toLocaleDateString('en-IN', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}.</p>
          </div>
          <span className="text-[3.5rem] opacity-60">💎</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover hover:border-border-strong dark:hover:border-slate-600 border-t-4 border-t-coral">
          <div className="text-3xl mb-2">💸</div>
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Total Expenses</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{totalExpenses.toLocaleString('en-IN', {minimumFractionDigits:2})}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">{expenses.length} transaction{expenses.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover hover:border-border-strong dark:hover:border-slate-600 border-t-4 border-t-emerald">
          <div className="text-3xl mb-2">🎯</div>
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Savings Goals</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">{goals.length}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">{completedGoals} completed</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover hover:border-border-strong dark:hover:border-slate-600 border-t-4 border-t-primary-vibrant">
          <div className="text-3xl mb-2">📈</div>
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Portfolio Value</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">₹{totalInvestments.toLocaleString('en-IN', {minimumFractionDigits:2})}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">{investments.length} investments</p>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-hover hover:border-border-strong dark:hover:border-slate-600 border-t-4 border-t-amber">
          <div className="text-3xl mb-2">📋</div>
          <h3 className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-text-secondary dark:text-slate-400 mb-2">Active Budgets</h3>
          <div className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">{budgets.length}</div>
          <p className="text-text-secondary dark:text-slate-500 text-[0.85rem] mt-2">
            {budgets.filter(b => b.spent > b.amount).length} over limit
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom hover:shadow-custom-hover transition-all duration-250">
          <h3 className="mb-5 font-bold text-lg text-text-primary dark:text-white">📊 Expenses by Category</h3>
          <div className="h-[240px] w-full relative">
            {Object.keys(categoryExpenses).length > 0
              ? <Pie data={categoryData} options={pieOptions} />
              : <div className="flex flex-col items-center justify-center h-full text-text-secondary dark:text-slate-400 gap-3 text-center p-8">
                  <span className="text-[2.5rem] opacity-70">📊</span>
                  <span>Add expenses to see breakdown</span>
                </div>
            }
          </div>
        </div>
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom hover:shadow-custom-hover transition-all duration-250">
          <h3 className="mb-5 font-bold text-lg text-text-primary dark:text-white">📉 30-Day Spending Trend</h3>
          <div className="h-[240px] w-full relative">
            <Line data={trendData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Budget vs Spent Chart */}
      <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-8 shadow-custom hover:shadow-custom-hover transition-all duration-250 mb-8 min-h-[360px]">
        <h3 className="mb-5 font-bold text-lg text-text-primary dark:text-white">📋 Budget vs. Actual Spending</h3>
        {budgets.length > 0 ? (
          <div className="h-[280px]">
            <Bar data={budgetChartData} options={chartOptions} />
          </div>
        ) : (
          <div className="h-[280px] flex flex-col justify-center items-center bg-bg-color dark:bg-slate-900 rounded-[12px] border-2 border-dashed border-border-color dark:border-slate-700 p-8 text-center">
            <span className="text-[3.5rem] mb-4 opacity-60">📋</span>
            <h4 className="text-text-primary dark:text-white font-bold mb-2">No Budgets Set Yet</h4>
            <p className="text-text-secondary dark:text-slate-400 text-sm max-w-sm">Set spending limits in the Budget Planner to see your progress here.</p>
          </div>
        )}
      </div>

      {/* Quick Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Expenses */}
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-6 md:p-8 shadow-custom hover:shadow-custom-hover transition-all duration-250">
          <h3 className="mb-5 font-bold text-lg text-text-primary dark:text-white">🕐 Recent Expenses</h3>
          {expenses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center text-text-secondary dark:text-slate-400 gap-2">
              <div className="text-[2.5rem] opacity-70">💸</div>
              <p>No expenses yet. Start tracking!</p>
            </div>
          ) : (
            <div className="flex flex-col">
              {expenses.slice(0, 5).map(e => (
                <div key={e._id} className="flex justify-between items-center py-[0.85rem] border-b border-border-color dark:border-slate-750 last:border-b-0">
                  <div className="flex flex-col">
                    <div className="font-semibold text-[0.95rem] text-text-primary dark:text-white">{e.category}</div>
                    <div className="text-[0.8rem] text-text-secondary dark:text-slate-400">{new Date(e.date).toLocaleDateString()}</div>
                  </div>
                  <div className="font-bold text-coral">-₹{parseFloat(e.amount).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2})}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Goals Progress */}
        <div className="bg-surface-color dark:bg-slate-800 border border-border-color dark:border-slate-700 rounded-[16px] p-6 md:p-8 shadow-custom hover:shadow-custom-hover transition-all duration-250">
          <h3 className="mb-5 font-bold text-lg text-text-primary dark:text-white">🎯 Goals Progress</h3>
          {goals.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center text-text-secondary dark:text-slate-400 gap-2">
              <div className="text-[2.5rem] opacity-70">🎯</div>
              <p>No goals yet. Create a savings goal!</p>
            </div>
          ) : (
            <div>
              {goals.slice(0, 4).map(g => {
                const pct = Math.min((g.currentAmount/g.targetAmount)*100, 100);
                return (
                  <div key={g._id} className="mb-5">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-[0.9rem] text-text-primary dark:text-white">{g.title}</span>
                      <span className={`text-[0.85rem] font-bold ${pct >= 100 ? 'text-emerald' : 'text-text-secondary dark:text-slate-400'}`}>{pct.toFixed(0)}%</span>
                    </div>
                    <div className="h-[8px] bg-bg-color dark:bg-slate-900 rounded-[4px] overflow-hidden border border-border-color dark:border-slate-700">
                      <div className={`h-full rounded-[4px] transition-all duration-500 ${pct >= 100 ? 'bg-emerald' : 'bg-primary-vibrant'}`} style={{width:`${pct}%`}}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
