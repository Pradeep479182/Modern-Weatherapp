import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  darkMode: boolean;
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ darkMode, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 ${
        darkMode ? 'bg-gray-800 text-yellow-400' : 'bg-white/20 text-white'
      }`}
      aria-label="Toggle theme"
    >
      {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
    </button>
  );
};