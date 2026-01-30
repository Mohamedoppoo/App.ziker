
import React from 'react';
import { Settings, BarChart2, Bell } from 'lucide-react';

interface TopNavProps {
  onSettingsClick: () => void;
  onStatsClick: () => void;
}

const TopNav: React.FC<TopNavProps> = ({ onSettingsClick, onStatsClick }) => {
  return (
    <div className="w-full flex justify-between items-center px-6 pt-8 pb-4">
      <button 
        onClick={onStatsClick}
        className="p-3 bg-white/50 backdrop-blur-md rounded-2xl shadow-sm active:scale-95 transition-transform"
      >
        <BarChart2 size={22} className="text-[#4A7C59]" />
      </button>
      
      <div className="text-center">
        <h1 className="text-xl font-semibold text-[#4A7C59] tracking-tight">Nur</h1>
        <p className="text-[10px] text-[#95A5A6] uppercase tracking-widest">Mindful Dhikr</p>
      </div>

      <button 
        onClick={onSettingsClick}
        className="p-3 bg-white/50 backdrop-blur-md rounded-2xl shadow-sm active:scale-95 transition-transform"
      >
        <Settings size={22} className="text-[#4A7C59]" />
      </button>
    </div>
  );
};

export default TopNav;
