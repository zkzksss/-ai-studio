import React, { useContext } from 'react';
import { GameContext } from '../App';
import { translations } from '../translations';

export const Offering: React.FC = () => {
  const { merit, spendMerit, language } = useContext(GameContext);
  const t = translations[language];

  const handlePurchase = (cost: number) => {
    if (spendMerit(cost)) {
      // Logic for applying buff would go here
      alert(language === 'zh' ? "供养成功！获得赐福。" : "Offering made! Blessings received.");
    } else {
      alert(language === 'zh' ? "功德不足。" : "Insufficient Merit.");
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-24 bg-[#1c1916] text-paper">
        {/* Header */}
        <div className="sticky top-0 z-50 flex items-center bg-[#1c1916]/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-[#3c352f]">
            <h2 className="text-paper text-xl font-medium italic leading-tight tracking-wide flex-1 text-center font-display">
                {t.offering_title}
            </h2>
            <div className="flex items-center justify-end gap-2 bg-[#2b2622] px-3 py-1.5 rounded-full border border-[#3c352f]">
                <span className="material-symbols-outlined text-moss" style={{ fontSize: '18px' }}>spa</span>
                <p className="text-paper text-sm font-bold leading-normal tracking-wide shrink-0 font-sans tabular-nums">{merit.toLocaleString()}</p>
            </div>
        </div>

      {/* Flower Offering Section */}
      <div className="flex flex-col pt-6">
        <div className="flex items-center justify-between px-5 pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-cinnabar/80" style={{ fontSize: '20px' }}>local_florist</span>
            <h3 className="text-paper text-xl font-bold italic leading-tight tracking-wide font-display">{t.flower_offering}</h3>
          </div>
          <span className="text-xs text-[#b7aca4] font-sans uppercase tracking-widest opacity-60">{t.daily_ritual}</span>
        </div>

        {/* Carousel */}
        <div className="flex overflow-x-auto no-scrollbar pl-5 pr-5 pb-6 pt-2 snap-x snap-mandatory">
          <div className="flex items-stretch gap-4">
            
            {/* Card 1 - REDUCED WIDTH from 260px to 220px */}
            <div className="snap-center relative flex h-full flex-col gap-3 rounded-xl bg-wood-dark shadow-lg shadow-black/40 min-w-[220px] w-[220px] border border-cinnabar/50 transition-transform duration-300 scale-[1.02]">
              <div className="absolute -top-2 -right-2 bg-cinnabar text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md z-10 font-sans tracking-wider">{t.selected}</div>
              <div className="w-full bg-center bg-no-repeat aspect-[4/5] bg-cover rounded-t-xl relative group overflow-hidden" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC5xlofuqImu3V62vqYqR3iP7pgff2zSHHqVbpZpG4PTySO5kENJlU60O5exE-4YbTE6n8lOHazQ0a1nlSCYjCuZUedd7FhcpEiV0eodrVZNhIvo2j6vI7_JTue_SxI_NQ1fofe3TH7fid88CfcJDIAhcUMqJh1ssfYI9nG8zfLu7Y3mcJq6eNCv19xChH6GCkW5CTg8cZmhd4dxSDRuCEQZjbehg1-7cRdIuG_4aDjsZIwVXNoc6bbop4AIsaIz7wtkAiAMtqDKkmd")' }}>
                <div className="absolute inset-0 bg-gradient-to-t from-wood-dark via-transparent to-transparent opacity-90"></div>
                <div className="absolute bottom-3 left-3">
                  <p className="text-2xl font-display italic text-white drop-shadow-md">{t.sacred_lotus}</p>
                </div>
              </div>
              <div className="flex flex-col flex-1 justify-between p-4 pt-0 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#b7aca4] font-sans border-b border-[#3c352f] pb-2">
                    <span>{t.buff_effect}</span>
                    <span className="text-moss font-bold">{t.passive_gain_buff}</span>
                  </div>
                  <p className="text-sm text-paper/80 italic">{t.lotus_desc}</p>
                  <p className="text-[#b7aca4] text-xs font-bold font-sans mt-1">{t.cost}: 500 {t.merit}</p>
                </div>
                <button 
                  onClick={() => handlePurchase(500)}
                  className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-4 bg-cinnabar hover:bg-red-700 active:scale-95 transition-all text-paper text-sm font-bold leading-normal tracking-wide shadow-md shadow-red-900/20 group">
                  <span className="material-symbols-outlined mr-2 group-hover:animate-pulse" style={{ fontSize: '18px' }}>volunteer_activism</span>
                  <span className="truncate font-sans uppercase tracking-widest">{t.offer_btn}</span>
                </button>
              </div>
            </div>

            {/* Card 2 - Reduced width slightly for consistency */}
            <div className="snap-center flex h-full flex-col gap-3 rounded-xl bg-wood-dark/60 border border-[#3c352f] shadow-md min-w-[210px] w-[210px] opacity-90 hover:opacity-100 transition-opacity">
              <div className="w-full bg-center bg-no-repeat aspect-[4/5] bg-cover rounded-t-xl relative" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBCyGFbNrYH07NluGYjkUmAI8kFp76kwJVc36uaYa5yMgCG9TBSx6OXMaJ24BGZm3dL96bNzIj4aD4aQZTOhQkOotlyxJYNYmB6rRNqOamiL4GB38KAGHyvuy7xvVp0YAmT0pDL4sOCnHi3Bw8YCTe9EDdxeiy78FQqP4m_w-CApivBW63iQdsQFuz4dgmZqJZ9L7ks_Y2PDZQezmFRZSx7X14SdsYUBLp27lHMxDn5DEu-BPSyj70Q5opDGZzhH_3lPVxuzBSj-Jvx")', filter: 'grayscale(20%)' }}>
                <div className="absolute inset-0 bg-gradient-to-t from-wood-dark/80 to-transparent"></div>
                <div className="absolute bottom-3 left-3">
                  <p className="text-xl font-display italic text-white/90">{t.imperial_peony}</p>
                </div>
              </div>
              <div className="flex flex-col flex-1 justify-between p-4 pt-0 gap-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#b7aca4] font-sans border-b border-[#3c352f]/50 pb-2 mb-2">
                    <span>{t.buff_effect}</span>
                    <span className="text-moss/80 font-bold">{t.passive_gain_buff_15}</span>
                  </div>
                  <p className="text-[#b7aca4] text-xs font-bold font-sans">{t.cost}: 800 {t.merit}</p>
                </div>
                <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#3c352f] text-paper/60 text-sm font-bold leading-normal tracking-wide hover:bg-[#4a413a] hover:text-paper transition-colors">
                  <span className="truncate font-sans">{t.select_btn}</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-[#3c352f] to-transparent my-2 w-full"></div>

      {/* Release Life Section */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-moss" style={{ fontSize: '20px' }}>water_drop</span>
            <h3 className="text-paper text-xl font-bold italic leading-tight tracking-wide font-display">{t.release_life}</h3>
          </div>
        </div>

        <div className="relative w-full aspect-[4/5] sm:aspect-video px-4 pb-4">
          <div className="absolute inset-0 mx-4 mb-4 rounded-2xl overflow-hidden shadow-inner shadow-black/60 bg-[#151311]">
            <div className="w-full h-full bg-cover bg-bottom opacity-60 mix-blend-overlay" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAlJKt7UACV0urgGiQBktqhaYtNMqnLaernkFDiRxllMNQV5OqhoIPXBkLrb-Wb6QE7sbmp8kTfDLezb1A2HwnSN5M0MNJ8qdT9aOstwt58C0RGdxqVzZ7dXcTPIdXiH9DyiUXCDnh48OYp8RCDqyo6hcSW2JFQUr1PRwr5OAl_0XKXHbbs-mivC45xn_FMavilJpzkNTP_pAifpsM-Qa-fxv2popcpbKKYgjOFUYX6rkftNny0loOY3IKFk7iqkLRZwW0v6P0L6wut")' }}></div>
             <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-moss/5 rounded-full blur-3xl animate-pulse"></div>
          </div>

          {/* Changed justify-end to justify-start and added padding-top for upward alignment */}
          <div className="relative h-full flex flex-col justify-start pt-6 gap-3 z-10 p-3">
             {/* Card 1 */}
            <div className="glass-panel rounded-xl p-3 flex items-center gap-4 transition-transform hover:scale-[1.01]">
              <div className="relative size-16 shrink-0 rounded-lg overflow-hidden border border-[#3c352f]">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC6fFNb0Kezk4hGmG49VlvFTLwZhJ4BXYHC9LYY8iUS_VzgzS0zVJL2pkHAxVzLJsjcNoCNG1HSMEmz42fR4sKZU13bwjC9Fxbsdi9rxk7gM8CaRTPKK948omBDQUONLc4e6ApqyqCqbxHRmluTKmY3Ij3uO77D2E3N1H4jODc3TJC4A3qY7aA0mmoKnan2NXcSktqL2SVh3PPnivTIih7aD420i9Yk0CrooqT-5qHYJaMKG5rZ4pbhEQeIAEm8K70-67dT6p2QPqQU")' }}></div>
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[1px]">
                  <svg className="size-10 -rotate-90" viewBox="0 0 36 36">
                    <path className="text-white/20" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                    <path className="text-moss drop-shadow-[0_0_4px_rgba(107,142,35,0.8)]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="75, 100" strokeWidth="3"></path>
                  </svg>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-paper font-display font-bold text-lg leading-tight">{t.golden_carp}</h4>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="material-symbols-outlined text-moss animate-pulse" style={{ fontSize: '14px' }}>hourglass_top</span>
                  <p className="text-moss text-xs font-bold font-sans tracking-wide">{t.releasing} 04:30</p>
                </div>
              </div>
              <div className="px-3 py-1 bg-wood-dark/50 rounded text-[10px] text-paper/50 font-sans border border-[#3c352f]">{t.wait}</div>
            </div>

            {/* Card 2 */}
             <div className="glass-panel rounded-xl p-3 flex items-center gap-4 transition-transform hover:scale-[1.01]">
              <div className="size-16 shrink-0 rounded-lg overflow-hidden border border-[#3c352f] relative">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB-C7aPl9dXdDHQeqZJC0vFg_qeIQNKgba-wdkjz0mXODeny8kP1FQefgmZgtGOB-G2hzF3MYDAcP60OO5rzWGvZJAMAJnIry1fXdeoPtXWWJ-pTvUPak4h2pzPo2L_jJ4OyUwEVUQKpbNHHQ1ohnpbf9cdRgYMxtVMNdzHBpSzo7A9foeSfWxLalzm9VCsyQ48k_cApXMWg6xGVovrPuUUN7cyUpFxYIb01hTCqh9WqiBG5WTcgez9pn4j-dNr_Mv8MqUBYtByiD8k")' }}></div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-paper font-display font-bold text-lg leading-tight">{t.white_deer}</h4>
                <p className="text-[#b7aca4] text-xs font-sans mt-1">{t.requires_compassion}</p>
              </div>
              <button className="flex flex-col items-center justify-center bg-moss/20 hover:bg-moss/30 border border-moss/40 rounded-lg px-4 py-2 transition-colors group">
                <span className="text-paper text-xs font-bold font-sans tracking-wide">{t.help_now}</span>
                <span className="text-moss text-[10px] font-sans font-medium mt-0.5 group-hover:text-white transition-colors">1000 {t.merit}</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};