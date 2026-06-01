import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);
  const [theme, setTheme] = React.useState(localStorage.getItem('theme') || 'light');

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const linkClass = ({ isActive }) => {
    const base = "no-underline text-lg md:text-[0.9rem] font-semibold transition-colors duration-200 relative py-1 px-[2px] md:after:content-[''] md:after:absolute md:after:bottom-[-4px] md:after:left-1/2 md:after:-translate-x-1/2 md:after:h-[2.5px] md:after:rounded md:after:transition-[width] md:after:duration-300 md:after:ease-out";
    const active = isActive 
      ? "text-primary-vibrant dark:text-primary-vibrant md:text-white font-bold md:after:w-full md:after:bg-white" 
      : "text-text-secondary dark:text-text-secondary md:text-white/65 hover:text-primary-vibrant dark:hover:text-primary-vibrant md:hover:text-white md:after:w-0 md:after:bg-white/90 md:hover:after:w-full";
    return `${base} ${active}`;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center bg-indigo-deep backdrop-blur-md border-b border-white/10 dark:bg-slate-950 dark:border-border-color shadow-[0_4px_24px_rgba(0,0,0,0.2)] transition-all duration-300">
      <div className="max-w-[1400px] w-full mx-auto px-8 flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 no-underline transition-transform duration-300 hover:scale-[1.02]">
            <div className="w-[38px] h-[38px] bg-white/15 border border-white/20 rounded-[10px] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
              <span className="text-2xl">💎</span>
            </div>
            <span className="text-[1.4rem] font-extrabold text-white tracking-[-0.03em]">SmartFinance</span>
          </Link>
        </div>

        <div className={`flex items-center gap-8 md:static md:flex-row md:w-auto md:h-auto md:bg-transparent md:translate-y-0 md:opacity-100 md:visible md:shadow-none md:p-0 md:border-b-0 md:z-auto absolute top-[72px] left-0 w-full h-auto bg-surface-color flex-col justify-start gap-6 transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] p-6 px-8 pb-8 border-b border-border-color shadow-[0_12px_30px_rgba(0,0,0,0.15)] z-[-1] ${isOpen ? 'translate-y-0 opacity-100 visible' : '-translate-y-[120%] opacity-0 invisible'}`}>
          <div className="flex items-center gap-5 flex-col md:flex-row text-center">
            <NavLink to="/" onClick={() => setIsOpen(false)} className={linkClass} end>Home</NavLink>
            {user && (
              <>
                <NavLink to="/dashboard" onClick={() => setIsOpen(false)} className={linkClass}>Dashboard</NavLink>
                <NavLink to="/expenses" onClick={() => setIsOpen(false)} className={linkClass}>Expenses</NavLink>
                <NavLink to="/budgets" onClick={() => setIsOpen(false)} className={linkClass}>Budgets</NavLink>
                <NavLink to="/goals" onClick={() => setIsOpen(false)} className={linkClass}>Goals</NavLink>
                <NavLink to="/investments" onClick={() => setIsOpen(false)} className={linkClass}>Investments</NavLink>
                <NavLink to="/reports" onClick={() => setIsOpen(false)} className={linkClass}>Reports</NavLink>
              </>
            )}
          </div>

          <div className="flex items-center gap-4 flex-col md:flex-row w-full md:w-auto pt-4 md:pt-0 border-t border-border-color md:border-t-0">
            <button 
              className="w-10 h-10 rounded-[10px] cursor-pointer flex items-center justify-center text-lg transition-all duration-200 hover:scale-[1.05] border bg-surface-color text-text-primary border-border-color md:bg-white/10 md:text-white md:border-white/20 md:hover:bg-white/20" 
              onClick={toggleTheme} 
              aria-label="Toggle theme"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            {!user ? (
              <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                <Link to="/login" className="no-underline text-text-primary dark:text-text-primary md:text-white/85 font-bold text-lg md:text-[0.9rem] transition-colors duration-200 hover:text-primary-vibrant dark:hover:text-primary-vibrant md:hover:text-white text-center py-2 md:py-0" onClick={() => setIsOpen(false)}>Sign In</Link>
                <Link to="/register" className="no-underline bg-indigo-deep md:bg-white/15 text-white border border-transparent md:border-white/30 py-3 md:py-[9px] px-5 rounded-[10px] font-bold text-lg md:text-[0.9rem] transition-all duration-200 hover:bg-indigo-soft md:hover:bg-white/25 md:hover:border-white/50 w-full md:w-auto text-center" onClick={() => setIsOpen(false)}>Sign Up</Link>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row items-center gap-5 md:gap-4 bg-surface-color dark:bg-slate-800 md:bg-white/10 p-6 md:p-[5px_5px_5px_14px] rounded-[24px] md:rounded-[100px] border border-border-color dark:border-slate-700 md:border-white/15 w-full md:w-auto">
                <span className="font-semibold text-lg md:text-[0.9rem] text-text-primary md:text-white">Hi, {user.name}</span>
                <button onClick={handleLogout} className="w-full md:w-auto bg-white/10 text-red-400 dark:text-red-400 border border-red-500/30 py-2 px-4 rounded-[100px] font-bold text-[0.85rem] cursor-pointer transition-all duration-200 hover:bg-red-600 hover:text-white hover:border-transparent">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        <button 
          className="md:hidden flex items-center justify-center bg-white/10 border border-white/15 w-[42px] h-[42px] rounded-[10px] cursor-pointer relative z-[1010]" 
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <div className="flex flex-col justify-between w-5 h-[14px]">
            <span className={`h-[2px] w-full bg-white rounded transition-transform duration-300 origin-left ${isOpen ? 'rotate-45 translate-y-[1px]' : ''}`}></span>
            <span className={`h-[2px] w-full bg-white rounded transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`h-[2px] w-full bg-white rounded transition-transform duration-300 origin-left ${isOpen ? '-rotate-45 -translate-y-[1px]' : ''}`}></span>
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
