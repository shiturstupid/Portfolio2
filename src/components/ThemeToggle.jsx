import React, { useState, useEffect } from 'react';
import { Sun, Moon, Waves } from 'lucide-react';
import './ThemeToggle.css';


const ThemeToggle = () => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.body.className = '';
    document.body.classList.add(`theme-${theme}`);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const cycleTheme = () => {
    const next = theme === 'light' ? 'dark' : theme === 'dark' ? 'ocean' : 'light';
    setTheme(next);
  };

  const getIcon = () => {
    if (theme === 'light') return <Sun size={20} />;
    if (theme === 'dark') return <Moon size={20} />;
    return <Waves size={20} />;
  };

  return (
    <button className="theme-toggle" onClick={cycleTheme}>
      {getIcon()}
      <span>{theme.charAt(0).toUpperCase() + theme.slice(1)} Mode</span>
    </button>
  );
};

export default ThemeToggle;
