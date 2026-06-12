import React, { useState } from 'react';
import { RecommendationResult, FertilizerDose } from '../types';
import { 
  Sprout, Table, Bug, AlertTriangle, ArrowRight, DollarSign, Scale, 
  HelpCircle, Sparkles, CheckCircle2, ChevronRight, Activity, Info 
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface RecommendationDashboardProps {
  lang: 'en' | 'bn';
  plans: RecommendationResult[];
  areaInDecimals: number;
  totalBudget: number;
  onReset: () => void;
}

export function RecommendationDashboard({ lang, plans, areaInDecimals, totalBudget, onReset }: RecommendationDashboardProps) {
  const [selectedCropIdx, setSelectedCropIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'A' | 'B' | 'C' | 'D'>('A');
  
  // Organic Manure offsets state
  const [organicType, setOrganicType] = useState<'cowdung' | 'vermicompost'>('cowdung');
  const [manureWeight, setManureWeight] = useState<number>(100); // in kg

  if (plans.length === 0) {
    return (
      <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200 text-center text-amber-900 max-w-md mx-auto">
        <AlertTriangle className="w-8 h-8 mx-auto text-amber-600 mb-2" />
        <h4 className="font-bold">
          {lang === 'en' ? 'No recommendations met your constraints.' : 'কোনো ফসল সুপারিশের শত পূরণ করতে পারেনি।'}
        </h4>
        <p className="text-xs mt-1.5 opacity-90">
          {lang === 'en' ? 'Please increase your decimal budget or adjust land drainage attributes and try again.' : 'দয়া করে আপনার শতাংশ প্রতি বাজেট বৃদ্ধি করুন অথবা জমির ধরন পরিবর্তন করে চেষ্টা করুন।'}
        </p>
        <button onClick={onReset} className="mt-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-4 py-2 rounded-lg">
          {lang === 'en' ? 'Adjust Inputs' : 'তথ্য পরিবর্তন করুন'}
        </button>
      </div>
    );
  }

  const selectedPlan = plans[selectedCropIdx];

  const baseUrea = selectedPlan.fertilizerSchedule.urea; // kg per decimal
  const baseTsp = selectedPlan.fertilizerSchedule.tsp;
  const baseMop = selectedPlan.fertilizerSchedule.mop;
  const baseGypsum = selectedPlan.fertilizerSchedule.gypsum;
  const baseZn = selectedPlan.fertilizerSchedule.znso4 || 0;
  const baseBoron = selectedPlan.fertilizerSchedule.boricAcid || 0;

  // Let's compute organic offset subtractions based on FILE 06 Part 3 formulas
  // Max reduction matches BARC limits: Never reduce baseline below 40% of original.
  let ureaDiscount = 0;
  let tspDiscount = 0;
  let mopDiscount = 0;

  if (organicType === 'cowdung') {
    // Cowdung: Urea -= Weight * 0.012, TSP -= Weight * 0.008, MOP -= Weight * 0.010
    ureaDiscount = manureWeight * 0.012;
    tspDiscount = manureWeight * 0.008;
    mopDiscount = manureWeight * 0.010;
  } else {
    // Vermicompost: Urea -= Weight * 0.035, TSP -= Weight * 0.022, MOP -= Weight * 0.030
    ureaDiscount = manureWeight * 0.035;
    tspDiscount = manureWeight * 0.022;
    mopDiscount = manureWeight * 0.030;
  }

  // Adjusted values per decimal
  const finalUreaPerDec = Math.max(baseUrea * 0.40, baseUrea - ureaDiscount);
  const finalTspPerDec = Math.max(baseTsp * 0.40, baseTsp - tspDiscount);
  const finalMopPerDec = Math.max(baseMop * 0.40, baseMop - mopDiscount);

  // Total shopping weights for full area
  const totalUrea = Math.round(finalUreaPerDec * areaInDecimals * 10) / 10;
  const totalTsp = Math.round(finalTspPerDec * areaInDecimals * 10) / 10;
  const totalMop = Math.round(finalMopPerDec * areaInDecimals * 10) / 10;
  const totalGypsum = Math.round(baseGypsum * areaInDecimals * 10) / 10;
  const totalZn = Math.round(baseZn * areaInDecimals * 10) / 10;
  const totalBoron = Math.round(baseBoron * areaInDecimals * 10) / 100; // Boron doses are smaller

  // Estimated Shopping Cost in BDT (FILE 03 Part 8 prices)
  const costUrea = Math.round(totalUrea * 16);
  const costTsp = Math.round(totalTsp * 22);
  const costMop = Math.round(totalMop * 20);
  const costGypsum = Math.round(totalGypsum * 6);
  const costZn = Math.round(totalZn * 70);
  const costBoron = Math.round(totalBoron * 120);
  const totalShopCost = costUrea + costTsp + costMop + costGypsum + costZn + costBoron;

  // Pie chart budget math for Tab D
  const seedsCostEst = Math.round(selectedPlan.inputCostEstimate * areaInDecimals * 0.35);
  const laborCostEst = Math.round(selectedPlan.inputCostEstimate * areaInDecimals * 0.25);
  const pestCostEst = Math.round(selectedPlan.inputCostEstimate * areaInDecimals * 0.15);
  const fertilizerCostEst = totalShopCost;
  const totalCostCombined = seedsCostEst + pestCostEst + fertilizerCostEst + laborCostEst;
  const remainingBudget = Math.max(0, totalBudget - totalCostCombined);

  const pcSeeds = totalBudget > 0 ? Math.round((seedsCostEst / totalBudget) * 100) : 0;
  const pcFert = totalBudget > 0 ? Math.round((fertilizerCostEst / totalBudget) * 100) : 0;
  const pcLabor = totalBudget > 0 ? Math.round((laborCostEst / totalBudget) * 100) : 0;
  const pcPest = totalBudget > 0 ? Math.round((pestCostEst / totalBudget) * 100) : 0;
  const pcSaved = Math.max(0, 100 - pcSeeds - pcFert - pcLabor - pcPest);

  return (
    <div className="max-w-6xl w-full mx-auto space-y-6">

      {/* Recommended Crops horizontal slide selectors */}
      <div className="bg-[#2D4F1E] text-white rounded-[32px] p-6 shadow-sm border border-[#3A6328] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-[#D4A373] font-sans text-xs uppercase tracking-wider block font-bold">
            {lang === 'en' ? 'SCORING ENGINE EVALUATION' : 'কৃষি মেধা ইভ্যালুয়েশন'}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold font-serif italic">
            {lang === 'en' ? 'Your Tailored High-Yield Plans' : 'আপনার জন্য বাছাইকৃত লাভজনক পরিকল্পনা সমূহ'}
          </h2>
          <p className="text-xs text-[#E5E0D5] mt-1 max-w-xl">
            {lang === 'en' 
              ? 'Calculated matching your precise physical AEZ soil boundaries, inundation risks and budget ceilings.' 
              : 'আপনার নির্বাচিত অঞ্চলের এগ্রো-ক্লাইমেট ক্যাটাগরি, জলাবদ্ধতার ধরন এবং ইনপুট বাজেটের ভিত্তিতে তৈরি।'}
          </p>
        </div>

        {/* Horizontal sliding tabs to toggle recommended crops */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {plans.slice(0, 3).map((plan, index) => {
            const isSelected = selectedCropIdx === index;

            return (
              <button
                key={plan.crop}
                onClick={() => {
                  setSelectedCropIdx(index);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-bold transition duration-200 outline-none cursor-pointer ${
                  isSelected
                    ? 'bg-[#D4A373] border-[#D4A373] text-white shadow-md ring-4 ring-[#D4A373]/20'
                    : 'bg-[#3A6328]/60 border-[#4C7C35] text-[#E5E0D5] hover:bg-[#3A6328]'
                }`}
              >
                <span>{lang === 'en' ? plan.varietyCode : plan.varietyCode}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                  isSelected ? 'bg-[#2D4F1E] text-[#D4A373]' : 'bg-[#2D4F1E]/80 text-[#E5E0D5]'
                }`}>
                  {plan.suitabilityScore}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid content: Dashboard Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left Side: Navigation Sidebar representing Tab A, B, C, D */}
        <div className="lg:col-span-1 bg-white rounded-[32px] p-4 border border-[#E5E0D5] shadow-sm flex flex-row lg:flex-col gap-2 overflow-x-auto whitespace-nowrap lg:whitespace-normal">
          {[
            { id: 'A', name: lang === 'en' ? 'Tab A: Seed Matchmaker' : 'ক্যাপসুল ক: বীজ ও ফসল ম্যাচ', desc: lang === 'en' ? 'Sowing & Lifecycle' : 'বপন ও জীবনচক্র', icon: Sprout },
            { id: 'B', name: lang === 'en' ? 'Tab B: Fertilizer Schedule' : 'ক্যাপসুল খ: সারের সময়সূচী', desc: lang === 'en' ? 'Chemical & Organic Offset' : 'জৈব ও রাসায়নিক হিসাব', icon: Table },
            { id: 'C', name: lang === 'en' ? 'Tab C: Pest Diagnostic' : 'ক্যাপসুল গ: বালাই প্রতিরোধক', desc: lang === 'en' ? 'Eeconomic Threshold' : 'বালাইনাশক ও ডোজ', icon: Bug },
            { id: 'D', name: lang === 'en' ? 'Tab D: Financial Guard' : 'ক্যাপসুল ঘ: আর্থিক সুরক্ষা', desc: lang === 'en' ? 'Budget Chart & Markets' : 'এলাকাভিত্তিক সর্তকতা', icon: AlertTriangle }
          ].map((tab) => {
            const Icon = tab.icon;
            const isTabActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-left w-full transition duration-200 outline-none select-none shrink-0 cursor-pointer ${
                  isTabActive
                    ? 'bg-[#2D4F1E] text-white shadow-sm'
                    : 'text-[#5C5852] hover:bg-[#F5F2ED]/50'
                }`}
              >
                <div className={`p-2 rounded-xl ${isTabActive ? 'bg-white/20 text-white' : 'bg-[#FDF9F0] text-[#2D4F1E]'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-xs sm:text-sm">
                  <span className="block font-bold leading-tight">{tab.name}</span>
                  <span className={`text-[10px] block ${isTabActive ? 'text-[#E5E0D5]' : 'text-[#5C5852] font-mono'}`}>
                    {tab.desc}
                  </span>
                </div>
              </button>
            );
          })}

          {/* Reset Action */}
          <div className="pt-2 border-t border-[#E5E0D5] mt-2 hidden lg:block">
            <button
              onClick={onReset}
              className="w-full text-center py-2 text-[#5C5852] hover:text-[#2D2A26] text-xs font-bold transition outline-none cursor-pointer"
            >
              {lang === 'en' ? '← Adjust Inputs' : '← ইনপুট পুনরায় লিখুন'}
            </button>
          </div>
        </div>

        {/* Right Side: Tab Panel visual fields */}
        <div className="lg:col-span-3 bg-white rounded-[32px] border border-[#E5E0D5] p-6 sm:p-8 shadow-sm min-h-[500px]">
          
          {/* TAB A: Crop seed profiles */}
          {activeTab === 'A' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-[#E5E0D5] pb-4">
                <h3 className="text-lg sm:text-xl font-bold font-serif italic text-[#2D4F1E] flex items-center gap-2">
                  <Sprout className="text-[#2D4F1E] w-5.5 h-5.5" />
                  <span>{lang === 'en' ? 'Crop & Seed Matchmaker' : 'বীজ ও জাত মেলবন্ধন'}</span>
                </h3>
                <p className="text-[#5C5852] text-xs mt-1">
                  {lang === 'en' 
                    ? 'Our model selected this exact agricultural strain based on regional flood levels and temperature limitations.' 
                    : 'আপনার চয়নকৃত উপজেলার আবহাওয়া ও বর্ষাকালীন বন্যার গভীরতা পরিমাপের ভিত্তিতে এই জাতটি মেলানো হয়েছে।'}
                </p>
              </div>

              {/* Bento Card matching */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Crop Name Box */}
                <div className="bg-[#FDF9F0] rounded-2xl p-5 border border-dashed border-[#D4A373] flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase bg-[#D4A373]/20 text-[#2D4F1E] px-2 py-0.5 rounded font-bold">
                      {lang === 'en' ? 'SELECTED STRAIN' : 'নির্বাচিত জাত'}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold font-serif text-[#2D4F1E] mt-2 leading-tight">
                      {lang === 'en' ? selectedPlan.crop : selectedPlan.bengaliCrop}
                    </h4>
                    <span className="text-xs font-semibold text-[#D4A373] block mt-1">
                      Variety Code: {selectedPlan.varietyCode}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E5E0D5] text-[#5C5852] text-xs leading-relaxed">
                    <strong>{lang === 'en' ? 'Why this variety:' : 'যৌক্তিক কারণ:'}</strong>{' '}
                    {lang === 'en' ? selectedPlan.specialNotes : selectedPlan.bengaliSpecialNotes}
                  </div>
                </div>

                {/* Sowing and Sizing Specs */}
                <div className="border border-[#E5E0D5] rounded-2xl p-5 space-y-4">
                  {/* Sowing Dates */}
                  <div className="flex items-start gap-3">
                    <div className="bg-[#FDF9F0] border border-[#D4A373] text-[#D4A373] p-2 rounded-xl text-xs font-bold shrink-0 mt-0.5">
                      📅
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-[#5C5852] block font-bold leading-none">
                        {lang === 'en' ? 'Sowing & Transplanting Window' : 'সঠিক রোপণ সময়সীমা'}
                      </span>
                      <span className="text-sm font-bold text-[#2D2A26] block mt-1">
                        {lang === 'en' ? selectedPlan.sowingWindow : selectedPlan.bengaliSowingWindow}
                      </span>
                      <span className="text-[10px] text-red-500 font-mono block mt-0.5">
                        {lang === 'en' ? '* Late sowing reduces 1% yield per day.' : '* দেরিতে রোপণে প্রতিদিন ১% ফলন কমে যাবে।'}
                      </span>
                    </div>
                  </div>

                  {/* Duration days */}
                  <div className="flex items-start gap-3 pt-3 border-t border-[#E5E0D5]">
                    <div className="bg-[#F5F2ED] border border-[#E5E0D5] text-[#5C5852] p-2 rounded-xl text-xs font-bold shrink-0 mt-0.5">
                      ⏱️
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-[#5C5852] block font-bold leading-none">
                        {lang === 'en' ? 'Expected Lifecycle' : 'জীবনকাল হিসাব'}
                      </span>
                      <span className="text-sm font-bold text-[#2D2A26] block mt-1">
                        {lang === 'en' ? selectedPlan.durationLabel : selectedPlan.bengaliDurationLabel}
                      </span>
                    </div>
                  </div>

                  {/* Inundation mapping */}
                  <div className="flex items-start gap-3 pt-3 border-t border-[#E5E0D5]">
                    <div className="bg-[#F5F2ED] border border-[#E5E0D5] text-[#5C5852] p-2 rounded-xl text-xs font-bold shrink-0 mt-0.5">
                      🌊
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-[#5C5852] block font-bold leading-none">
                        {lang === 'en' ? 'Ecosystem Tolerance Fit' : 'জৈব জোন সামঞ্জস্য'}
                      </span>
                      <p className="text-xs text-[#5C5852] mt-1">
                        {lang === 'en' ? selectedPlan.reasons[0] : selectedPlan.bengaliReasons[0]}
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Suitability Score visual meter */}
              <div className="bg-[#F9F7F2] rounded-2xl p-5 border border-[#E5E0D5] flex items-center justify-between gap-4">
                <div>
                  <h5 className="text-xs font-bold text-[#2D2A26] leading-none">
                    {lang === 'en' ? 'Suitability Score Index' : 'উপযোগিতা সূচক রেটিং'}
                  </h5>
                  <p className="text-[11px] text-[#5C5852] pt-1 leading-normal max-w-sm">
                    {lang === 'en' 
                      ? 'Our scoring equation computed are based on climate fit (35%), soil compatibility (25%), and budget alignment (40%).' 
                      : 'আবহাওয়া (৩৫%), মাটি (২৫%), এবং আপনার বাজেট (৪০%) পর্যালোচনার সূচক হিসাব।'}
                  </p>
                </div>
                <div className="shrink-0 text-center">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#2D4F1E] block font-mono">
                    {selectedPlan.suitabilityScore}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider font-bold text-[#D4A373] block">
                    {lang === 'en' ? 'excellent fit' : 'উপযুক্ত মান'}
                  </span>
                </div>
              </div>

            </div>
          )}

          {/* TAB B: Chemical Fertilizer Math scheduler */}
          {activeTab === 'B' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-[#E5E0D5] pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-serif italic text-[#2D4F1E] flex items-center gap-2">
                      <Table className="text-[#2D4F1E] w-5.5 h-5.5" />
                      <span>{lang === 'en' ? 'Personalized Fertilizer Calculator' : 'ডিজিটাল সারের পরিমাণ নির্ণয়ক'}</span>
                    </h3>
                    <p className="text-[#5C5852] text-xs mt-1">
                      {lang === 'en'
                        ? 'Formulated matching BARC guideline recommendations adjusted to your field decimals.'
                        : 'মৃত্তিকা সম্পদ গবেষণা ইনস্টিটিউট ও বার্ক নির্দেশিত সারের খতিয়ান শতাংশে হিসাব করা।'}
                    </p>
                  </div>

                  {/* Reset action in header */}
                  <div className="bg-[#F5F2ED] px-3 py-1.5 border border-[#E5E0D5] rounded-lg text-[10px] font-mono text-[#2D4F1E] font-bold self-start sm:self-auto">
                    {lang === 'en' ? 'FIELD SIZE: ' : 'জমির পরিমাপ: '} {areaInDecimals} {lang === 'en' ? 'Decimals' : 'শতাংশ'}
                  </div>
                </div>
              </div>

              {/* ORGANIC MANURE OFFSEt SLIDER CARD (FILE 06 Part 3 Requirement) */}
              <div className="bg-[#2D4F1E] text-white rounded-2xl p-5 border border-[#3A6328] shadow-inner space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[#D4A373] uppercase tracking-widest text-[10px] font-mono block font-bold">
                      {lang === 'en' ? 'DYNAMIC ORGANIC MATTER OFFSET ENGINE' : 'জৈব সার রাসায়নিক পরিপূরক ইঞ্জিন'}
                    </span>
                    <h4 className="text-sm sm:text-md font-bold pt-0.5 text-[#F5F2ED]">
                      {lang === 'en' ? 'Do you possess Organic Cow dung or Compost?' : 'আপনার কী গোবর বা কেঁচো সার মজুদ আছে?'}
                    </h4>
                  </div>

                  <div className="flex bg-[#1C3611] p-1 rounded-xl text-xs font-bold border border-[#3A6328]">
                    <button
                      type="button"
                      onClick={() => setOrganicType('cowdung')}
                      className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                        organicType === 'cowdung' ? 'bg-[#D4A373] text-white' : 'text-[#E5E0D5] hover:text-white'
                      }`}
                    >
                      {lang === 'en' ? 'Cow dung' : 'গোবর সার'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrganicType('vermicompost')}
                      className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                        organicType === 'vermicompost' ? 'bg-[#D4A373] text-white' : 'text-[#E5E0D5] hover:text-white'
                      }`}
                    >
                      {lang === 'en' ? 'Vermi-compost' : 'ভার্মি-কম্পোস্ট'}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[#E5E0D5] leading-normal">
                  {lang === 'en' 
                    ? 'Input your available manure below. Our algorithm instantly deducts nitrogen, phosphorus, and potassium molecules from your chemical purchases, saving you money while safe-guarding soil.' 
                    : 'আপনার সংগৃহীত জৈব সারের পরিমাণ বাড়ালে বা কমালে রাসায়নিক ইউরিয়া, টিএসপি এবং পটাশ সার কেনার খতিয়ান ও খরচ স্বয়ংক্রিয়ভাবে কমে আসবে।'}
                </p>

                {/* SLIDER CONTROLS */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="flex-1 space-y-1">
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="50"
                      value={manureWeight}
                      onChange={(e) => setManureWeight(parseInt(e.target.value) || 0)}
                      className="w-full accent-[#D4A373] h-1.5 cursor-pointer bg-[#1C3611] rounded-lg outline-none"
                    />
                    <div className="flex justify-between text-[10px] font-mono opacity-85">
                      <span>0 kg</span>
                      <span>500 kg</span>
                      <span>1000 kg</span>
                    </div>
                  </div>

                  <div className="shrink-0 bg-[#1C3611] px-4 py-2.5 rounded-xl border border-[#3A6328] text-center min-w-[130px]">
                    <span className="text-xl font-extrabold text-[#D4A373] font-mono block leading-none">
                      {manureWeight} <span className="text-xs font-bold text-white">kg</span>
                    </span>
                    <span className="text-[9px] uppercase font-mono tracking-wider opacity-75 block mt-1">
                      {lang === 'en' ? 'applied manure' : 'জৈব সার প্রয়োগ'}
                    </span>
                  </div>
                </div>

                {/* FLOOR WARNING EXCLUSION */}
                <div className="bg-[#1C3611]/75 rounded-lg p-2.5 text-[10px] text-[#E5E0D5] border border-[#3A6328]/50 flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-[#D4A373] shrink-0 mt-0.5" />
                  <p>
                    {lang === 'en' 
                      ? 'Metabolic Baseline Floor Enabled: Chemical schedules are never reduced below 40% of their base nutritional needs to ensure food velocity is sustained.' 
                      : '৪০০% বেস মেটাবলিক বিধি সক্ষম: ফসল ফলনের হার ঠিক রাখতে রাসায়নিক সারের খতিয়ান কখনোই বেস চাহিদার ৪০% এর নিচে নামতে দেওয়া হবে না।'}
                  </p>
                </div>

              </div>

              {/* SHOPPING LIST Markdown-like Table */}
              <div className="space-y-3.5">
                <h4 className="text-sm font-extrabold text-[#2D2A26] uppercase tracking-wider">
                  {lang === 'en' ? 'Calculated Shopping Inventory' : 'প্রয়োজনীয় সারের মোট বাজার তালিকা'}
                </h4>
                <div className="border border-[#E5E0D5] rounded-2xl overflow-hidden shadow-sm bg-white">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#FDF9F0] border-b border-[#E5E0D5] font-bold text-[#2D2A26]">
                        <th className="p-3 sm:p-4">{lang === 'en' ? 'Fertilizer Product' : 'রাসায়নিক সার'}</th>
                        <th className="p-3 sm:p-4 text-center">{lang === 'en' ? 'Rate/dec' : 'শতাংশে হার'}</th>
                        <th className="p-3 sm:p-4 text-center">{lang === 'en' ? 'Total Quantity' : 'মোট কেজি (কেজি)'}</th>
                        <th className="p-3 sm:p-4 text-right">{lang === 'en' ? 'Estimated cost' : 'সম্ভাব্য দাম (৳)'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E0D5] text-[#5C5852]">
                      <tr>
                        <td className="p-3 sm:p-4 font-bold">Urea (ইউরিয়া)</td>
                        <td className="p-3 sm:p-4 text-center font-mono">{finalUreaPerDec.toFixed(2)} kg</td>
                        <td className="p-3 sm:p-4 text-center font-bold text-[#2D4F1E]">{totalUrea} kg</td>
                        <td className="p-3 sm:p-4 text-right font-mono font-semibold">৳ {costUrea}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-bold">TSP (টিএসপি)</td>
                        <td className="p-3 sm:p-4 text-center font-mono">{finalTspPerDec.toFixed(2)} kg</td>
                        <td className="p-3 sm:p-4 text-center font-bold text-[#2D4F1E]">{totalTsp} kg</td>
                        <td className="p-3 sm:p-4 text-right font-mono font-semibold">৳ {costTsp}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-bold">MoP (এমওপি পটাশ)</td>
                        <td className="p-3 sm:p-4 text-center font-mono">{finalMopPerDec.toFixed(2)} kg</td>
                        <td className="p-3 sm:p-4 text-center font-bold text-[#2D4F1E]">{totalMop} kg</td>
                        <td className="p-3 sm:p-4 text-right font-mono font-semibold">৳ {costMop}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-bold">Gypsum (জিপসাম)</td>
                        <td className="p-3 sm:p-4 text-center font-mono">{baseGypsum.toFixed(2)} kg</td>
                        <td className="p-3 sm:p-4 text-center font-bold text-[#2D4F1E]">{totalGypsum} kg</td>
                        <td className="p-3 sm:p-4 text-right font-mono font-semibold">৳ {costGypsum}</td>
                      </tr>
                      {baseZn > 0 && (
                        <tr>
                          <td className="p-3 sm:p-4 font-bold">Zinc (দস্তা / Zinc Sulphate)</td>
                          <td className="p-3 sm:p-4 text-center font-mono">{baseZn.toFixed(2)} kg</td>
                          <td className="p-3 sm:p-4 text-center font-bold text-[#2D4F1E]">{totalZn} kg</td>
                          <td className="p-3 sm:p-4 text-right font-mono font-semibold">৳ {costZn}</td>
                        </tr>
                      )}
                      {baseBoron > 0 && (
                        <tr>
                          <td className="p-3 sm:p-4 font-bold">Boron (বোরিক এসিড / Boron)</td>
                          <td className="p-3 sm:p-4 text-center font-mono">{baseBoron.toFixed(3)} kg</td>
                          <td className="p-3 sm:p-4 text-center font-bold text-[#2D4F1E]">{totalBoron} kg</td>
                          <td className="p-3 sm:p-4 text-right font-mono font-semibold">৳ {costBoron}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  
                  {/* Totals highlight row */}
                  <div className="bg-[#FDF9F0] p-4 border-t border-[#E5E0D5] flex items-center justify-between text-xs sm:text-sm font-bold text-[#2D2A26]">
                    <span>{lang === 'en' ? 'COMBINED SECURED SHOPPING BUDGET:' : 'মোট সার কেনাকাটা বাজেট:'}</span>
                    <span className="text-md sm:text-lg font-black text-[#2D4F1E] font-mono">৳ {totalShopCost} BDT</span>
                  </div>
                </div>

                <p className="text-[10px] text-slate-400 font-mono italic">
                  * Pricing values are based on the latest subsided rate guidelines (Urea ৳16, TSP ৳22, MoP ৳20 per kg baseline).
                </p>
              </div>

              {/* TIMING split instructions */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-[#D4A373] uppercase tracking-wider font-mono">
                  {lang === 'en' ? 'DOSE TIMING & SPLITTING RULES' : 'সার কিস্তি ও প্রয়োগের নিয়মাবলী'}
                </h4>
                <div className="space-y-2">
                  {(lang === 'en' ? selectedPlan.fertilizerSchedule.applicationSplits : selectedPlan.fertilizerSchedule.bengaliSplits).map((split, idx) => (
                    <div key={idx} className="flex gap-3 bg-[#F9F7F2] p-3 rounded-xl border border-[#E5E0D5] text-[#5C5852] text-xs sm:text-sm items-start leading-relaxed">
                      <div className="bg-[#2D4F1E] text-[#D4A373] rounded-full font-bold font-mono h-5 w-5 shrink-0 flex items-center justify-center text-xs mt-0.5">
                        {idx + 1}
                      </div>
                      <p>{split}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB C: Pest Diagnostics */}
          {activeTab === 'C' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-[#E5E0D5] pb-4">
                <h3 className="text-lg sm:text-xl font-bold font-serif italic text-[#2D4F1E] flex items-center gap-2">
                  <Bug className="text-[#2D4F1E] w-5.5 h-5.5" />
                  <span>{lang === 'en' ? 'Pest & Disease Diagnostic Guard' : 'রোগ ও বালাই প্রতিষেধক গাইড'}</span>
                </h3>
                <p className="text-[#5C5852] text-xs mt-1">
                  {lang === 'en'
                    ? 'Identified core regional pathogens and approved treatments mapped within localized trade inventories.'
                    : 'আপনার উপজেলার এই মওসুমের সবচেয়ে মারাত্মক ঝুঁকি সৃষ্টিকারী বালাইসমূহ এবং সরকারের অনুমোদিত প্রতিষেধকের বিবরণ।'}
                </p>
              </div>

              {/* Core biological threats list */}
              <div className="space-y-5">
                {selectedPlan.threats.map((threat, idx) => (
                  <div key={threat.name} className="border border-[#E5E0D5] rounded-2xl p-5 shadow-sm space-y-4">
                    {/* Header info */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E0D5] pb-3">
                      <div>
                        <span className="text-[10px] font-bold font-mono text-red-700 uppercase bg-red-100/50 px-2 py-0.5 rounded">
                          {lang === 'en' ? 'CRITICAL VECTOR' : 'ঝুঁকি ক্যাটাগরি'}
                        </span>
                        <h4 className="text-lg font-bold font-serif text-[#2D2A26] mt-1 leading-none">
                          {lang === 'en' ? threat.name : threat.bengaliName}
                        </h4>
                      </div>

                      <div className="bg-[#F5F2ED] border border-[#E5E0D5] rounded-xl px-3 py-1.5 self-start sm:self-auto text-xs font-mono">
                        <span className="text-[10px] uppercase text-[#5C5852] font-bold block leading-none">
                          {lang === 'en' ? 'ECONOMIC THRESHOLD' : 'ক্ষতির অর্থনৈতিক সীমা'}
                        </span>
                        <span className="text-[#2D2A26] font-bold block pt-1">
                          {lang === 'en' ? threat.economicThreshold : threat.bengaliThreshold}
                        </span>
                      </div>
                    </div>

                    {/* Damage description & remedy matrix */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-[#D4A373] font-bold uppercase block">
                          {lang === 'en' ? 'Symptom & Damage Pattern' : 'লক্ষণ ও ক্ষতির ধরন'}
                        </span>
                        <p className="text-[#5C5852] leading-relaxed">
                          {lang === 'en' ? threat.damageType : threat.bengaliDamageType}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-[#D4A373] font-bold uppercase block">
                          {lang === 'en' ? 'Cultural Protection' : 'পরিবেশবান্ধব প্রতিরোধ মূলক ব্যবস্থা'}
                        </span>
                        <p className="text-[#5C5852] leading-relaxed">
                          {lang === 'en' ? threat.remediation : threat.bengaliRemediation}
                        </p>
                      </div>
                    </div>

                    {/* Technical Approved Chemistry Cabinet Table */}
                    <div className="bg-[#FDF9F0] rounded-xl p-4 border border-[#E5E0D5]/60 flex items-start gap-3.5">
                      <div className="bg-[#D4A373]/20 text-[#2D4F1E] p-2 rounded-xl text-md shrink-0 font-bold">
                        💊
                      </div>
                      <div className="text-xs sm:text-sm">
                        <p className="font-bold text-[#D4A373] uppercase tracking-wide text-[10px] font-mono">
                          {lang === 'en' ? 'APPROVED COMMERCIAL CHEMISTRY SOLUTION' : 'অনুমোদিত বালাইনাশক ও স্প্রে নির্দেশনা'}
                        </p>
                        <p className="text-[#2D2A26] font-bold pt-1">
                          {lang === 'en' ? 'Approved Trade Names: ' : 'বাংলাদেশী বাণিজ্যিক নাম: '} {threat.tradeNames}
                        </p>
                        <p className="text-[#2D4F1E] font-bold text-xs mt-1.5 font-mono">
                          {lang === 'en' ? 'Exact Dosage: ' : 'সঠিক স্প্রে মাত্রা: '} {lang === 'en' ? threat.dosage : threat.bengaliDosage}
                        </p>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

              {/* Bio controls hint */}
              <div className="bg-[#F5F2ED] rounded-2xl p-5 border border-[#E5E0D5] flex items-center gap-3">
                <Sparkles className="text-[#2D4F1E] w-5 h-5 shrink-0" />
                <p className="text-xs text-[#5C5852] leading-relaxed">
                  {lang === 'en' 
                    ? 'IPM (Integrated Pest Management) recommendation: Hang light trap sacks around the paddy crops boundary at night. This naturally kills stem borer moths avoiding unnecessary insecticide costs.' 
                    : 'আইপিএম (সমন্বিত বালাই দমন) পরামর্শ: জমিতে পাখির বসার জন্য ডাল বা পার্চিং পদ্ধতি ব্যবহার করুন। এটি কীটনাশকের প্রয়োজনীয়তা ৩০% এবং আপনার উৎপাদন অবচয় কমিয়ে দেয়।'}
                </p>
              </div>

            </div>
          )}

          {/* TAB D: Ecosystem safeguards, custom warnings and charts */}
          {activeTab === 'D' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-[#E5E0D5] pb-4">
                <h3 className="text-lg sm:text-xl font-bold font-serif italic text-[#2D4F1E] flex items-center gap-2">
                  <AlertTriangle className="text-[#2D4F1E] w-5.5 h-5.5" />
                  <span>{lang === 'en' ? 'Financial Loss Insurance & Alerts' : 'আর্থিক ঝুঁকি ও দুর্যোগ এলার্ট'}</span>
                </h3>
                <p className="text-[#5C5852] text-xs mt-1">
                  {lang === 'en'
                    ? 'Tailored climate directives protect your crops from sudden localized ecosystem emergencies.'
                    : 'উত্তরাঞ্চল, হাওর এবং দক্ষিণাঞ্চল উপকূলীয় এলাকায় আকস্মিক প্রাকৃতিক ও দুর্যোগের ক্ষয়-ক্ষতি প্রশমনের কৌশল।'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Visual Segment Chart representing budgets */}
                <div className="border border-[#E5E0D5] rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-[#D4A373] uppercase tracking-wider font-mono">
                      {lang === 'en' ? 'Projected Budget Expenditure' : 'বাজেট খরচের খতিয়ান বিবরণী'}
                    </h4>
                    <p className="text-[11px] text-[#5C5852] mt-1 leading-normal">
                      {lang === 'en'
                        ? 'Distribution of total budget matching seeds, actual fertilizers, labor allocations, crop treatments, and safety cushions.'
                        : 'বীজ, সারের সঠিক ডোজ, শ্রমিক মজুরি এবং বালাইনাশক সহ মোট বাজেটের সুষম বিভাজন।'}
                    </p>
                  </div>

                  {/* Recharts Pie Chart */}
                  <div className="h-48 sm:h-52 w-full flex items-center justify-center font-sans">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: lang === 'en' ? 'Certified Seeds' : 'সার্টিফিকেট বীজ', value: seedsCostEst, color: '#2D4F1E' },
                            { name: lang === 'en' ? 'Fertilizers' : 'সার সামগ্রী', value: fertilizerCostEst, color: '#D4A373' },
                            { name: lang === 'en' ? 'Labor' : 'শ্রমিক মজুরি', value: laborCostEst, color: '#3A6328' },
                            { name: lang === 'en' ? 'Pest Protection' : 'বালাই নাশক', value: pestCostEst, color: '#E05A47' },
                            { name: lang === 'en' ? 'Buffer/Unspent' : 'বাজেট কুশন', value: remainingBudget, color: '#E5E0D5' },
                          ].filter(item => item.value > 0)}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={65}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {[
                            { color: '#2D4F1E' },
                            { color: '#D4A373' },
                            { color: '#3A6328' },
                            { color: '#E05A47' },
                            { color: '#E5E0D5' },
                          ].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: any) => [`৳ ${value} BDT`, '']}
                          contentStyle={{
                            backgroundColor: '#FDF9F0',
                            border: '1px solid #E5E0D5',
                            borderRadius: '12px',
                            fontSize: '11px',
                            color: '#2D2A26'
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Legends & estimates count */}
                  <div className="space-y-1.5 text-[11px] sm:text-xs">
                    <div className="flex justify-between items-center bg-[#F9F7F2] p-2 rounded text-[#5C5852] border border-[#E5E0D5]/40">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-[#2D4F1E] block" />
                        {lang === 'en' ? `Certified Seeds (${pcSeeds}%):` : `অনুমোদিত বীজ (${pcSeeds}%):`}
                      </span>
                      <span className="font-bold text-[#2D2A26]">৳ {seedsCostEst} BDT</span>
                    </div>

                    <div className="flex justify-between items-center bg-[#F9F7F2] p-2 rounded text-[#5C5852] border border-[#E5E0D5]/40">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-[#D4A373] block" />
                        {lang === 'en' ? `Fertilizer purchases (${pcFert}%):` : `প্রয়োজনীয় সারসমূহ (${pcFert}%):`}
                      </span>
                      <span className="font-bold text-[#2D2A26]">৳ {fertilizerCostEst} BDT</span>
                    </div>

                    <div className="flex justify-between items-center bg-[#F9F7F2] p-2 rounded text-[#5C5852] border border-[#E5E0D5]/40">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-[#3A6328] block" />
                        {lang === 'en' ? `Labor Allocation (${pcLabor}%):` : `শ্রমিক মজুরি বরাদ্দ (${pcLabor}%):`}
                      </span>
                      <span className="font-bold text-[#2D2A26]">৳ {laborCostEst} BDT</span>
                    </div>

                    <div className="flex justify-between items-center bg-[#F9F7F2] p-2 rounded text-[#5C5852] border border-[#E5E0D5]/40">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-[#E05A47] block" />
                        {lang === 'en' ? `Pest Protective Spray (${pcPest}%):` : `বালাই প্রতিষেধক ও স্প্রে (${pcPest}%):`}
                      </span>
                      <span className="font-bold text-[#2D2A26]">৳ {pestCostEst} BDT</span>
                    </div>

                    <div className="flex justify-between items-center bg-[#F9F7F2] p-2 rounded text-[#5C5852] border border-[#E5E0D5]/40">
                      <span className="flex items-center gap-1.5 text-slate-400">
                        <span className="w-2.5 h-2.5 rounded bg-[#E5E0D5] block" />
                        {lang === 'en' ? `Remaining Cushion (${pcSaved}%):` : `বাজেট কুশন / অবশিষ্ট জমতি (${pcSaved}%):`}
                      </span>
                      <span className="font-bold text-[#2D2A26]">৳ {remainingBudget} BDT</span>
                    </div>
                  </div>
                </div>

                {/* Market price and harvest timing advice */}
                <div className="border border-[#E5E0D5] rounded-2xl p-5 space-y-4 justify-between flex flex-col shadow-sm">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-[#D4A373] uppercase tracking-wider font-mono">
                      {lang === 'en' ? 'Peak Market Protection' : 'বাজার দর ওঠানামা ও প্রটেকশন'}
                    </h4>
                    <p className="text-[#5C5852] text-xs sm:text-sm leading-relaxed">
                      {lang === 'en' ? selectedPlan.marketAdvice : selectedPlan.bengaliMarketAdvice}
                    </p>
                  </div>

                  {/* Profit projections card */}
                  <div className="bg-[#2D4F1E] text-white rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-[#E5E0D5] block font-bold leading-none font-mono">
                        {lang === 'en' ? 'YIELD FORECAST' : 'সম্ভাব্য গড় ফলন'}
                      </span>
                      <span className="text-lg font-extrabold text-[#D4A373] leading-none block mt-1.5 font-mono">
                        {selectedPlan.yieldEstimate} <span className="text-xs font-bold text-white">kg / dec</span>
                      </span>
                    </div>

                    <div className="border-l border-[#3A6328] pl-4">
                      <span className="text-[9px] uppercase tracking-wider text-[#E5E0D5] block font-bold leading-none font-mono">
                        {lang === 'en' ? 'REVENUE / DEC' : 'সম্ভাব্য শতাংশ আয়'}
                      </span>
                      <span className="text-lg font-extrabold text-white leading-none block mt-1.5 font-mono">
                        ৳ {selectedPlan.grossIncomeEstimate}
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Dynamic Regional warnings warnings */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-[#D4A373] uppercase tracking-wider font-mono">
                  {lang === 'en' ? 'CUSTOM ENVIRONMENT WARNING CONSTRAINTS' : 'এলাকাভিত্তিক বিশেষ কৃষি পরামর্শ ও সর্তকতা'}
                </h4>
                <div className="space-y-2">
                  {(lang === 'en' ? selectedPlan.warnings : selectedPlan.bengaliWarnings).map((warn, index) => (
                    <div key={index} className="bg-amber-50 text-[#5C5852] p-4 rounded-xl border border-amber-200/50 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <p className="font-semibold">{warn}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
