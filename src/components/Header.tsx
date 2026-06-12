import React from 'react';
import { Sprout, Mic, Languages, Calendar } from 'lucide-react';

interface HeaderProps {
  lang: 'en' | 'bn';
  setLang: (lang: 'en' | 'bn') => void;
  onVoiceTrigger: () => void;
}

export function Header({ lang, setLang, onVoiceTrigger }: HeaderProps) {
  // Compute active season in Bangladesh dynamically based on month (June 2026 is Kharif-2 or late Kharif-1)
  const currentMonth = new Date().getMonth(); // 0 is January, 5 is June
  let activeSeason = 'Rabi (রবি মৌসুম)';
  let seasonDsc = 'Dry winter crops (শীতকালীন রবি ও বোরো ফসল)';

  if (currentMonth >= 2 && currentMonth <= 4) {
    activeSeason = 'Kharif-1 (খরিফ-১)';
    seasonDsc = 'Pre-monsoon Aus & Summer crops (আউশ ও গ্রীষ্মকালীন আবাদ)';
  } else if (currentMonth >= 5 && currentMonth <= 10) {
    activeSeason = 'Kharif-2 (খরিফ-২)';
    seasonDsc = 'Monsoon Aman & Jute (আমন ধান ও বর্ষাকালীন সোনালী আঁশ)';
  }

  return (
    <header className="bg-[#2D4F1E] text-white shadow-md px-4 py-3 sm:px-6 sticky top-0 z-50 transition-colors duration-300 border-b border-[#4C7C35]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Brand Identity & Version */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#D4A373] rounded-full flex items-center justify-center text-[#2D4F1E] shadow-sm shrink-0">
            <Sprout id="branding-sprout-icon" className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              Agrobangla Krishi Engine
            </h1>
            <p className="text-xs text-white/80 uppercase tracking-widest font-sans font-medium">
              {lang === 'en' 
                ? 'élite agronomy engine · Bangladesh' 
                : 'এলিট হাই-টেক কৃষি পরামর্শ ইঞ্জিন'}
            </p>
          </div>
        </div>

        {/* Dynamic Season Display & Navigation Controls */}
        <div className="flex flex-wrap items-center gap-3 self-end md:self-auto">
          {/* Active Season Banner */}
          <div className="flex items-center gap-2 bg-[#3A6328] border border-[#4C7C35] px-3.5 py-1.5 rounded-full text-xs font-sans text-white shadow-sm">
            <Calendar className="w-4 h-4 text-[#D4A373]" />
            <div>
              <span className="text-white font-semibold block">{activeSeason}</span>
              <span className="text-white/80 block text-[10px] sm:inline sm:ml-1 sm:text-[11px]">{seasonDsc}</span>
            </div>
          </div>

          {/* Simulated Voice Recognition Trigger */}
          <button
            onClick={onVoiceTrigger}
            className="flex items-center gap-1.5 bg-[#D4A373] hover:opacity-90 text-white font-bold px-4 py-2 rounded-full text-xs transition duration-200 shadow-sm border border-[#c39263]"
            title="Speech Input Assistance for farmers"
          >
            <Mic className="w-4 h-4" />
            <span>{lang === 'en' ? 'Voice Simulator' : 'কথা বলুন'}</span>
          </button>

          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
            className="flex items-center gap-1.5 bg-[#3A6328] hover:bg-[#4C7C35] px-4 py-2 rounded-full text-xs border border-[#4C7C35] transition duration-200 font-medium text-white"
          >
            <Languages className="w-4 h-4 text-[#D4A373]" />
            <span className="font-semibold">{lang === 'en' ? 'বাংলা' : 'English'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
