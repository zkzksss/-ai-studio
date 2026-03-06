import React, { useState, createContext, useMemo } from 'react';
import { MainHall } from './screens/MainHall';
import { Offering } from './screens/Offering';
import { Temple } from './screens/Temple';
import { Sutras } from './screens/Sutras';
import { Rebirth } from './screens/Rebirth';
import { Login } from './screens/Login';
import { MarkdownStudio } from './screens/MarkdownStudio';
import { AppTab, GameContextType, Language } from './types';
import { translations } from './translations';

export const GameContext = createContext<GameContextType>({
  merit: 0,
  lifetimeMerit: 0,
  karma: 0,
  multiplier: 1,
  level: 1,
  addMerit: () => {},
  spendMerit: () => false,
  setTab: () => {},
  activeTab: AppTab.MainHall,
  language: 'zh',
  setLanguage: () => {},
});

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMarkdownStudioOpen, setIsMarkdownStudioOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.MainHall);
  const [language, setLanguage] = useState<Language>('zh');
  const [merit, setMerit] = useState<number>(10432);
  const [lifetimeMerit, setLifetimeMerit] = useState<number>(8400000);
  const [karma] = useState<number>(12);
  const [multiplier] = useState<number>(1);
  const [level] = useState<number>(3);

  const t = translations[language];

  const addMerit = (amount: number) => {
    setMerit(prev => prev + amount);
    setLifetimeMerit(prev => prev + amount);
  };

  const spendMerit = (amount: number): boolean => {
    if (merit >= amount) {
      setMerit(prev => prev - amount);
      return true;
    }
    return false;
  };

  const renderScreen = () => {
    switch (activeTab) {
      case AppTab.MainHall: return <MainHall />;
      case AppTab.Offering: return <Offering />;
      case AppTab.Temple: return <Temple />;
      case AppTab.Sutras: return <Sutras />;
      case AppTab.Rebirth: return <Rebirth />;
      default: return <MainHall />;
    }
  };

  const contextValue = useMemo(() => ({
    merit,
    lifetimeMerit,
    karma,
    multiplier,
    level,
    addMerit,
    spendMerit,
    setTab: setActiveTab,
    activeTab,
    language,
    setLanguage
  }), [merit, lifetimeMerit, karma, multiplier, level, activeTab, language]);

  if (!isLoggedIn) {
    if (isMarkdownStudioOpen) {
      return (
        <GameContext.Provider value={contextValue}>
          <MarkdownStudio onBack={() => setIsMarkdownStudioOpen(false)} />
        </GameContext.Provider>
      );
    }

    return (
      <GameContext.Provider value={contextValue}>
        <Login
          onLogin={() => setIsLoggedIn(true)}
          onOpenMarkdownStudio={() => setIsMarkdownStudioOpen(true)}
        />
      </GameContext.Provider>
    );
  }

  return (
    <GameContext.Provider value={contextValue}>
      <div className="relative flex h-screen w-full flex-col bg-background-dark overflow-hidden font-sans">
        
        {/* Main Content Area */}
        <main className="flex-1 relative flex flex-col overflow-hidden">
          {renderScreen()}
        </main>

        {/* Bottom Navigation */}
        <nav className="relative z-50 w-full bg-[#1c1916]/95 backdrop-blur-md border-t border-[#3c352f] pb-safe">
          <div className="flex justify-around items-end w-full pb-2 pt-2 px-2">
            
            {/* Nav Item: Main Hall */}
            <button 
              onClick={() => setActiveTab(AppTab.MainHall)}
              className={`flex flex-1 flex-col items-center justify-end gap-1.5 transition-colors group ${activeTab === AppTab.MainHall ? 'text-sutra-yellow' : 'text-[#8D7F75] hover:text-[#b0a093]'}`}
            >
              <div className={`relative flex h-10 w-16 items-center justify-center rounded-2xl ${activeTab === AppTab.MainHall ? 'bg-[#3E3228] shadow-inner border border-sutra-yellow/10' : ''}`}>
                <span className="material-symbols-outlined text-[26px]">temple_buddhist</span>
                {activeTab === AppTab.MainHall && (
                   <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-sutra-yellow shadow-[0_0_8px_2px_rgba(242,230,177,0.5)]"></div>
                )}
              </div>
              <p className="text-[10px] font-bold tracking-widest uppercase">{t.nav_main_hall}</p>
            </button>

            {/* Nav Item: Offering */}
            <button 
              onClick={() => setActiveTab(AppTab.Offering)}
              className={`flex flex-1 flex-col items-center justify-end gap-1.5 transition-colors ${activeTab === AppTab.Offering ? 'text-sutra-yellow' : 'text-[#8D7F75] hover:text-[#b0a093]'}`}
            >
              <div className="flex h-10 w-10 items-center justify-center">
                <span className="material-symbols-outlined text-[26px]">local_florist</span>
              </div>
              <p className="text-[10px] font-medium tracking-widest uppercase opacity-70">{t.nav_offering}</p>
            </button>

            {/* Nav Item: Temple */}
             <button 
              onClick={() => setActiveTab(AppTab.Temple)}
              className={`flex flex-1 flex-col items-center justify-end gap-1.5 transition-colors ${activeTab === AppTab.Temple ? 'text-sutra-yellow' : 'text-[#8D7F75] hover:text-[#b0a093]'}`}
            >
              <div className="flex h-10 w-10 items-center justify-center">
                <span className="material-symbols-outlined text-[26px]">construction</span>
              </div>
              <p className="text-[10px] font-medium tracking-widest uppercase opacity-70">{t.nav_build}</p>
            </button>

             {/* Nav Item: Sutras */}
             <button 
              onClick={() => setActiveTab(AppTab.Sutras)}
              className={`flex flex-1 flex-col items-center justify-end gap-1.5 transition-colors ${activeTab === AppTab.Sutras ? 'text-sutra-yellow' : 'text-[#8D7F75] hover:text-[#b0a093]'}`}
            >
              <div className="flex h-10 w-10 items-center justify-center">
                <span className="material-symbols-outlined text-[26px]">menu_book</span>
              </div>
              <p className="text-[10px] font-medium tracking-widest uppercase opacity-70">{t.nav_sutras}</p>
            </button>

            {/* Nav Item: Rebirth */}
            <button 
              onClick={() => setActiveTab(AppTab.Rebirth)}
              className={`flex flex-1 flex-col items-center justify-end gap-1.5 transition-colors ${activeTab === AppTab.Rebirth ? 'text-sutra-yellow' : 'text-[#8D7F75] hover:text-[#b0a093]'}`}
            >
              <div className="flex h-10 w-10 items-center justify-center">
                <span className="material-symbols-outlined text-[26px]">cached</span>
              </div>
              <p className="text-[10px] font-medium tracking-widest uppercase opacity-70">{t.nav_rebirth}</p>
            </button>
          </div>
          {/* iOS Home Bar spacing */}
          <div className="h-4 w-full"></div>
        </nav>
      </div>
    </GameContext.Provider>
  );
};

export default App;
