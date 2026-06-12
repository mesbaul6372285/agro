import React, { useState } from 'react';
import { Mic, Speech, Play, ArrowRight, X, Volume2 } from 'lucide-react';

interface VoiceHelperProps {
  lang: 'en' | 'bn';
  isOpen: boolean;
  onClose: () => void;
  onApplyVoiceData: (data: {
    district: string;
    landType: string;
    area: number;
    areaUnit: 'decimal' | 'bigha';
    budget: number;
    waterAccess: string;
  }) => void;
}

export function VoiceHelper({ lang, isOpen, onClose, onApplyVoiceData }: VoiceHelperProps) {
  const [activePlayback, setActivePlayback] = useState<number | null>(null);

  const voiceScenarios = [
    {
      id: 1,
      nameEng: 'Coastal Saline Farmer (Satkhira)',
      nameBng: 'উপকূলীয় চাষী (সাতক্ষীরা)',
      textEng: '"I have a 3 Bigha field in Satkhira. It is Medium Highland and has moderate tidal water. My budget is 15,000 Taka for Boro season."',
      textBng: '"আমার সাতক্ষীরায় ৩ বিঘা মাঝারি উঁচু জমি আছে। জোয়ারের অল্প নোনা জল আসে। বোরো মওসুমে বাজেট ১৫,০০০ টাকা।"',
      data: {
        district: 'Satkhira',
        landType: 'Medium Highland',
        area: 3,
        areaUnit: 'bigha' as const,
        budget: 15000,
        waterAccess: 'Tidal'
      }
    },
    {
      id: 2,
      nameEng: 'Haor Wet Basin (Sunamganj)',
      nameBng: 'হাওর নিচু চাষী (সুনামগঞ্জ)',
      textEng: '"My land is in Sunamganj. It is Lowland inside the haor. Area is 45 Decimal and I have 5,000 Taka to spend with deep water tubes."',
      textBng: '"সুনামগঞ্জে হাওরের নিচু জমি আছে আমার। ৪৫ শতাংশ জায়গা, সেচ সুবিধা আছে, বাজেট ৫,০০০ টাকা।"',
      data: {
        district: 'Sunamganj',
        landType: 'Lowland',
        area: 45,
        areaUnit: 'decimal' as const,
        budget: 5000,
        waterAccess: 'Irrigated'
      }
    },
    {
      id: 3,
      nameEng: 'Barind Drought Plains (Rajshahi)',
      nameBng: 'বরেন্দ্র শুকনো অঞ্চল (রাজশাহী)',
      textEng: '"I farm in Rajshahi Tanore. Dry Highland with no deep tube. Soil is extremely dry with only rain water. Budget 4,000 Taka for 2 Bighas."',
      textBng: '"রাজশাহীর তানোরের মানুষ আমি। ২ বিঘা উঁচু জমি, গভীর সেচ নেই, শুধু বৃষ্টির পানির ভরসা। বাজেট ৪,০০০ টাকা।"',
      data: {
        district: 'Rajshahi',
        landType: 'Highland',
        area: 2,
        areaUnit: 'bigha' as const,
        budget: 4000,
        waterAccess: 'Rain-fed'
      }
    },
    {
      id: 4,
      nameEng: 'Tangail Red Soil (Tangail)',
      nameBng: 'টাঙ্গাইল অম্ল লাল মাটি (টাঙ্গাইল)',
      textEng: '"I have 100 decimals land in Madhupur, Tangail. Red soil ridge with irrigation. Sowing budget is 9,500 Taka."',
      textBng: '"টাঙ্গাইলের মধুপুরে উচু লাল মাটির জমি ১০০ শতাংশ। সেচ আছে। চাষের জন্য বাজেট ৯,৫০০ টাকা।"',
      data: {
        district: 'Tangail',
        landType: 'Highland',
        area: 100,
        areaUnit: 'decimal' as const,
        budget: 9500,
        waterAccess: 'Irrigated'
      }
    }
  ];

  if (!isOpen) return null;

  const handleSimulate = (index: number, scenario: typeof voiceScenarios[0]) => {
    setActivePlayback(index);
    setTimeout(() => {
      onApplyVoiceData(scenario.data);
      setActivePlayback(null);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-emerald-100 flex flex-col max-h-[90vh]">
        
        {/* Banner with mic animation */}
        <div className="bg-emerald-900 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" />
              <div className="relative bg-emerald-500 text-emerald-950 p-2.5 rounded-full">
                <Mic className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-emerald-50">
                {lang === 'en' ? 'Voice Recommendation Assistant' : 'কৃষক ভয়েস ইনপুট অ্যাসিস্ট্যান্ট'}
              </h2>
              <p className="text-xs text-emerald-300">
                {lang === 'en' ? 'Select a pre-recorded typical voice sample to decode' : 'একটি কৃষক কণ্ঠস্বর নির্বাচন করে সংকেতটি ডিকোড করুন'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="hover:bg-white/10 p-1.5 rounded-full transition text-emerald-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {voiceScenarios.map((sc, idx) => {
            const isPlaying = activePlayback === idx;

            return (
              <div
                key={sc.id}
                className={`p-4 rounded-xl border transition-all duration-300 relative group overflow-hidden ${
                  isPlaying 
                    ? 'border-emerald-500 bg-emerald-50/50 scale-[1.02] shadow-md' 
                    : 'border-slate-100 hover:border-emerald-200 bg-slate-50/50 hover:bg-white'
                }`}
              >
                {isPlaying && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-500 animate-pulse" />
                )}

                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded bg-emerald-100/70 text-emerald-800 font-bold">
                      {lang === 'en' ? sc.nameEng : sc.nameBng}
                    </span>
                    <p className="text-sm italic font-medium pt-1 text-slate-800 leading-relaxed">
                      {lang === 'en' ? sc.textEng : sc.textBng}
                    </p>
                  </div>

                  <button
                    onClick={() => handleSimulate(idx, sc)}
                    disabled={activePlayback !== null}
                    className={`shrink-0 p-3 rounded-full transition duration-300 ${
                      isPlaying
                        ? 'bg-amber-500 text-emerald-950'
                        : 'bg-emerald-100 hover:bg-emerald-600 text-emerald-800 hover:text-white'
                    }`}
                  >
                    {isPlaying ? (
                      <Volume2 className="w-5 h-5 animate-bounce" />
                    ) : (
                      <Play className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {/* Simulated waveforms on active translation */}
                {isPlaying && (
                  <div className="mt-3 flex items-center justify-between bg-emerald-100/60 rounded px-3 py-1.5 border border-emerald-200 animate-pulse text-xs text-emerald-900 font-mono">
                    <span className="flex items-center gap-1.5">
                      <Speech className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Decoding speech data...' : 'ভাষা ডিকোড করা হচ্ছে...'}
                    </span>
                    {/* Tiny animated soundwaves */}
                    <div className="flex gap-0.5 items-end h-3">
                      <div className="w-0.5 bg-emerald-700 animate-[bounce_0.8s_infinite_-0.2s] h-1.5" />
                      <div className="w-0.5 bg-emerald-700 animate-[bounce_1s_infinite_0s] h-3" />
                      <div className="w-0.5 bg-emerald-700 animate-[bounce_0.8s_infinite_-0.4s] h-2" />
                      <div className="w-0.5 bg-emerald-700 animate-[bounce_0.9s_infinite_-0.1s] h-2.5" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer info label */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 text-center text-xs text-slate-500 font-medium">
          {lang === 'en' 
            ? 'Designed for decentralized rural speech-input simulations.' 
            : 'গ্রামীণ নিরক্ষর চাষীদের স্বাচ্ছন্দ্যে ব্যবহারের জন্য অফলাইন ভয়েস ডিকোডার সিমুলেশন।'}
        </div>

      </div>
    </div>
  );
}
