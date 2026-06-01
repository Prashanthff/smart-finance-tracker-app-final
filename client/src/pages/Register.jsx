import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err || 'Failed to create account. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f1e35] via-[#1E3A5F] to-[#2D4A73] py-8 px-4 relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute -top-[100px] -right-[100px] w-[400px] h-[400px] bg-white/5 rounded-full pointer-events-none"></div>
      <div className="absolute -bottom-[120px] -left-[80px] w-[500px] h-[500px] bg-white/5 rounded-full pointer-events-none"></div>

      <div className="bg-surface-color dark:bg-slate-800 rounded-[24px] p-[2.75rem_2.5rem] w-full max-w-[440px] shadow-2xl relative z-10 fade-in-up">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="w-[60px] h-[60px] bg-gradient-to-br from-[#1E3A5F] to-[#2D4A73] rounded-[16px] flex items-center justify-center text-3xl mx-auto mb-4 shadow-[0_8px_20px_rgba(30,58,95,0.3)]">💎</div>
          <h1 className="text-[1.75rem] font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-1">SmartFinance</h1>
          <p className="text-text-secondary dark:text-slate-400 text-[0.95rem]">Create your free account</p>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 p-3 px-4 rounded-[10px] text-[0.9rem] font-semibold mb-6 flex items-center gap-2">
            <span>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col">
            <label className="text-[0.85rem] font-bold text-text-secondary dark:text-slate-400 mb-2 uppercase tracking-[0.04em]" htmlFor="name">Full Name</label>
            <input
              id="name" type="text" value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 h-[46px] border border-border-strong dark:border-slate-600 rounded-[10px] text-[0.95rem] bg-bg-color dark:bg-slate-900 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-indigo-deep dark:focus:border-blue-400 focus:bg-surface-color focus:ring-4 focus:ring-blue-400/10 placeholder-slate-400"
              placeholder="John Doe" required autoComplete="name"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-[0.85rem] font-bold text-text-secondary dark:text-slate-400 mb-2 uppercase tracking-[0.04em]" htmlFor="email">Email Address</label>
            <input
              id="email" type="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 h-[46px] border border-border-strong dark:border-slate-600 rounded-[10px] text-[0.95rem] bg-bg-color dark:bg-slate-900 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-indigo-deep dark:focus:border-blue-400 focus:bg-surface-color focus:ring-4 focus:ring-blue-400/10 placeholder-slate-400"
              placeholder="you@example.com" required autoComplete="email"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-[0.85rem] font-bold text-text-secondary dark:text-slate-400 mb-2 uppercase tracking-[0.04em]" htmlFor="password">Password</label>
            <input
              id="password" type="password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 h-[46px] border border-border-strong dark:border-slate-600 rounded-[10px] text-[0.95rem] bg-bg-color dark:bg-slate-900 text-text-primary dark:text-white transition-all duration-200 outline-none focus:border-indigo-deep dark:focus:border-blue-400 focus:bg-surface-color focus:ring-4 focus:ring-blue-400/10 placeholder-slate-400"
              placeholder="At least 6 characters" minLength="6"
              required autoComplete="new-password"
            />
          </div>

          {/* Feature highlights */}
          <div className="flex flex-col gap-2 bg-bg-color dark:bg-slate-900/50 p-[14px] px-4 rounded-[10px]">
            <div className="flex items-center gap-2 text-[0.875rem] text-text-secondary dark:text-slate-400 font-medium"><span>✅</span> Free expense tracking</div>
            <div className="flex items-center gap-2 text-[0.875rem] text-text-secondary dark:text-slate-400 font-medium"><span>✅</span> Budget planning tools</div>
            <div className="flex items-center gap-2 text-[0.875rem] text-text-secondary dark:text-slate-400 font-medium"><span>✅</span> Investment portfolio</div>
          </div>

          <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 p-3 font-bold rounded-lg text-lg cursor-pointer transition-all duration-200 border-none select-none outline-none bg-emerald text-white hover:brightness-110 hover:shadow-[0_8px_20px_rgba(16,185,129,0.3)] mt-2 disabled:opacity-50">
            {loading ? '⏳ Creating account...' : '🚀 Create Free Account'}
          </button>
        </form>

        <div className="text-center mt-7 border-t border-border-color dark:border-slate-700 pt-6 text-text-secondary dark:text-slate-400 text-[0.9rem]">
          <p>Already have an account? <Link to="/login" className="text-indigo-deep dark:text-blue-400 font-bold no-underline hover:text-indigo-soft dark:hover:text-blue-300">Sign in →</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
