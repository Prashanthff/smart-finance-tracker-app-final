import React, { useState, useEffect } from 'react';
import { investmentAPI } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import CategorySelect from '../components/CategorySelect';
import '../styles/pages/investment-dashboard.css';

const TYPE_CONFIG = {
  'SIP':         { icon: '📈', color: '#10B981', bg: '#D1FAE5', label: 'SIP' },
  'Stock':       { icon: '📊', color: '#3B82F6', bg: '#DBEAFE', label: 'Stock' },
  'Mutual Fund': { icon: '🏦', color: '#6366F1', bg: '#E0E7FF', label: 'Mutual Fund' },
  'FD':          { icon: '🔒', color: '#F59E0B', bg: '#FEF3C7', label: 'FD' },
  'Other':       { icon: '💼', color: '#6B7280', bg: '#F3F4F6', label: 'Other' },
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

  if (loading) return <div className="loading-state">⏳ Loading your portfolio...</div>;

  return (
    <div className="investment-dashboard">
      {/* Hero Header */}
      <div className="page-hero">
        <div className="page-hero-row">
          <div>
            <h1>Investment Portfolio</h1>
            <p>Track your SIPs, stocks, mutual funds, and FDs in one place.</p>
          </div>
          <span className="page-hero-icon">📈</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="summary-cards">
        <div className="card stat-card investments-accent">
          <h3>Total Portfolio</h3>
          <div className="stat-value">₹{totalPortfolio.toLocaleString('en-IN')}</div>
          <p style={{color:'var(--slate-medium)', fontSize:'0.85rem', marginTop:'0.4rem'}}>{investments.length} investment{investments.length !== 1 ? 's' : ''}</p>
        </div>
        {typeBreakdown.slice(0, 2).map(t => (
          <div key={t.type} className="card stat-card" style={{borderTopColor: TYPE_CONFIG[t.type]?.color, borderTopWidth:4, borderTopStyle:'solid'}}>
            <h3>{TYPE_CONFIG[t.type]?.icon} {t.type}</h3>
            <div className="stat-value">₹{t.total.toLocaleString('en-IN')}</div>
            <p style={{color:'var(--slate-medium)', fontSize:'0.85rem', marginTop:'0.4rem'}}>{t.count} position{t.count !== 1 ? 's' : ''}</p>
          </div>
        ))}
        {typeBreakdown.length === 0 && (
          <div className="card" style={{display:'flex', alignItems:'center', justifyContent:'center', color:'var(--slate-medium)'}}>
            Add your first investment →
          </div>
        )}
      </div>

      {/* Add Investment Form */}
      <div className="card investment-form">
        <h3 style={{marginBottom:'1.5rem', display:'flex', alignItems:'center', gap:'0.5rem'}}>
          ➕ Add New Investment
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Investment Type</label>
              <CategorySelect 
                value={newInvestment.type} 
                onChange={(e) => setNewInvestment({...newInvestment, type: e.target.value})} 
                options={TYPE_OPTIONS}
              />
            </div>
            <div className="form-group">
              <label>Investment Name</label>
              <input
                type="text"
                value={newInvestment.name}
                onChange={(e) => setNewInvestment({...newInvestment, name: e.target.value})}
                placeholder="e.g. HDFC Flexi Cap Fund"
                required
              />
            </div>
            <div className="form-group">
              <label>Amount Invested</label>
              <input
                type="number"
                step="0.01"
                value={newInvestment.amount}
                onChange={(e) => setNewInvestment({...newInvestment, amount: e.target.value})}
                placeholder="e.g. 10000"
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Add Investment</button>
        </form>
      </div>

      {/* Investments Grid */}
      <h3 style={{marginBottom:'1.25rem', color:'var(--slate-dark)', fontWeight:700}}>
        Your Investments ({investments.length})
      </h3>
      <div className="investments-grid">
        {investments.length === 0 ? (
          <div className="rich-empty-state">
            <span className="empty-icon">📈</span>
            <h3>No Investments Tracked Yet</h3>
            <p>Start building your wealth by adding your first investment. Track SIPs, stocks, and mutual funds all in one place.</p>
            <div style={{display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap'}}>
              {['SIP 📈', 'Stocks 📊', 'Mutual Funds 🏦', 'FD 🔒'].map(t => (
                <span key={t} style={{background:'var(--gray-light)', padding:'0.5rem 1rem', borderRadius:'20px', fontSize:'0.9rem', color:'var(--slate-medium)'}}>{t}</span>
              ))}
            </div>
          </div>
        ) : (
          investments.map((investment) => {
            const cfg = TYPE_CONFIG[investment.type] || TYPE_CONFIG['Other'];
            return (
              <div key={investment._id} className="card investment-card">
                <div className="investment-header">
                  <span className="type-badge" style={{background: cfg.bg, color: cfg.color}}>
                    {cfg.icon} {investment.type}
                  </span>
                  <button onClick={() => handleDeleteInvestment(investment._id)} className="btn btn-danger btn-sm">Delete</button>
                </div>
                <h4 style={{margin:'1rem 0 0.5rem', color:'var(--slate-dark)'}}>{investment.name}</h4>
                <div className="investment-amount">₹{parseFloat(investment.amount).toLocaleString('en-IN')}</div>
                <div className="investment-growth">
                  <span style={{color:'#10B981', fontWeight:700}}>↑ 12.5%</span>
                  <small>Estimated Annual Return</small>
                </div>
                <div style={{marginTop:'0.75rem', fontSize:'0.82rem', color:'var(--slate-medium)'}}>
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
