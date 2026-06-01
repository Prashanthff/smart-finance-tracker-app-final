import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (id) => setOpenFaq(openFaq === id ? null : id);

  const features = [
    { icon: '💸', title: 'Smart Expense Tracking', desc: 'Log every transaction with categories, dates, and notes. Visual charts show exactly where your money goes.' },
    { icon: '📋', title: 'Budget Planning', desc: 'Set monthly spending limits per category and receive visual alerts when you\'re close to your limit.' },
    { icon: '🎯', title: 'Savings Goals', desc: 'Define financial goals like an Emergency Fund or a new car. Track progress with real-time percentage bars.' },
    { icon: '📈', title: 'Investment Portfolio', desc: 'Monitor SIPs, stocks, mutual funds, and FDs — all in a single dashboard with estimated returns.' },
    { icon: '📊', title: 'Reports & Analytics', desc: 'Generate detailed PDF and CSV reports. Filter by date range and see spending breakdowns by category.' },
    { icon: '🔒', title: 'Bank-Level Security', desc: 'JWT tokens, encrypted passwords, and per-user data isolation ensure your financial data stays private.' },
  ];

  const stats = [
    { value: '10k+', label: 'Active Users' },
    { value: '₹50Cr+', label: 'Total Tracked' },
    { value: '99.9%', label: 'Uptime' },
    { value: '4.9★', label: 'User Rating' },
  ];

  const steps = [
    { num: '01', icon: '📝', title: 'Create Your Account', desc: 'Sign up in under 60 seconds. No credit card required.' },
    { num: '02', icon: '💰', title: 'Log Your Finances', desc: 'Add expenses, budgets, goals, and investments through an intuitive dashboard.' },
    { num: '03', icon: '📊', title: 'Track & Analyse', desc: 'Watch interactive charts update in real-time as your data grows.' },
    { num: '04', icon: '🚀', title: 'Achieve Financial Freedom', desc: 'Hit your savings goals and build lasting financial healthy habits.' },
  ];

  const testimonials = [
    { quote: 'SmartFinance helped me save 30% more every month. The budget tracking feature is a game-changer!', name: 'Priya Sharma', role: 'Software Engineer, Bengaluru', initials: 'PS' },
    { quote: 'Finally an app that tracks SIPs and stocks in one place. The portfolio view is incredibly clean.', name: 'Rajesh Kumar', role: 'Business Analyst, Mumbai', initials: 'RK' },
    { quote: 'I had no idea where my salary was going. After 2 months with SmartFinance, I have full clarity.', name: 'Anika Patel', role: 'Marketing Manager, Delhi', initials: 'AP' },
  ];

  const faqs = [
    { id: 1, q: 'Is my financial data secure?', a: 'Absolutely. We use industry-standard JWT authentication, bcrypt password hashing, and strict per-user data isolation. Your data is never shared.' },
    { id: 2, q: 'Can I track multiple types of investments?', a: 'Yes! SmartFinance supports SIPs, Stocks, Mutual Funds, Fixed Deposits, and more — all with portfolio value tracking.' },
    { id: 3, q: 'How do I export my reports?', a: 'Navigate to the Reports page, set your date range, and click Export PDF or Export CSV. Reports download instantly to your device.' },
    { id: 4, q: 'Is there a mobile app?', a: 'SmartFinance is fully responsive and works beautifully on any mobile browser. A dedicated mobile app is on our roadmap.' },
    { id: 5, q: 'Can I set spending limits for specific categories?', a: 'Yes! The Budget Planner lets you set monthly limits per category (e.g., Food: ₹5000/month) with live progress bars.' },
  ];

  return (
    <div className="overflow-x-hidden font-sans">

      {/* ─── HERO ─── */}
      <section className="min-h-[92vh] flex items-center pt-28 pb-20 relative bg-bg-color bg-[radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.08)_0%,transparent_50%),radial-gradient(circle_at_15%_80%,rgba(30,58,95,0.06)_0%,transparent_45%)]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-full bg-[radial-gradient(40%_50%_at_50%_0%,rgba(16,185,129,0.06)_0%,transparent_100%)] z-[-1]"></div>
        <div className="max-w-[1200px] mx-auto px-6 w-full">
          <div className="max-w-[860px] mx-auto text-center fade-in-up">
            <div className="inline-block px-[18px] py-2 bg-surface-color dark:bg-slate-800 border border-[#10B981]/30 rounded-full text-[0.82rem] font-semibold text-[#059669] mb-7 shadow-[0_2px_12px_rgba(16,185,129,0.1)]">🚀 MERN Stack · JWT Auth · Real-Time Analytics</div>
            <h1 className="text-4xl md:text-5xl lg:text-[4.25rem] font-extrabold leading-[1.1] tracking-[-0.04em] mb-6 text-text-primary dark:text-white">
              Take Control of Your<br />
              <span className="bg-gradient-to-r from-primary-vibrant to-accent-vibrant bg-clip-text text-transparent">Financial Future</span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-text-secondary dark:text-slate-400 mb-10 max-w-[650px] mx-auto leading-relaxed">
              Track expenses, plan budgets, monitor investments, and hit your savings goals — 
              all in one beautiful, secure dashboard.
            </p>
            <div className="flex gap-4 justify-center flex-wrap mb-14">
              {user ? (
                <Link to="/dashboard" className="inline-flex items-center justify-center gap-[0.4rem] p-[14px_28px] rounded-xl font-bold text-[0.95rem] no-underline bg-primary-vibrant text-white shadow-[0_8px_24px_rgba(30,58,95,0.3)] transition-all duration-200 hover:bg-indigo-soft hover:-translate-y-[3px] hover:shadow-[0_12px_30px_rgba(30,58,95,0.35)]">Go to Dashboard →</Link>
              ) : (
                <>
                  <Link to="/register" className="inline-flex items-center justify-center gap-[0.4rem] p-[14px_28px] rounded-xl font-bold text-[0.95rem] no-underline bg-primary-vibrant text-white shadow-[0_8px_24px_rgba(30,58,95,0.3)] transition-all duration-200 hover:bg-indigo-soft hover:-translate-y-[3px] hover:shadow-[0_12px_30px_rgba(30,58,95,0.35)]">Start for Free →</Link>
                  <Link to="/login" className="inline-flex items-center justify-center gap-[0.4rem] p-[14px_28px] rounded-xl font-bold text-[0.95rem] no-underline bg-surface-color dark:bg-slate-800 text-primary-vibrant dark:text-blue-400 border-2 border-border-color dark:border-slate-700 transition-all duration-200 hover:border-primary-vibrant dark:hover:border-blue-400 hover:-translate-y-[2px]">Sign In</Link>
                </>
              )}
            </div>
            <div className="flex justify-center items-center gap-8 md:gap-12 flex-wrap">
              {stats.map((s, i) => (
                <div key={i} className="flex flex-col items-center gap-[0.2rem]">
                  <strong className="text-2xl lg:text-3xl font-extrabold text-primary-vibrant dark:text-blue-400">{s.value}</strong>
                  <span className="text-[0.8rem] text-text-secondary dark:text-slate-500 font-semibold">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="bg-surface-color dark:bg-slate-950 py-20" id="features">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block bg-bg-color dark:bg-slate-800 text-primary-vibrant dark:text-blue-400 border border-border-color dark:border-slate-700 px-4 py-[6px] rounded-full text-[0.82rem] font-bold tracking-[0.06em] uppercase mb-4">✨ Features</div>
            <h2 className="text-[1.75rem] md:text-3xl lg:text-[2.75rem] font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-4 leading-[1.2]">Everything You Need to Master Money</h2>
            <p className="text-[1.05rem] text-text-secondary dark:text-slate-400 max-w-[600px] mx-auto leading-[1.7]">Six powerful modules working together to give you complete financial clarity.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-bg-color dark:bg-slate-900 p-8 rounded-[20px] border border-border-color dark:border-slate-800 transition-all duration-300 hover:-translate-y-[6px] hover:shadow-custom-hover hover:border-accent-vibrant hover:bg-surface-color dark:hover:bg-slate-850 dark:hover:border-accent-vibrant">
                <div className="text-[2.5rem] mb-4">{f.icon}</div>
                <h3 className="text-lg font-bold mb-3 text-text-primary dark:text-white">{f.title}</h3>
                <p className="text-text-secondary dark:text-slate-450 leading-relaxed text-[0.95rem]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS BANNER ─── */}
      <section className="bg-bg-color dark:bg-slate-900 py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="bg-gradient-to-br from-primary-vibrant to-indigo-soft rounded-[24px] p-10 md:p-14 flex items-center justify-between gap-12 flex-wrap text-white">
            <div className="flex-1 min-w-[240px]">
              <h2 className="text-[1.4rem] md:text-2xl lg:text-[2rem] font-extrabold mb-3">Trusted by thousands of users across India</h2>
              <p className="opacity-80 mb-6">Join the growing community of financially empowered individuals.</p>
              <Link to="/register" className="inline-flex items-center justify-center gap-[0.4rem] p-[14px_28px] rounded-xl font-bold text-[0.95rem] no-underline bg-white text-primary-vibrant shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all duration-200 hover:brightness-110 hover:-translate-y-[2px]">Join Free Today →</Link>
            </div>
            <div className="grid grid-cols-2 gap-6 w-full md:w-auto">
              {stats.map((s, i) => (
                <div key={i} className="text-center bg-white/5 border border-white/10 p-4 rounded-xl min-w-[120px]">
                  <div className="text-2xl font-extrabold text-[#A7F3D0]">{s.value}</div>
                  <div className="text-[0.85rem] opacity-75 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="bg-surface-color dark:bg-slate-950 py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block bg-bg-color dark:bg-slate-800 text-primary-vibrant dark:text-blue-400 border border-border-color dark:border-slate-700 px-4 py-[6px] rounded-full text-[0.82rem] font-bold tracking-[0.06em] uppercase mb-4">🛤️ Process</div>
            <h2 className="text-[1.75rem] md:text-3xl lg:text-[2.75rem] font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-4 leading-[1.2]">How It Works</h2>
            <p className="text-[1.05rem] text-text-secondary dark:text-slate-400 max-w-[600px] mx-auto leading-[1.7]">Get started in four simple steps and transform your relationship with money.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((step, i) => (
              <div key={i} className="relative bg-bg-color dark:bg-slate-900 p-8 px-6 rounded-[20px] border border-border-color dark:border-slate-800 text-center transition-all duration-300 hover:-translate-y-[5px] hover:shadow-custom hover:border-accent-vibrant">
                <div className="text-[0.75rem] font-extrabold tracking-widest text-accent-vibrant mb-3 uppercase">{step.num}</div>
                <div className="text-[2.5rem] mb-3">{step.icon}</div>
                <h3 className="text-[1.1rem] font-bold mb-2 text-text-primary dark:text-white">{step.title}</h3>
                <p className="text-[0.88rem] text-text-secondary dark:text-slate-400 leading-relaxed">{step.desc}</p>
                {i < steps.length - 1 && (
                  <div className="absolute right-[-1rem] top-1/2 -translate-y-1/2 text-xl text-slate-300 dark:text-slate-700 z-10 hidden lg:block">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PREVIEW ─── */}
      <section className="bg-bg-color dark:bg-slate-900 py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block bg-surface-color dark:bg-slate-800 text-primary-vibrant dark:text-blue-400 border border-border-color dark:border-slate-700 px-4 py-[6px] rounded-full text-[0.82rem] font-bold tracking-[0.06em] uppercase mb-4">👁️ Dashboard</div>
            <h2 className="text-[1.75rem] md:text-3xl lg:text-[2.75rem] font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-4 leading-[1.2]">See It in Action</h2>
            <p className="text-[1.05rem] text-text-secondary dark:text-slate-400 max-w-[600px] mx-auto leading-[1.7]">Your financial summary, beautifully visualised in real-time.</p>
          </div>
          <div className="bg-surface-color dark:bg-slate-850 rounded-[24px] border border-border-color dark:border-slate-700 shadow-custom-hover overflow-hidden max-w-[900px] mx-auto">
            <div className="bg-[#1E3A5F] p-4 px-6 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#EF4444]"></span>
              <span className="w-3 h-3 rounded-full bg-[#F59E0B]"></span>
              <span className="w-3 h-3 rounded-full bg-[#10B981]"></span>
              <span className="bg-white/10 text-white/70 p-1 px-3 rounded-md text-[0.8rem] ml-2 flex-1 truncate">smartfinance.app/dashboard</span>
            </div>
            <div className="p-6 md:p-8">
              <div className="bg-gradient-to-r from-[#1E3A5F] to-[#2D4A73] text-white p-6 rounded-2xl font-bold text-lg mb-6 shadow-md">
                💎 Welcome back, User 👋
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-5 rounded-2xl text-center border-t-4 bg-bg-color dark:bg-slate-800 text-[0.85rem] leading-relaxed border-t-[#EF4444] shadow-sm">
                  <span className="text-xl">💸</span><br />
                  <strong className="text-lg text-text-primary dark:text-white block mt-1">₹12,450</strong>
                  <small className="text-text-secondary dark:text-slate-400 text-[0.78rem]">Total Expenses</small>
                </div>
                <div className="p-5 rounded-2xl text-center border-t-4 bg-bg-color dark:bg-slate-800 text-[0.85rem] leading-relaxed border-t-[#10B981] shadow-sm">
                  <span className="text-xl">🎯</span><br />
                  <strong className="text-lg text-text-primary dark:text-white block mt-1">3 / 5</strong>
                  <small className="text-text-secondary dark:text-slate-400 text-[0.78rem]">Goals Active</small>
                </div>
                <div className="p-5 rounded-2xl text-center border-t-4 bg-bg-color dark:bg-slate-800 text-[0.85rem] leading-relaxed border-t-[#1E3A5F] border-t-indigo-soft shadow-sm">
                  <span className="text-xl">📈</span><br />
                  <strong className="text-lg text-text-primary dark:text-white block mt-1">₹84,200</strong>
                  <small className="text-text-secondary dark:text-slate-400 text-[0.78rem]">Portfolio</small>
                </div>
                <div className="p-5 rounded-2xl text-center border-t-4 bg-bg-color dark:bg-slate-800 text-[0.85rem] leading-relaxed border-t-[#F59E0B] shadow-sm">
                  <span className="text-xl">📋</span><br />
                  <strong className="text-lg text-text-primary dark:text-white block mt-1">8</strong>
                  <small className="text-text-secondary dark:text-slate-400 text-[0.78rem]">Budgets</small>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-100 dark:bg-slate-800 p-8 py-6 rounded-2xl text-center text-text-secondary dark:text-slate-400 font-semibold text-[0.9rem] border border-border-color dark:border-slate-700">📊 Category Breakdown</div>
                <div className="bg-slate-100 dark:bg-slate-800 p-8 py-6 rounded-2xl text-center text-text-secondary dark:text-slate-400 font-semibold text-[0.9rem] border border-border-color dark:border-slate-700">📉 30-Day Spending Trend</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="bg-gradient-to-br from-[#0f1e35] to-[#1E3A5F] py-20 text-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block bg-white/10 border border-white/20 px-4 py-[6px] rounded-full text-[0.82rem] font-bold tracking-[0.06em] uppercase mb-4 text-emerald-400">⭐ Reviews</div>
            <h2 className="text-[1.75rem] md:text-3xl lg:text-[2.75rem] font-extrabold text-white tracking-[-0.03em] mb-4 leading-[1.2]">What Our Users Say</h2>
            <p className="text-[1.05rem] text-white/70 max-w-[600px] mx-auto leading-[1.7]">Real stories from real people who took back control of their finances.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-[20px] p-8 flex flex-col gap-4 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1">
                <div className="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-[14px] flex items-center justify-center font-extrabold text-[1rem] text-white shadow-sm">{t.initials}</div>
                <p className="text-[0.95rem] leading-[1.7] text-white/90 italic">"{t.quote}"</p>
                <div>
                  <div className="font-bold text-white text-[0.95rem]">{t.name}</div>
                  <div className="text-[0.8rem] text-white/55 mt-1">{t.role}</div>
                </div>
                <div className="text-[0.8rem] text-amber">⭐⭐⭐⭐⭐</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="bg-surface-color dark:bg-slate-950 py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block bg-bg-color dark:bg-slate-800 text-primary-vibrant dark:text-blue-400 border border-border-color dark:border-slate-700 px-4 py-[6px] rounded-full text-[0.82rem] font-bold tracking-[0.06em] uppercase mb-4">❓ FAQ</div>
            <h2 className="text-[1.75rem] md:text-3xl lg:text-[2.75rem] font-extrabold text-text-primary dark:text-white tracking-[-0.03em] mb-4 leading-[1.2]">Frequently Asked Questions</h2>
            <p className="text-[1.05rem] text-text-secondary dark:text-slate-400 max-w-[600px] mx-auto leading-[1.7]">Everything you need to know before getting started.</p>
          </div>
          <div className="max-w-[760px] mx-auto flex flex-col gap-4">
            {faqs.map(({ id, q, a }) => {
              const isActive = openFaq === id;
              return (
                <div 
                  key={id} 
                  className={`bg-bg-color dark:bg-slate-900 border-2 rounded-[16px] cursor-pointer overflow-hidden transition-colors duration-200 ${isActive ? 'border-primary-vibrant' : 'border-border-color dark:border-slate-800 hover:border-primary-vibrant'}`} 
                  onClick={() => toggleFaq(id)}
                >
                  <div className="p-5 px-6 flex justify-between items-center text-[1rem] font-bold gap-4 text-text-primary dark:text-white">
                    {q}
                    <span className="w-7 h-7 bg-primary-vibrant text-white rounded-full flex items-center justify-center text-[1.1rem] flex-shrink-0">
                      {isActive ? '−' : '+'}
                    </span>
                  </div>
                  {isActive && (
                    <div className="px-6 pb-5 text-text-secondary dark:text-slate-400 leading-[1.7] text-[0.95rem] fade-in-up">
                      {a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="bg-bg-color dark:bg-slate-900 py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="bg-gradient-to-r from-primary-vibrant to-indigo-soft rounded-[24px] p-10 md:p-16 text-center text-white shadow-xl">
            <h2 className="text-[1.5rem] md:text-3xl lg:text-[2.25rem] font-extrabold mb-4">Ready to Take Control of Your Finances?</h2>
            <p className="opacity-85 mb-10 text-[1.05rem] max-w-[560px] mx-auto">Join 10,000+ users who have transformed their financial lives with SmartFinance. It's completely free to start.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/register" className="inline-flex items-center justify-center gap-[0.4rem] p-[14px_28px] rounded-xl font-bold text-[0.95rem] no-underline bg-white text-primary-vibrant shadow-md transition-all duration-200 hover:brightness-110 hover:-translate-y-[2px]">Create Free Account →</Link>
              <Link to="/login" className="inline-flex items-center justify-center gap-[0.4rem] p-[14px_28px] rounded-xl font-bold text-[0.95rem] no-underline bg-transparent text-white border-2 border-white/50 transition-all duration-200 hover:bg-white/10 hover:border-white">Sign In</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-[#0f1e35] text-white py-16 pb-8" id="footer">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-16 pb-12 border-b border-white/10 mb-8">
            <div className="flex flex-col">
              <div className="text-[1.5rem] font-extrabold mb-3">💎 SmartFinance</div>
              <p className="text-white/50 text-[0.9rem] leading-[1.7] mb-6 max-w-sm">Your complete personal finance platform. Track, plan, and grow your wealth.</p>
              <div className="flex gap-6 flex-wrap">
                <a href="#" className="text-white/55 no-underline text-[0.9rem] font-semibold transition-colors duration-200 hover:text-white">Twitter</a>
                <a href="#" className="text-white/55 no-underline text-[0.9rem] font-semibold transition-colors duration-200 hover:text-white">LinkedIn</a>
                <a href="#" className="text-white/55 no-underline text-[0.9rem] font-semibold transition-colors duration-200 hover:text-white">GitHub</a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-[0.82rem] font-bold text-white/40 uppercase tracking-[0.08em] mb-4">Product</h4>
                <ul className="list-none flex flex-col gap-[0.6rem] p-0 m-0">
                  <li><Link to="/dashboard" className="text-white/60 no-underline text-[0.9rem] transition-colors duration-200 hover:text-white">Dashboard</Link></li>
                  <li><Link to="/expenses" className="text-white/60 no-underline text-[0.9rem] transition-colors duration-200 hover:text-white">Expenses</Link></li>
                  <li><Link to="/budgets" className="text-white/60 no-underline text-[0.9rem] transition-colors duration-200 hover:text-white">Budgets</Link></li>
                  <li><Link to="/goals" className="text-white/60 no-underline text-[0.9rem] transition-colors duration-200 hover:text-white">Goals</Link></li>
                  <li><Link to="/investments" className="text-white/60 no-underline text-[0.9rem] transition-colors duration-200 hover:text-white">Investments</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[0.82rem] font-bold text-white/40 uppercase tracking-[0.08em] mb-4">Account</h4>
                <ul className="list-none flex flex-col gap-[0.6rem] p-0 m-0">
                  <li><Link to="/login" className="text-white/60 no-underline text-[0.9rem] transition-colors duration-200 hover:text-white">Sign In</Link></li>
                  <li><Link to="/register" className="text-white/60 no-underline text-[0.9rem] transition-colors duration-200 hover:text-white">Register</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="text-center text-white/35 text-[0.85rem]">
            <p>© {new Date().getFullYear()} SmartFinance. All rights reserved. Built with the MERN Stack.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
