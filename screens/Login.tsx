import React, { useState, useContext } from 'react';
import { GameContext } from '../App';
import { translations } from '../translations';

interface LoginProps {
  onLogin: () => void;
  onOpenMarkdownStudio: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onOpenMarkdownStudio }) => {
  const { language } = useContext(GameContext);
  const t = translations[language];
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network delay for effect
    setTimeout(() => {
        onLogin();
    }, 1500);
  };

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center bg-background-dark overflow-hidden font-display text-[#e8e6e3]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
         <img 
            src="https://images.unsplash.com/photo-1602030926522-83501a307047?q=80&w=1887&auto=format&fit=crop" 
            alt="Golden Buddha" 
            className="w-full h-full object-cover opacity-60"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-[#1c1916] via-[#1c1916]/80 to-[#493627]/40"></div>
         <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#1c1916] opacity-80"></div>
      </div>

      {/* Glowing Effect Behind Content */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-gold/20 rounded-full blur-[100px] animate-pulse-slow z-0"></div>

      <div className="relative z-10 w-full max-w-md px-8 flex flex-col items-center">
         
         {/* Logo / Icon */}
         <div className="mb-8 relative">
            <div className="w-24 h-24 rounded-full border-2 border-gold/30 flex items-center justify-center bg-black/20 backdrop-blur-sm shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                <span className="material-symbols-outlined text-gold text-[48px] drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]">spa</span>
            </div>
            <div className="absolute -inset-2 border border-gold/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
         </div>

         {/* Title */}
         <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-sutra-yellow to-gold mb-2 tracking-wide drop-shadow-sm text-center">
            {t.app_name}
         </h1>
         <p className="text-white/50 text-sm font-sans mb-10 tracking-[0.2em] uppercase text-center">{t.welcome_back}</p>

         {/* Form */}
         <form onSubmit={handleLogin} className="w-full flex flex-col gap-5">
            <div className="space-y-1">
                <label className="text-xs text-gold/80 font-bold uppercase tracking-widest pl-1">{t.username}</label>
                <div className="relative group">
                    <input 
                        type="text" 
                        placeholder={t.enter_placeholder}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-sans"
                        required
                    />
                    <span className="material-symbols-outlined absolute right-4 top-3.5 text-white/30 group-focus-within:text-gold/80 transition-colors">person</span>
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-xs text-gold/80 font-bold uppercase tracking-widest pl-1">{t.password}</label>
                <div className="relative group">
                    <input 
                        type="password" 
                        placeholder={t.password_placeholder}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-sans"
                        required
                    />
                     <span className="material-symbols-outlined absolute right-4 top-3.5 text-white/30 group-focus-within:text-gold/80 transition-colors">lock</span>
                </div>
            </div>

            <button 
                type="submit" 
                disabled={loading}
                className="mt-6 w-full bg-gradient-to-r from-primary to-[#5D4037] hover:from-[#5D4037] hover:to-primary text-sutra-yellow font-bold py-4 rounded-xl shadow-lg border-t border-white/10 active:scale-[0.98] transition-all relative overflow-hidden group"
            >
                {loading ? (
                    <div className="flex items-center justify-center gap-2">
                         <span className="w-4 h-4 border-2 border-sutra-yellow/30 border-t-sutra-yellow rounded-full animate-spin"></span>
                         <span className="animate-pulse">{t.wait}...</span>
                    </div>
                ) : (
                    <span className="tracking-widest text-lg">{t.login_btn}</span>
                )}
                 <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>

            <button
                type="button"
                onClick={onOpenMarkdownStudio}
                className="w-full border border-gold/30 text-gold-light hover:bg-gold/10 font-bold py-3 rounded-xl transition-all"
            >
                先打开 Markdown UI 生成页
            </button>
         </form>

         {/* Footer */}
         <div className="mt-12 flex items-center gap-4 opacity-40">
            <div className="h-px w-12 bg-white/30"></div>
            <span className="material-symbols-outlined text-xl">all_inclusive</span>
            <div className="h-px w-12 bg-white/30"></div>
         </div>
      </div>
    </div>
  );
};
