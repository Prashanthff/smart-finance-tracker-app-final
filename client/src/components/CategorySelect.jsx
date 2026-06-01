import React, { useState, useRef, useEffect } from 'react';

const CategorySelect = ({ value, onChange, options, required = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find(opt => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (optionValue) => {
    onChange({ target: { value: optionValue } });
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div 
        className="flex items-center justify-between w-full px-4 h-[46px] border border-border-color rounded-[12px] bg-surface-color text-text-primary text-[0.95rem] cursor-pointer transition-all duration-200 select-none outline-none focus:border-primary-vibrant focus:ring-4 focus:ring-blue-400/10" 
        onClick={() => setIsOpen(!isOpen)}
        tabIndex="0"
        onKeyDown={(e) => { if (e.key === 'Enter') setIsOpen(!isOpen); }}
      >
        <span>{selectedOption.label}</span>
        <span className={`text-[0.8rem] text-text-muted transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </div>
      
      <div className={`absolute top-[calc(100%+8px)] left-0 right-0 bg-surface-color border border-border-color rounded-[12px] shadow-custom-hover z-[1000] max-h-[300px] overflow-y-auto p-2 transition-all duration-200 ${isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
        {options.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <div 
              key={opt.value}
              className={`p-[10px_14px] rounded-[8px] cursor-pointer transition-colors duration-200 flex items-center gap-[10px] text-[0.95rem] ${isSelected ? 'bg-mint-teal text-teal font-semibold' : 'text-text-primary hover:bg-bg-color'}`}
              onClick={() => handleSelect(opt.value)}
            >
              {opt.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySelect;
