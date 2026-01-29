import React, { useContext } from 'react';
import { GameContext } from '../App';
import { translations } from '../translations';

export const Temple: React.FC = () => {
  const { merit, spendMerit, language } = useContext(GameContext);
  const t = translations[language];

  const handleBuild = () => {
    if (spendMerit(10)) {
        // Build logic
    }
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-24 bg-background-dark text-[#e8e6e3] font-display">
       {/* Mist overlay effect */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-700 via-transparent to-transparent z-0"></div>
        
        {/* Header */}
        <header className="relative z-10 flex items-center bg-[#1c1916]/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-[#3a322b]">
            <h2 className="text-[#e8e6e3] text-xl font-bold leading-tight tracking-wide flex-1 text-center">{t.temple_construction}</h2>
            <div className="flex w-12 items-center justify-end">
                <button className="text-[#e8e6e3] hover:bg-white/10 rounded-full p-2 flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>info</span>
                </button>
            </div>
        </header>

      <div className="flex flex-col w-full max-w-md mx-auto relative z-10">
        {/* Timeline Container */}
        <div className="grid grid-cols-[48px_1fr] gap-x-0 px-4 pt-6">
          
          {/* Stage 1: Grass Hut */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-[2px] bg-primary/40 h-4 rounded-full"></div>
            <div className="bg-primary/20 p-1.5 rounded-full border border-accent/30 text-accent">
              <span className="material-symbols-outlined text-sm" style={{ fontSize: '18px' }}>check</span>
            </div>
            <div className="w-[2px] bg-primary/40 h-full grow rounded-full"></div>
          </div>
          <div className="flex flex-col pb-8 pt-1 pl-3 opacity-60">
            <h3 className="text-[#e8e6e3] text-lg font-medium leading-tight">{t.grass_hut}</h3>
            <p className="text-accent text-sm italic font-normal tracking-wide">{t.solemnly_completed}</p>
          </div>

          {/* Stage 2: Mud Cottage */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-[2px] bg-primary/40 h-0"></div>
            <div className="bg-primary/20 p-1.5 rounded-full border border-accent/30 text-accent">
              <span className="material-symbols-outlined text-sm" style={{ fontSize: '18px' }}>check</span>
            </div>
            <div className="w-[2px] bg-primary/40 h-full grow rounded-full"></div>
          </div>
          <div className="flex flex-col pb-8 pt-1 pl-3 opacity-60">
            <h3 className="text-[#e8e6e3] text-lg font-medium leading-tight">{t.mud_cottage}</h3>
            <p className="text-accent text-sm italic font-normal tracking-wide">{t.solemnly_completed}</p>
          </div>

          {/* Stage 3: Timber Shrine */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-[2px] bg-primary/40 h-0"></div>
            <div className="bg-primary/20 p-1.5 rounded-full border border-accent/30 text-accent">
              <span className="material-symbols-outlined text-sm" style={{ fontSize: '18px' }}>check</span>
            </div>
            <div className="w-[2px] bg-primary/40 h-full grow rounded-full"></div>
          </div>
          <div className="flex flex-col pb-10 pt-1 pl-3 opacity-60">
            <h3 className="text-[#e8e6e3] text-lg font-medium leading-tight">{t.timber_shrine}</h3>
            <p className="text-accent text-sm italic font-normal tracking-wide">{t.solemnly_completed}</p>
          </div>

          {/* Stage 4: Stone Foundation (ACTIVE) */}
          <div className="flex flex-col items-center gap-0">
            <div className="w-[2px] bg-gradient-to-b from-primary/40 to-accent h-4"></div>
            <div className="bg-accent text-primary-dark shadow-[0_0_15px_rgba(220,177,97,0.4)] p-2 rounded-full z-10 border-2 border-[#2e2218]">
              <span className="material-symbols-outlined block font-bold text-[#2e2218]" style={{ fontSize: '24px' }}>construction</span>
            </div>
            <div className="w-[2px] bg-gradient-to-b from-accent to-primary/40 h-full grow"></div>
          </div>
          <div className="flex flex-col pb-12 pt-0 pl-3 pr-1">
            <div className="bg-[#2b2622] border border-[#3f3833] rounded-2xl p-4 shadow-xl overflow-hidden relative group">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-white text-2xl font-bold leading-tight">{t.stone_foundation}</h3>
                  <p className="text-[#9ca3af] text-sm font-sans mt-1">{t.stage_4} • {t.current_endeavor}</p>
                </div>
                <span className="bg-primary/40 text-accent text-xs px-2 py-1 rounded border border-accent/20 uppercase tracking-widest font-bold">{t.active}</span>
              </div>
              
              <div className="w-full aspect-video bg-[#1a1614] rounded-xl mb-4 relative overflow-hidden border border-[#3a322b]">
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(#3a322b 2px, transparent 2px)", backgroundSize: "20px 20px" }}></div>
                <div className="absolute bottom-0 w-full h-2/3 bg-gradient-to-t from-[#151210] to-transparent"></div>
                 <img alt="Stone Foundation Construction" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0JJUZLdCeu5AdtesHre93g9B_OpzofpyBX9mciqXaBhvfgBi_RfzLMzWU5nPEkNT6puuLvOy48h7NQOksrup4FbfGZFX52Q27WpCMYpzF3lv_hyZ0E-Niue_SYSjgWXqLNGPZXerY0_MZxcTyWGBOE-D06qgAY7E8s9Fkp0sIXFP-pM7sbNXs_c0RT9ea4Qln-WyBrZkk7glCnM39KDm6no9VM3sb11zBtCzr9na3untGjRViK9UrUGLjq-6Y_i7867yEf3aU9vBg"/>
              </div>

              {/* Progress 1 */}
              <div className="flex flex-col gap-1.5 mb-4">
                <div className="flex justify-between text-xs font-sans font-medium">
                  <span className="text-[#e8e6e3]">{t.gathering_resources}</span>
                  <span className="text-accent">450 <span className="text-gray-500">/ 1000 {t.merit}</span></span>
                </div>
                <div className="h-3 w-full bg-[#1c1916] rounded-full overflow-hidden border border-[#3a322b]">
                  <div className="h-full bg-accent/80 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>

               {/* Button */}
              <button 
                onClick={handleBuild}
                className="w-full h-14 rounded-xl flex items-center justify-center gap-2 text-[#e8e6e3] font-bold text-lg shadow-lg active:scale-95 transition-transform border-b-4 border-[#2e2218] hover:brightness-110 bg-[#493627]"
                style={{backgroundImage: "repeating-linear-gradient(45deg,rgba(0,0,0,0.05) 0px,rgba(0,0,0,0.05) 2px,transparent 2px,transparent 4px)"}}
              >
                <span className="material-symbols-outlined">gavel</span>
                <span>{t.build_btn}</span>
              </button>
            </div>
          </div>

          {/* Locked Stages */}
          {[
              { nameKey: "side_hall", icon: "lock" },
              { nameKey: "bell_tower", icon: "lock" },
              { nameKey: "drum_tower", icon: "lock" },
              { nameKey: "dharma_hall", icon: "lock" },
          ].map((stage, i) => (
            <React.Fragment key={i}>
                <div className="flex flex-col items-center gap-1">
                    <div className="w-[2px] bg-primary/40 h-0"></div>
                    <div className="bg-[#1c1916] p-1.5 rounded-full border border-gray-700 text-gray-600">
                    <span className="material-symbols-outlined text-sm" style={{ fontSize: '18px' }}>{stage.icon}</span>
                    </div>
                    <div className="w-[2px] bg-primary/40 h-full grow rounded-full"></div>
                </div>
                <div className="flex flex-col pb-8 pt-1 pl-3 opacity-40">
                    <h3 className="text-[#e8e6e3] text-lg font-medium leading-tight">{t[stage.nameKey as keyof typeof t]}</h3>
                    <p className="text-gray-500 text-sm font-normal">{t.awaiting_destiny}</p>
                </div>
            </React.Fragment>
          ))}

          {/* Final Stage */}
            <div className="flex flex-col items-center gap-1">
                <div className="w-[2px] bg-primary/40 h-4 rounded-full"></div>
                <div className="bg-[#1c1916] p-1.5 rounded-full border border-gray-700 text-gray-600 shadow-lg">
                    <span className="material-symbols-outlined text-sm" style={{ fontSize: '18px' }}>temple_buddhist</span>
                </div>
            </div>
            <div className="flex flex-col pb-8 pt-1 pl-3 opacity-40">
                <h3 className="text-[#e8e6e3] text-lg font-bold leading-tight uppercase tracking-wider">{t.great_hall}</h3>
                <p className="text-gray-500 text-sm font-normal">{t.ultimate_goal}</p>
            </div>
        </div>
      </div>
    </div>
  );
};