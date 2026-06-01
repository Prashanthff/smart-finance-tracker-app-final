import React from 'react';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, icon = '⚠️' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 w-full h-full bg-black/40 backdrop-blur-[8px] flex items-center justify-center z-[2000]" onClick={onClose}>
      <div className="bg-surface-color dark:bg-slate-800 rounded-[20px] p-10 w-[90%] max-w-[450px] shadow-[0_20px_40px_rgba(0,0,0,0.2)] text-center border border-border-color dark:border-slate-700" onClick={(e) => e.stopPropagation()}>
        <div className="text-[3.5rem] mb-6 inline-block animate-pulse">{icon}</div>
        <h3 className="text-[1.75rem] font-extrabold text-text-primary dark:text-white mb-4">{title}</h3>
        <p className="text-text-secondary dark:text-slate-300 leading-relaxed mb-10 text-[1.1rem]">{message}</p>
        <div className="flex gap-4 justify-center">
          <button className="inline-flex items-center justify-center gap-2 px-8 py-3 text-base font-bold rounded-[12px] cursor-pointer bg-slate-100 dark:bg-slate-700 text-text-primary dark:text-white transition-all duration-200 hover:bg-slate-200 dark:hover:bg-slate-600 hover:-translate-y-[2px] border-none select-none outline-none" onClick={onClose}>
            Cancel
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-8 py-3 text-base font-bold rounded-[12px] cursor-pointer bg-coral text-white transition-all duration-200 hover:bg-red-600 hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(239,68,68,0.3)] border-none select-none outline-none" onClick={onConfirm}>
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
