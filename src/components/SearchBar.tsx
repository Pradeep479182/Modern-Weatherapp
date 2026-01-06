import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  darkMode: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  value, 
  onChange, 
  onSearch,
  darkMode 
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="mb-8">
      <div className="relative max-w-md mx-auto">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search city..."
          className={`w-full px-6 py-4 rounded-full transition-all duration-300 ${
            darkMode 
              ? 'bg-gray-800 text-white placeholder-gray-400' 
              : 'bg-white/20 text-white placeholder-white/70 backdrop-blur-md'
          } focus:outline-none focus:ring-2 focus:ring-white/50`}
        />
        <button
          onClick={onSearch}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-all"
        >
          <Search className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
};