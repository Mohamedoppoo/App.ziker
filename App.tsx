
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw, ChevronLeft, Download, Info, CheckCircle2 } from 'lucide-react';
import TopNav from './components/TopNav';
import CircularCounter from './components/CircularCounter';
import { Dhikr, AppScreen, UserStats } from './types';
import { DEFAULT_DHIKR, THEME } from './constants';
import { getAiDhikrSuggestion, getDailyReflection } from './services/geminiService';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.HOME);
  const [currentDhikr, setCurrentDhikr] = useState<Dhikr>(DEFAULT_DHIKR[0]);
  const [dailyReflection, setDailyReflection] = useState<string>("");
  const [stats, setStats] = useState<UserStats>({
    todayTotal: 0,
    hourlyGoalProgress: 0,
    currentHour: new Date().getHours(),
    completedHours: []
  });
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);

  // Initialize Daily Reflection
  useEffect(() => {
    getDailyReflection().then(setDailyReflection);
  }, []);

  // Handle tap for dhikr
  const handleTap = useCallback(() => {
    setStats(prev => {
      const nextProgress = prev.hourlyGoalProgress + 1;
      const isGoalReached = nextProgress === 10;
      
      if (isGoalReached) {
        setShowGoalModal(true);
        setTimeout(() => setShowGoalModal(false), 2500);
      }

      return {
        ...prev,
        todayTotal: prev.todayTotal + 1,
        hourlyGoalProgress: isGoalReached ? 0 : nextProgress,
        completedHours: isGoalReached 
          ? [...new Set([...prev.completedHours, prev.currentHour])]
          : prev.completedHours
      };
    });

    if (navigator.vibrate) {
      navigator.vibrate(20);
    }
  }, []);

  const handleAiRefresh = async () => {
    setIsAiLoading(true);
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const suggestion = await getAiDhikrSuggestion(timeStr);
    setCurrentDhikr(suggestion);
    setIsAiLoading(false);
  };

  const cycleDhikr = () => {
    const currentIndex = DEFAULT_DHIKR.findIndex(d => d.arabic === currentDhikr.arabic);
    const nextIndex = (currentIndex + 1) % DEFAULT_DHIKR.length;
    setCurrentDhikr(DEFAULT_DHIKR[nextIndex]);
  };

  return (
    <div className={`min-h-screen w-full bg-gradient-to-b ${THEME.bg} relative overflow-hidden flex flex-col`}>
      <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[40%] bg-[#E3F2FD] blur-[120px] rounded-full opacity-40 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[80%] h-[40%] bg-[#E8F5E9] blur-[120px] rounded-full opacity-40 pointer-events-none" />

      <TopNav 
        onSettingsClick={() => setCurrentScreen(AppScreen.SETTINGS)}
        onStatsClick={() => setCurrentScreen(AppScreen.STATS)}
      />

      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 overflow-y-auto pb-12">
        <AnimatePresence mode="wait">
          {currentScreen === AppScreen.HOME && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full flex flex-col items-center gap-8 py-4"
            >
              {/* Daily Reflection AI Card */}
              {dailyReflection && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full p-4 bg-white/40 backdrop-blur-sm rounded-3xl border border-white/60 shadow-sm flex items-start gap-3"
                >
                  <Sparkles size={16} className="text-[#4A7C59] mt-1 flex-shrink-0" />
                  <p className="text-xs text-[#4A7C59] italic leading-relaxed font-medium">
                    {dailyReflection}
                  </p>
                </motion.div>
              )}

              {/* Dhikr Context Area */}
              <div className="text-center min-h-[140px] flex flex-col justify-center gap-3">
                <motion.span 
                  key={currentDhikr.arabic}
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="text-4xl arabic-text text-[#2D3436] leading-loose"
                >
                  {currentDhikr.arabic}
                </motion.span>
                <div className="flex flex-col gap-1">
                  <span className="text-lg font-medium text-[#4A7C59]">{currentDhikr.transliteration}</span>
                  <span className="text-sm text-[#95A5A6] font-light max-w-[280px] mx-auto italic">"{currentDhikr.translation}"</span>
                </div>
              </div>

              {/* Interaction Area */}
              <div className="relative">
                <CircularCounter progress={stats.hourlyGoalProgress} />
                <button
                  onClick={handleTap}
                  className="absolute inset-0 w-full h-full rounded-full active:scale-[0.98] transition-all focus:outline-none z-20"
                />
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-max">
                  <div className="px-4 py-2 bg-white/70 backdrop-blur-md rounded-full shadow-sm border border-white/40 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#4A7C59] animate-pulse-soft" />
                    <span className="text-[10px] text-[#4A7C59] uppercase tracking-widest font-bold">Hourly Session</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-12 flex gap-4">
                <button 
                  onClick={handleAiRefresh}
                  disabled={isAiLoading}
                  className="flex items-center gap-2 px-6 py-3 bg-white/70 hover:bg-white/90 backdrop-blur-md rounded-2xl shadow-sm border border-white/20 transition-all active:scale-95 disabled:opacity-50"
                >
                  {isAiLoading ? (
                     <RefreshCw className="animate-spin text-[#4A7C59]" size={18} />
                  ) : (
                    <Sparkles className="text-[#4A7C59]" size={18} />
                  )}
                  <span className="text-sm font-medium text-[#4A7C59]">Smart Suggest</span>
                </button>
                <button 
                  onClick={cycleDhikr}
                  className="flex items-center justify-center p-3 bg-white/70 hover:bg-white/90 backdrop-blur-md rounded-2xl shadow-sm border border-white/20 transition-all active:scale-95"
                >
                   <RefreshCw className="text-[#95A5A6]" size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {currentScreen === AppScreen.STATS && (
            <motion.div 
              key="stats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full h-full p-2"
            >
              <button onClick={() => setCurrentScreen(AppScreen.HOME)} className="flex items-center gap-2 text-[#4A7C59] mb-8 font-medium">
                <ChevronLeft size={20} /> Back
              </button>
              <h2 className="text-2xl font-semibold text-[#2D3436] mb-8">Spiritual Journey</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-6 bg-white/80 rounded-3xl shadow-sm">
                  <p className="text-[#95A5A6] text-xs uppercase tracking-wider mb-1">Today's Total</p>
                  <p className="text-3xl font-light text-[#2D3436]">{stats.todayTotal}</p>
                </div>
                <div className="p-6 bg-white/80 rounded-3xl shadow-sm">
                  <p className="text-[#95A5A6] text-xs uppercase tracking-wider mb-1">Hours Active</p>
                  <p className="text-3xl font-light text-[#2D3436]">{stats.completedHours.length}</p>
                </div>
              </div>

              <div className="p-6 bg-white/80 rounded-3xl shadow-sm mb-4">
                <h3 className="text-sm font-medium text-[#2D3436] mb-4">Hourly Goals Today</h3>
                <div className="grid grid-cols-6 gap-3">
                  {Array.from({ length: 12 }, (_, i) => i + 7).map(hour => {
                    const isDone = stats.completedHours.includes(hour);
                    return (
                      <div key={hour} className="flex flex-col items-center gap-1">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] ${isDone ? 'bg-[#4A7C59] text-white shadow-md' : 'bg-gray-100 text-gray-400'}`}>
                          {hour > 12 ? hour - 12 : hour}
                        </div>
                        <span className="text-[8px] text-[#95A5A6] uppercase">{hour >= 12 ? 'PM' : 'AM'}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {currentScreen === AppScreen.SETTINGS && (
            <motion.div 
              key="settings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full h-full p-2"
            >
              <button onClick={() => setCurrentScreen(AppScreen.HOME)} className="flex items-center gap-2 text-[#4A7C59] mb-8 font-medium">
                <ChevronLeft size={20} /> Back
              </button>
              <h2 className="text-2xl font-semibold text-[#2D3436] mb-8">Settings</h2>
              
              <div className="space-y-4">
                <button 
                  onClick={() => setShowInstallModal(true)}
                  className="w-full p-6 bg-gradient-to-r from-[#4A7C59] to-[#6A9C79] text-white rounded-3xl flex justify-between items-center shadow-lg active:scale-95 transition-transform"
                >
                  <div className="text-left">
                    <p className="font-semibold">Get the Mobile App</p>
                    <p className="text-xs opacity-80">Install Nur on your home screen</p>
                  </div>
                  <Download size={22} />
                </button>

                <div className="p-6 bg-white rounded-3xl flex justify-between items-center shadow-sm">
                  <div>
                    <p className="font-medium text-[#2D3436]">Hourly Reminders</p>
                    <p className="text-xs text-[#95A5A6]">Notifications for the 10x goal</p>
                  </div>
                  <div className="w-12 h-6 bg-[#4A7C59] rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 shadow-sm" />
                  </div>
                </div>

                <div className="p-6 bg-white rounded-3xl flex justify-between items-center shadow-sm">
                  <div>
                    <p className="font-medium text-[#2D3436]">Smart Context AI</p>
                    <p className="text-xs text-[#95A5A6]">Adaptive dhikr selection</p>
                  </div>
                  <div className="w-12 h-6 bg-[#4A7C59] rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 shadow-sm" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Install App Modal */}
      <AnimatePresence>
        {showInstallModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-md p-4"
            onClick={() => setShowInstallModal(false)}
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="w-full max-w-md bg-[#FDFBF7] p-8 rounded-t-[40px] sm:rounded-[40px] shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 sm:hidden" />
              <h3 className="text-2xl font-bold text-[#2D3436] mb-2">Install Nur</h3>
              <p className="text-sm text-[#95A5A6] mb-8">Access Nur directly from your home screen like a native app.</p>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-blue-50 rounded-xl">
                    <Info size={20} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">For iOS (Safari)</p>
                    <p className="text-xs text-gray-500 mt-1">Tap the <span className="font-bold">Share</span> icon below, then scroll and tap <span className="font-bold">"Add to Home Screen"</span>.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-emerald-50 rounded-xl">
                    <CheckCircle2 size={20} className="text-[#4A7C59]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">For Android (Chrome)</p>
                    <p className="text-xs text-gray-500 mt-1">Tap the <span className="font-bold">three dots</span> menu, then select <span className="font-bold">"Install App"</span>.</p>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setShowInstallModal(false)}
                className="w-full mt-10 py-4 bg-[#2D3436] text-white font-semibold rounded-2xl active:scale-[0.98] transition-all"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showGoalModal && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/10 backdrop-blur-[2px]"
          >
            <div className="bg-white p-10 rounded-[40px] shadow-2xl text-center flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-[#4A7C59] rounded-full flex items-center justify-center mb-2 shadow-lg shadow-emerald-200">
                <Sparkles className="text-white" size={40} />
              </div>
              <h3 className="text-2xl font-semibold text-[#2D3436]">MashaAllah!</h3>
              <p className="text-[#95A5A6] text-sm leading-relaxed max-w-[200px]">
                Hourly goal completed. May Allah grant you peace.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {currentScreen === AppScreen.HOME && (
        <div className="pb-8 text-center pointer-events-none opacity-40">
           <p className="text-[10px] uppercase tracking-[0.3em] text-[#95A5A6]">Tap anywhere to count</p>
        </div>
      )}
    </div>
  );
};

export default App;
