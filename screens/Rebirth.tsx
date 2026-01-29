import React, { useContext } from 'react';
import { GameContext } from '../App';
import { translations } from '../translations';

export const Rebirth: React.FC = () => {
    const { merit, karma, language } = useContext(GameContext);
    const t = translations[language];

  return (
    <div className="relative flex-1 overflow-hidden bg-background-dark text-white font-display flex flex-col">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1c1916] via-[#2a221d] to-[#1c1916] z-0 pointer-events-none"></div>
        <div className="absolute inset-0 z-0 pointer-events-none opacity-30" style={{ backgroundImage: "radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 3px)", backgroundSize: "550px 550px" }}></div>
        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none opacity-40">
            <div className="w-[500px] h-[500px] bg-gold rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
        </div>

        {/* Header */}
        <div className="relative z-10 flex items-center p-4 pt-4 pb-2 justify-between bg-gradient-to-b from-black/80 to-transparent">
            <h2 className="text-white text-xl font-bold leading-tight tracking-wide text-center flex-1 drop-shadow-md">{t.rebirth_nirvana}</h2>
            <button className="flex w-12 items-center justify-center rounded-full hover:bg-white/10 h-12 transition-colors">
                <span className="material-symbols-outlined text-[#b7aca4] text-[24px]">help</span>
            </button>
        </div>

        {/* Stats */}
        <div className="relative z-10 px-4 mt-2">
            <div className="flex flex-wrap gap-3">
                <div className="flex flex-1 flex-col gap-1 rounded-xl p-4 bg-primary/40 backdrop-blur-md border border-primary/50 shadow-lg">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-gold-light text-lg">cyclone</span>
                        <p className="text-white/70 text-sm font-medium leading-normal">{t.karma_cycle}</p>
                    </div>
                    <p className="text-white tracking-wide text-2xl font-bold leading-tight drop-shadow-sm">{karma}</p>
                </div>
                <div className="flex flex-1 flex-col gap-1 rounded-xl p-4 bg-primary/40 backdrop-blur-md border border-primary/50 shadow-lg">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-gold-light text-lg">workspace_premium</span>
                        <p className="text-white/70 text-sm font-medium leading-normal">{t.lifetime_merit}</p>
                    </div>
                    <p className="text-gold-light tracking-wide text-2xl font-bold leading-tight drop-shadow-sm">{(merit / 1000).toFixed(1)}k</p>
                </div>
            </div>
        </div>

        {/* Tree Area */}
        <div className="relative z-0 flex-grow w-full flex items-center justify-center p-8 overflow-hidden">
            <div className="relative w-[360px] h-[360px] flex-shrink-0 animate-float">
                {/* Central Image */}
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 bg-center bg-no-repeat bg-contain opacity-80 rounded-full shadow-[0_0_60px_rgba(212,175,55,0.2)]" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCEupsF9ELCMAcioBhLTwqnTYKcKh9sojz1HdR5zbC7SSV_v1HCnSLv-uUktHd9Yazfu16OVf3Jb1mckGaze-c_86tSl-hh2zjttJdjIxHpODkmvQKXUGooKr30ToisBv09LkzcltL3cflqJFAC9a2bgQhGfVU3bDqzIk-uVDpIl3M3q8ev4VKljUMxjX_JLPQmN-qok-9PyvMEBZDbf96NKw0P4gHS4cI-4ah8jC2OQPWaOf_c7LlM1w3JW1Wrzy3Z826_681ugCxD")' }}></div>
                 </div>

                 {/* Lines SVG */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                    {/* Top */}
                    <path d="M180 180 L180 60" stroke="#F9E076" strokeDasharray="4 2" strokeOpacity="0.6" strokeWidth="2"></path>
                    {/* Top Right */}
                    <path d="M180 180 L280 100" stroke="#F9E076" strokeDasharray="4 2" strokeOpacity="0.4" strokeWidth="1"></path>
                    {/* Bottom Right */}
                    <path d="M180 180 L284 240" stroke="#F9E076" strokeDasharray="4 2" strokeOpacity="0.6" strokeWidth="2"></path>
                    {/* Bottom Left */}
                    <path d="M180 180 L76 240" stroke="#6d5440" strokeOpacity="0.6" strokeWidth="2"></path>
                    {/* Top Left */}
                    <path d="M180 180 L80 100" stroke="#F9E076" strokeOpacity="0.4" strokeWidth="1"></path>
                 </svg>

                 {/* Center Node */}
                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-dark border-2 border-white/20 shadow-[0_0_20px_rgba(212,175,55,0.6)] flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-3xl">spa</span>
                    </div>
                </div>

                {/* Top Node (Mind's Eye) */}
                <div className="absolute top-[60px] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 group">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-light to-gold border border-gold-dark shadow-[0_0_15px_rgba(212,175,55,0.4)] flex items-center justify-center transition-transform hover:scale-110">
                        <span className="material-symbols-outlined text-primary text-xl">visibility</span>
                    </div>
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gold-light whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 px-2 rounded">{t.minds_eye}</span>
                </div>

                {/* Top Left Node (Discipline) - NEW */}
                <div className="absolute top-[100px] left-[80px] transform -translate-x-1/2 -translate-y-1/2 z-10 group">
                    <div className="w-10 h-10 rounded-full bg-[#2a221d] border border-gold/40 flex items-center justify-center cursor-pointer hover:bg-primary transition-colors">
                        <span className="material-symbols-outlined text-gold/60 text-lg">shield</span>
                    </div>
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white/80 whitespace-nowrap opacity-0 group-hover:opacity-100 bg-black/50 px-2 rounded-full backdrop-blur-sm transition-opacity">{t.iron_discipline}</span>
                </div>

                 {/* Top Right Node (Wisdom/Scroll) - NEW */}
                 <div className="absolute top-[100px] left-[280px] transform -translate-x-1/2 -translate-y-1/2 z-10 group">
                    <div className="w-10 h-10 rounded-full bg-[#2a221d] border border-gold/40 flex items-center justify-center cursor-pointer hover:bg-primary transition-colors">
                        <span className="material-symbols-outlined text-gold/60 text-lg">auto_stories</span>
                    </div>
                </div>

                {/* Bottom Left Node (Compassion) - NEW (Fixing the circled empty area) */}
                <div className="absolute top-[240px] left-[76px] transform -translate-x-1/2 -translate-y-1/2 z-10 group">
                     <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-gold-light blur-sm animate-pulse"></div>
                        <div className="relative w-12 h-12 rounded-full bg-[#2a221d] border-2 border-gold-light flex items-center justify-center cursor-pointer hover:bg-primary transition-colors">
                            <span className="material-symbols-outlined text-gold-light text-xl">volunteer_activism</span>
                        </div>
                    </div>
                     <span className="absolute bottom-[-24px] left-1/2 -translate-x-1/2 text-xs text-white/80 whitespace-nowrap opacity-100 font-bold bg-black/50 px-2 rounded-full backdrop-blur-sm mt-1">{t.tap_to_unlock}</span>
                </div>

                {/* Right Bottom Node (Greed/Wealth) */}
                 <div className="absolute top-[240px] left-[284px] transform -translate-x-1/2 -translate-y-1/2 z-10 group">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-light to-gold border border-gold-dark shadow-[0_0_15px_rgba(212,175,55,0.4)] flex items-center justify-center transition-transform hover:scale-110">
                        <span className="material-symbols-outlined text-primary text-xl">savings</span>
                    </div>
                    <span className="absolute bottom-[-24px] left-1/2 -translate-x-1/2 text-xs text-gold-light whitespace-nowrap">{t.greed}</span>
                </div>
            </div>
        </div>

        {/* Bottom Action */}
        <div className="relative z-20 flex flex-col items-center justify-end w-full pb-24 pt-4 bg-gradient-to-t from-background-dark via-background-dark/95 to-transparent">
            <div className="mb-4 text-center">
                <h2 className="text-gold-light tracking-wide text-lg font-medium leading-tight">{t.path_enlightenment}</h2>
                <p className="text-white/40 text-sm mt-1">{t.reset_desc}</p>
            </div>
            
            <div className="px-6 w-full max-w-md">
                <button className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#6d5440] via-primary to-[#6d5440] p-[1px] shadow-[0_0_25px_rgba(212,175,55,0.2)] transition-all hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:scale-[1.02] active:scale-[0.98]">
                    <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)] opacity-0 group-hover:opacity-10 transition-opacity duration-500"></span>
                    <span className="relative flex h-full w-full flex-col items-center justify-center rounded-xl bg-gradient-to-b from-primary/90 to-black/90 px-3 py-4 text-sm font-medium text-white backdrop-blur-3xl">
                        <span className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-gold animate-pulse text-2xl">all_inclusive</span>
                            <span className="text-2xl font-display font-bold text-gold-light tracking-wider">{t.enter_nirvana}</span>
                            <span className="material-symbols-outlined text-gold animate-pulse text-2xl">all_inclusive</span>
                        </span>
                        <span className="text-white/60 text-xs mt-1 font-sans">+50% {t.reset_multiplier}</span>
                    </span>
                </button>
            </div>
        </div>
    </div>
  );
};