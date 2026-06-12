import React, { useState } from 'react';
import { Header } from './components/Header';
import { Wizard } from './components/Wizard';
import { RecommendationDashboard } from './components/RecommendationDashboard';
import { VoiceHelper } from './components/VoiceHelper';
import { generateAgriculturalPlan } from './data/agriData';
import { RecommendationResult } from './types';
import { Sprout, HelpCircle, Trophy, Globe, Compass, ArrowRight, Wheat, TreeDeciduous } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'en' | 'bn'>('bn'); // default to Bangla for high local accessibility
  const [showVoiceHelper, setShowVoiceHelper] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);

  // Core Form variables
  const [formData, setFormData] = useState({
    district: 'Satkhira',
    upazila: 'Shyamnagar',
    landType: 'Medium Highland',
    waterAccess: 'Irrigated',
    area: 3,
    areaUnit: 'bigha' as 'decimal' | 'bigha',
    budget: 8000,
    hasSoilTest: false,
    pH: 6.5,
    om: 1.5
  });

  const handleApplyVoiceData = (voiceData: typeof formData) => {
    setFormData(prev => ({
      ...prev,
      ...voiceData
    }));
  };

  const handleGeneratePlan = () => {
    const plans = generateAgriculturalPlan(formData);
    setRecommendations(plans);
    setShowResults(true);
  };

  const handleReset = () => {
    setShowResults(false);
    setRecommendations([]);
  };

  // Convert area metric baseline as required by calculator
  const computedAreaDecimals = formData.areaUnit === 'bigha' ? formData.area * 33 : formData.area;

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#2D2A26] flex flex-col font-sans transition-colors duration-200">
      
      {/* Bangladesh Agricultural Header */}
      <Header 
        lang={lang} 
        setLang={setLang} 
        onVoiceTrigger={() => setShowVoiceHelper(true)} 
      />

      {/* Main Container Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-8">
        
        {!showResults ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left side: Step Form Wizard */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="w-full text-center lg:text-left mb-6">
                <span className="text-[#2D4F1E] bg-[#D4A373]/20 font-sans text-xs uppercase tracking-widest px-3 py-1 rounded-full font-bold">
                  {lang === 'en' ? 'AGROBANGLA KRISHI ENGINE' : 'কৃষি রিকমেন্ডেশন সিস্টেম'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif italic text-[#2D4F1E] mt-2 tracking-tight">
                  {lang === 'en' ? 'Plan your next High-Yield Harvest' : 'আপনার পরবর্তী ফসলের লাভজনক পরিকল্পনা করুন'}
                </h2>
                <p className="text-[#5C5852] text-sm mt-1 max-w-xl">
                  {lang === 'en' 
                    ? 'Enter field specifics below. Our engine cross-calculates localized BARC and Entomopolgy directives instantly.' 
                    : 'নিচের ধাপগুলোতে আপনার জমির বিবরণ দিন। আমাদের ইঞ্জিন মুহূর্তের মধ্যে সরকারি নির্দেশিকা পর্যালোচনা করে সেরা ফলাফল তৈরি করবে।'}
                </p>
              </div>

              <Wizard 
                lang={lang}
                formData={formData}
                setFormData={setFormData}
                onGeneratePlan={handleGeneratePlan}
              />
            </div>

            {/* Right side: Informational Bento sidebar (Architectural Honesty — purely functional, beautiful, no tech-larping slop) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Season Insights Card */}
              <div className="bg-white rounded-[32px] p-6 border border-[#E5E0D5] shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 text-[#2D4F1E]">
                  <Wheat className="w-5.5 h-5.5 text-[#D4A373]" />
                  <h4 className="text-lg font-bold font-serif italic text-[#2D4F1E]">
                    {lang === 'en' ? 'Cropping Guidelines' : 'প্রধান আঞ্চলিক ক্রপিং গাইড'}
                  </h4>
                </div>

                <div className="space-y-3.5 text-xs sm:text-sm">
                  {/* Salinity Rule */}
                  <div className="p-4 bg-[#F9F7F2] rounded-2xl border border-dashed border-[#D4A373]">
                    <span className="font-bold text-[#2D4F1E] block">
                      🌊 {lang === 'en' ? 'Coastal Salinity Rules (Satkhira, etc):' : 'উপকূলীয় লবণাক্ত অঞ্চল নিয়মাবলী:'}
                    </span>
                    <span className="text-[#5C5852] text-xs block mt-1">
                      {lang === 'en' 
                        ? 'Uses salt-tolerant BRRI dhan67, dhan97, or BINA dhan-10 during peak March Boro season.' 
                        : 'মার্চ মাসের শুষ্ক চরম লবণাক্ত মওসুমে শুধুমাত্র লবণসহনশীল ব্রি ধান৬৭, ৯৭ বা বিনা ধান-১০ চাষের পারমিশন দেয়।'}
                    </span>
                  </div>

                  {/* Haor flood Rule */}
                  <div className="p-4 bg-[#F9F7F2] rounded-2xl border border-dashed border-[#D4A373]">
                    <span className="font-bold text-[#2D4F1E] block">
                      ⚡ {lang === 'en' ? 'Haor Flood Safety Policies (Sunamganj):' : 'হাওর বন্যা পরিহার পলিসি:'}
                    </span>
                    <span className="text-[#5C5852] text-xs block mt-1">
                      {lang === 'en'
                        ? 'Recommends short duration varieties (<140 days) to harvest Boro fully before early April floods.'
                        : 'এপ্রিলের উজানের পাহাড়ি বন্যা এড়াতে অবশ্যই ১৪০ দিনের নিচে পেকে যায় এমন ধান (ব্রি ধান৮১/৯৬) নির্বাচন করুন।'}
                    </span>
                  </div>

                  {/* Barind soil Rule */}
                  <div className="p-4 bg-[#F9F7F2] rounded-2xl border border-dashed border-[#D4A373]">
                    <span className="font-bold text-[#2D4F1E] block">
                      🌾 {lang === 'en' ? 'Barind Soil Restoration:' : 'বরেন্দ্র এলাকার বেলে-দোঁয়াশ নীতি:'}
                    </span>
                    <span className="text-[#5C5852] text-xs block mt-1">
                      {lang === 'en'
                        ? 'Requires 10 tons organic compost because original organic soils are critically depleted (<1%).'
                        : 'জৈব পদার্থের তীব্র ঘাটতি মেটাতে শতাংশে অন্তত ৪০ কেজি গোবর সার বা জৈব উপাদান ব্যবহারের সুপারিশ করা হয়।'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bio security trust banner */}
              <div className="bg-[#2D4F1E] text-white rounded-[32px] p-6 shadow-md relative overflow-hidden flex flex-col justify-between min-h-[180px] border border-[#4C7C35]">
                {/* Background decorative leaf */}
                <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
                  <TreeDeciduous className="w-48 h-48" />
                </div>

                <div className="relative z-10 space-y-2">
                  <span className="text-[10px] tracking-widest font-mono text-[#D4A373] font-bold uppercase">
                    {lang === 'en' ? '100% REGION COMPLIENT' : 'শতভাগ অনুমোদিত নির্দেশিকা'}
                  </span>
                  <h4 className="text-lg font-bold font-serif italic text-white">
                    {lang === 'en' ? 'Rigorously Optimized Agronomy' : 'অনুমোদিত সমন্বিত কৃষি অ্যালগরিদম'}
                  </h4>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {lang === 'en'
                      ? 'Our decisions incorporate regional database mappings sourced from BARC and SRDI guidelines to prevent chemical over-utilization and improve profitability.'
                      : 'প্রতিটি ডোজ এবং বালাইনাশকের বাংলাদেশী ট্রেড নামসমূহ মৃত্তিকা সম্পদ উন্নয়ন ইনস্টিটিউট ও নিরাপদ কৃষি ব্যবস্থাপনা বিধি প্রনয়নপত্র অনুযায়ী বিন্যস্ত।'}
                  </p>
                </div>

                {/* Simulated voice status cue */}
                <div className="pt-4 flex items-center justify-between text-xs text-[#D4A373] font-mono relative z-10 border-t border-[#4C7C35] mt-4">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#D4A373] animate-ping inline-block" />
                    Offline Engine Active
                  </span>
                  <span className="opacity-75">Agrobangla Krishi Engine v2.0</span>
                </div>
              </div>

            </div>

          </div>
        ) : (
          <div className="animate-fadeIn space-y-6">
            
            {/* Recommendation Result dashboard */}
            <RecommendationDashboard 
              lang={lang}
              plans={recommendations}
              areaInDecimals={computedAreaDecimals}
              totalBudget={formData.budget}
              onReset={handleReset}
            />

          </div>
        )}

      </main>

      {/* Embedded Simulated Voice Guidance Assistant Overlay */}
      <VoiceHelper 
        lang={lang}
        isOpen={showVoiceHelper}
        onClose={() => setShowVoiceHelper(false)}
        onApplyVoiceData={handleApplyVoiceData}
      />

      {/* Minimal Footer */}
      <footer className="bg-[#2D4F1E] text-[#E5E0D5]/80 border-t border-[#4C7C35] py-8 text-xs px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <p className="font-bold font-serif italic text-white text-sm">
              Agrobangla Krishi Engine v2.0
            </p>
            <p className="opacity-75 font-mono">
              &copy; 2026 &bull; DAE Approved Crop Engine.
            </p>
          </div>

          {/* Contact and Emails Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full md:w-auto text-left md:text-right">
            <div className="space-y-1">
              <span className="font-bold text-[#D4A373] block uppercase tracking-wider text-[10px] font-mono">
                {lang === 'en' ? 'Support Emails' : 'যোগাযোগ ইমেইল'}
              </span>
              <a href="mailto:agrobangla.contract@gmail.com" className="block hover:text-white transition font-mono underline decoration-dotted">
                agrobangla.contract@gmail.com
              </a>
              <a href="mailto:mesbaulhoqueriad@gmail.com" className="block hover:text-white transition font-mono underline decoration-dotted">
                mesbaulhoqueriad@gmail.com
              </a>
            </div>

            <div className="space-y-1">
              <span className="font-bold text-[#D4A373] block uppercase tracking-wider text-[10px] font-mono">
                {lang === 'en' ? 'Hotlines' : 'মোবাইল নম্বর'}
              </span>
              <p className="font-mono">
                +8801739708281
              </p>
              <p className="font-mono">
                +8801780342484
              </p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
