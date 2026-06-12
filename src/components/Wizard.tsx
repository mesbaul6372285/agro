import React, { useState } from 'react';
import { bangladeshDistricts } from '../data/agriData';
import { MapPin, LayoutGrid, Coins, Activity, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

interface WizardProps {
  lang: 'en' | 'bn';
  formData: {
    district: string;
    upazila: string;
    landType: string;
    waterAccess: string;
    area: number;
    areaUnit: 'decimal' | 'bigha';
    budget: number;
    hasSoilTest: boolean;
    pH: number;
    om: number;
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  onGeneratePlan: () => void;
}

export function Wizard({ lang, formData, setFormData, onGeneratePlan }: WizardProps) {
  const [step, setStep] = useState(1);

  // Filter available upazilas based on chosen district
  const selectedDistrictObj = bangladeshDistricts.find(d => d.name === formData.district);
  const upazilaList = selectedDistrictObj ? selectedDistrictObj.upazilas : [];

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const defaultUpazila = bangladeshDistricts.find(d => d.name === e.target.value)?.upazilas[0] || '';
    setFormData((prev: any) => ({
      ...prev,
      district: e.target.value,
      upazila: defaultUpazila
    }));
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value
    }));
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const stepsMeta = [
    { num: 1, label: lang === 'en' ? 'Location' : 'ঠিকানা', icon: MapPin },
    { num: 2, label: lang === 'en' ? 'Land & Water' : 'জমি ও জল', icon: LayoutGrid },
    { num: 3, label: lang === 'en' ? 'Scale & Money' : 'বাজেট ও আয়তন', icon: Coins },
    { num: 4, label: lang === 'en' ? 'Soil Card' : 'মাটি কার্ড', icon: Activity }
  ];

  return (
    <div className="bg-white rounded-[32px] shadow-sm border border-[#E5E0D5] overflow-hidden max-w-2xl w-full mx-auto transition-transform duration-300">
      
      {/* Wizard Progress Stepper Header */}
      <div className="bg-[#2D4F1E] text-white p-6 pb-8 text-center relative border-b border-[#4C7C35]">
        <div className="flex items-center justify-between max-w-md mx-auto relative z-10">
          {stepsMeta.map((s, index) => {
            const Icon = s.icon;
            const isActive = step >= s.num;
            const isCurrent = step === s.num;

            return (
              <div key={s.num} className="flex flex-col items-center flex-1 relative">
                {/* Connector line */}
                {index > 0 && (
                  <div className={`absolute right-[50%] top-4 h-[2px] w-[130px] -translate-y-[1px] -z-10 transition duration-300 ${
                    step >= s.num ? 'bg-[#D4A373]' : 'bg-[#3A6328]'
                  }`} />
                )}

                <button
                  type="button"
                  onClick={() => setStep(s.num)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition duration-300 ${
                    isCurrent 
                      ? 'bg-[#D4A373] text-white ring-4 ring-[#D4A373]/30' 
                      : isActive 
                        ? 'bg-[#3A6328] text-white' 
                        : 'bg-[#2D4F1E] text-[#D4A373] opacity-60 border border-[#3A6328]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </button>
                <span className={`text-[10px] mt-1 font-sans font-bold tracking-wide ${isCurrent ? 'text-[#D4A373] font-bold' : 'text-white/85'}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 bg-white px-4 py-1.5 rounded-full shadow border border-[#E5E0D5] flex items-center gap-1.5 text-xs text-[#2D4F1E] font-bold">
          <span className="text-[10px] opacity-75 font-mono">STEP &bull; {step} of 4</span>
        </div>
      </div>

      {/* Form Content container */}
      <div className="p-6 pt-10 sm:p-8 space-y-6">

        {/* STEP 1: District and Upazila coordinates */}
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold font-serif italic text-[#2D4F1E]">
                {lang === 'en' ? 'Where is your farm located?' : 'আপনার কৃষিজমি কোথায় অবস্থিত?'}
              </h3>
              <p className="text-xs text-[#5C5852] pt-0.5">
                {lang === 'en' 
                  ? 'We use this to identify regional Agro-Ecological Zones (AEZ), flash flood hazards, and coastal saline zones.' 
                  : 'আমরা এটি আপনার অঞ্চলের এগ্রো-ইকোলজিকাল জোন (AEZ), আকস্মিক বন্যা এবং উপকূলীয় লবণাক্ত জোন নির্ধারণে ব্যবহার করি।'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* District Selector */}
              <div>
                <label className="block text-xs font-bold text-[#2D2A26] uppercase tracking-wider mb-1.5">
                  {lang === 'en' ? 'District / জেলা *' : 'জেলা নির্বাচন করুন *'}
                </label>
                <select
                  value={formData.district}
                  onChange={handleDistrictChange}
                  className="w-full bg-[#F5F2ED] hover:bg-[#E5E0D5]/50 border border-[#E5E0D5] focus:border-[#D4A373] focus:bg-white text-[#2D2A26] rounded-xl px-4 py-3 text-sm font-medium transition focus:ring-4 focus:ring-[#D4A373]/10 outline-none"
                >
                  {bangladeshDistricts.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name} ({d.division})
                    </option>
                  ))}
                </select>
              </div>

              {/* Upazila Selector */}
              <div>
                <label className="block text-xs font-bold text-[#2D2A26] uppercase tracking-wider mb-1.5">
                  {lang === 'en' ? 'Upazila / উপজেলা *' : 'উপজেলা নির্বাচন করুন *'}
                </label>
                <select
                  value={formData.upazila}
                  onChange={(e) => handleInputChange('upazila', e.target.value)}
                  className="w-full bg-[#F5F2ED] hover:bg-[#E5E0D5]/50 border border-[#E5E0D5] focus:border-[#D4A373] focus:bg-white text-[#2D2A26] rounded-xl px-4 py-3 text-sm font-medium transition focus:ring-4 focus:ring-[#D4A373]/10 outline-none"
                >
                  {upazilaList.map((up) => (
                    <option key={up} value={up}>
                      {up}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Micro warning indicator as they choose target districts */}
            {selectedDistrictObj && (
              <div className="bg-[#F9F7F2] border border-dashed border-[#D4A373] rounded-2xl p-3.5 flex items-start gap-2.5 mt-2">
                <div className="bg-[#D4A373] p-1.5 rounded-lg text-white font-bold font-mono text-[10px]">
                  AEZ {selectedDistrictObj.defaultAEZ}
                </div>
                <div>
                  <span className="text-xs font-bold text-[#2D2A26] block">
                    {selectedDistrictObj.soil.aezName}
                  </span>
                  <span className="text-[10px] text-[#5C5852] block leading-relaxed mt-0.5">
                    {lang === 'en' 
                      ? 'Inundation hazards and crop blocks are automatically resolved for this region.' 
                      : 'এই অঞ্চলের জন্য জলপ্লাবন ও মাটির প্রতিবন্ধকতা স্বয়ংক্রিয়ভাবে সমাধান করা হয়েছে।'}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Land inundation categories and irrigation support */}
        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold font-serif italic text-[#2D4F1E]">
                {lang === 'en' ? 'Land & Water Attributes' : 'জমি ও জলসেচের বিবরণ'}
              </h3>
              <p className="text-xs text-[#5C5852] pt-0.5">
                {lang === 'en'
                  ? 'Land types control monsoon depth levels (F0-F4) while water options determine seasonal viability.'
                  : 'জমির ধরণ বর্ষার প্লাবন গভীরতা (F0-F4) নিয়ন্ত্রণ করে এবং জলের ধরন ফসলের স্থায়িত্ব নির্ধারণ করে।'}
              </p>
            </div>

            {/* Land Type Selection */}
            <div>
              <label className="block text-xs font-bold text-[#2D2A26] uppercase tracking-wider mb-2">
                {lang === 'en' ? 'Land Type (Inundation Level) *' : 'জমির ধরন (প্লাবন স্তর) *'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'Highland', en: 'Highland (Never floods / F0)', bn: 'উঁচু জমি (বন্যাপ্লাবিত হয় না / F0)' },
                  { id: 'Medium Highland', en: 'Medium Highland (Floods knee-depth / F1)', bn: 'মাঝারি উঁচু জমি (হাঁটু অবধি পানি / F1)' },
                  { id: 'Medium Lowland', en: 'Medium Lowland (Floods waist-depth / F2)', bn: 'মাঝারি নিচু জমি (কোমর সমান পানি / F2)' },
                  { id: 'Lowland', en: 'Lowland (Deep water during monsoon / F3)', bn: 'নিচু জমি (বর্ষায় গভীর পানি / F3)' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleInputChange('landType', item.id)}
                    className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition duration-200 outline-none flex items-center justify-between ${
                      formData.landType === item.id
                        ? 'border-[#D4A373] bg-[#FDF9F0] text-[#2D2A26] ring-2 ring-[#D4A373]/10'
                        : 'border-[#E5E0D5] bg-white hover:bg-[#F5F2ED]/50 text-[#5C5852]'
                    }`}
                  >
                    <span>{lang === 'en' ? item.en : item.bn}</span>
                    {formData.landType === item.id && (
                      <CheckCircle className="w-4 h-4 text-[#D4A373]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Water Source and Access Selection */}
            <div>
              <label className="block text-xs font-bold text-[#2D2A26] uppercase tracking-wider mb-2">
                {lang === 'en' ? 'Water Access Profile *' : 'জলের উৎস ও সুবিধা *'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'Irrigated', en: 'Fully Irrigated', bn: 'সেচ নিয়ন্ত্রিত' },
                  { id: 'Rain-fed', en: 'Rain-fed Only', bn: 'শুধু বৃষ্টি নির্ভর' },
                  { id: 'Tidal', en: 'Coastal/Tidal', bn: 'উপকূলীয় চরাঞ্চল' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleInputChange('waterAccess', item.id)}
                    className={`p-3 rounded-lg border text-center text-xs font-bold transition duration-200 outline-none ${
                      formData.waterAccess === item.id
                        ? 'border-[#D4A373] bg-[#FDF9F0] text-[#2D2A26] ring-2 ring-[#D4A373]/10'
                        : 'border-[#E5E0D5] bg-white hover:bg-[#F5F2ED]/50 text-[#5C5852]'
                    }`}
                  >
                    <span className="block">{lang === 'en' ? item.en : item.bn}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Scale area and BDT cash parameters */}
        {step === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold font-serif italic text-[#2D4F1E]">
                {lang === 'en' ? 'Field Area & Cycle Budget' : 'জমির পরিমাপ ও টাকা বরাদ্দ'}
              </h3>
              <p className="text-xs text-[#5C5852] pt-0.5">
                {lang === 'en'
                  ? 'We compute fertilizer metrics scaling up to exact decimals, blocking seed suggestions exceeding budget.'
                  : 'আমরা শতাংশ অনুযায়ী সারের হিসাব মেলাই এবং বাজেটের অতিরিক্ত ব্যয়ের বীজসমূহ পরিসীমা থেকে অপসারণ করি।'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Total Cultivable Area Input with Dropdown units */}
              <div>
                <label className="block text-xs font-bold text-[#2D2A26] uppercase tracking-wider mb-1.5">
                  {lang === 'en' ? 'Total Field Area *' : 'মোট জমির পরিমাপ *'}
                </label>
                <div className="flex rounded-xl overflow-hidden border border-[#E5E0D5] focus-within:ring-4 focus-within:ring-[#D4A373]/10 focus-within:border-[#D4A373] bg-[#F5F2ED]">
                  <input
                    type="number"
                    min="1"
                    value={formData.area}
                    onChange={(e) => handleInputChange('area', parseFloat(e.target.value) || 0)}
                    className="w-full bg-transparent px-4 py-3 text-sm font-medium outline-none text-[#2D2A26]"
                    placeholder="e.g. 5"
                  />
                  <select
                    value={formData.areaUnit}
                    onChange={(e) => handleInputChange('areaUnit', e.target.value)}
                    className="bg-[#E5E0D5] text-[#2D2A26] text-xs font-bold px-3 py-3 outline-none border-l border-[#E5E0D5] cursor-pointer"
                  >
                    <option value="decimal">{lang === 'en' ? 'Decimal (শতাংশ)' : 'শতাংশ'}</option>
                    <option value="bigha">{lang === 'en' ? 'Bigha (বিঘা)' : 'বিঘা'}</option>
                  </select>
                </div>
                {formData.areaUnit === 'bigha' && (
                  <span className="text-[10px] text-[#5C5852] font-mono block mt-1">
                    &bull; {formData.area} Bigha = {formData.area * 33} Decimals (শতাংশ) baseline conversion.
                  </span>
                )}
              </div>

              {/* Total Available cash BDT budget */}
              <div>
                <label className="block text-xs font-bold text-[#2D2A26] uppercase tracking-wider mb-1.5">
                  {lang === 'en' ? 'Cycle Budget (BDT / টাকা) *' : 'মোট বাজেট (টাকা) *'}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5C5852] font-bold text-sm">৳</span>
                  <input
                    type="number"
                    min="1000"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#F5F2ED] hover:bg-[#E5E0D5]/40 border border-[#E5E0D5] focus:border-[#D4A373] focus:bg-white text-[#2D2A26] rounded-xl pl-8 pr-4 py-3 text-sm font-medium transition focus:ring-4 focus:ring-[#D4A373]/10 outline-none"
                    placeholder="e.g. 10000"
                  />
                </div>
                <span className="text-[10px] text-[#5C5852] font-mono block mt-1">
                  &bull; Limit: ৳ {Math.round(formData.budget / (formData.areaUnit === 'bigha' ? formData.area * 33 : formData.area || 1))} BDT per Decimal.
                </span>
              </div>

            </div>
          </div>
        )}

        {/* STEP 4: Optional Soil Test card variables */}
        {step === 4 && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold font-serif italic text-[#2D4F1E]">
                {lang === 'en' ? 'Do you have a Soil Test Card?' : 'আপনার কি মৃত্তিকা স্বাস্থ্য কার্ড আছে?'}
              </h3>
              <p className="text-xs text-[#5C5852] pt-0.5">
                {lang === 'en'
                  ? 'If skipped, Agrobangla Krishi Engine automatically applies official average baseline norms for your selected Upazila.'
                  : 'এড়িয়ে গেলে, মৃত্তিকা গবেষণা ইনস্টিটিউট নির্দেশিত গড় উপাত্তসমূহ স্বয়ংক্রিয়ভাবে আপনার উপজেলার জন্য প্রয়োগ হবে।'}
              </p>
            </div>

            {/* Toggle Switch */}
            <div className="flex items-center gap-3 bg-[#F9F7F2] p-3.5 rounded-xl border border-[#E5E0D5]">
              <button
                type="button"
                onClick={() => handleInputChange('hasSoilTest', !formData.hasSoilTest)}
                className={`w-12 h-6 flex items-center rounded-full p-0.5 transition-colors duration-300 outline-none ${
                  formData.hasSoilTest ? 'bg-[#2D4F1E]' : 'bg-[#E5E0D5]'
                }`}
              >
                <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${
                  formData.hasSoilTest ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
              <span className="text-xs font-bold text-[#2D2A26]">
                {formData.hasSoilTest 
                  ? (lang === 'en' ? 'Yes, I have custom measurements' : 'হ্যাঁ, আমার কাছে মৃত্তিকা পরিমাপপত্র আছে')
                  : (lang === 'en' ? 'No, use regional defaults (Skip)' : 'না, গড় মান ব্যবহার করুন (এড়িয়ে যান)')}
              </span>
            </div>

            {/* Expandable soil parameters input */}
            {formData.hasSoilTest && (
              <div className="bg-[#FDF9F0] p-4 rounded-2xl border border-dashed border-[#D4A373] grid grid-cols-2 gap-4 animate-fadeIn">
                {/* pH level */}
                <div>
                  <label className="block text-xs font-bold text-[#2D4F1E] uppercase tracking-wider mb-1">
                    {lang === 'en' ? 'Measured pH Level (4.0–9.5)' : 'মাটির পিএইচ মান (৪.০–৯.৫)'}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="4"
                    max="10"
                    value={formData.pH}
                    onChange={(e) => handleInputChange('pH', parseFloat(e.target.value) || 6.5)}
                    className="w-full bg-white border border-[#E5E0D5] focus:border-[#D4A373] text-[#2D2A26] rounded-lg px-3 py-2 text-sm font-medium outline-none"
                  />
                  {formData.pH < 5.2 && (
                    <span className="text-[9px] font-bold text-[#FF4D4D] mt-0.5 block">
                      &bull; {lang === 'en' ? 'Highly Acidic' : 'অত্যধিক অম্লীয় মাটি'}
                    </span>
                  )}
                </div>

                {/* Organic weight */}
                <div>
                  <label className="block text-xs font-bold text-[#2D4F1E] uppercase tracking-wider mb-1">
                    {lang === 'en' ? 'Organic Matter % (OM)' : 'জৈব পদার্থ শতকরা হার (%)'}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formData.om}
                    onChange={(e) => handleInputChange('om', parseFloat(e.target.value) || 1.5)}
                    className="w-full bg-white border border-[#E5E0D5] focus:border-[#D4A373] text-[#2D2A26] rounded-lg px-3 py-2 text-sm font-medium outline-none"
                  />
                  {formData.om < 1.0 && (
                    <span className="text-[9px] font-bold text-[#D4A373] mt-0.5 block">
                      &bull; {lang === 'en' ? 'Critical Deficit' : 'জৈব ঘাটতি জোন'}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Button Controls Section */}
      <div className="bg-[#F5F2ED] border-t border-[#E5E0D5] p-4 sm:p-6 flex items-center justify-between">
        <button
          type="button"
          onClick={prevStep}
          disabled={step === 1}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#5C5852] hover:bg-[#E5E0D5]/20 transition duration-200 disabled:opacity-40 select-none outline-none cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'en' ? 'Back' : 'পূর্ববর্তী'}</span>
        </button>

        {step < 4 ? (
          <button
            type="button"
            onClick={nextStep}
            className="flex items-center gap-1.5 bg-[#2D4F1E] hover:opacity-90 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white transition duration-200 shadow-sm border border-[#3A6328] outline-none cursor-pointer"
          >
            <span>{lang === 'en' ? 'Continue' : 'পরবর্তী ধাপ'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onGeneratePlan}
            className="flex items-center gap-1.5 bg-[#D4A373] hover:opacity-90 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black text-white transition duration-200 shadow-md border border-[#c39263] uppercase tracking-wide cursor-pointer outline-none"
          >
            <span>{lang === 'en' ? 'Generate Plan' : 'পরিকল্পনা তৈরি করুন'}</span>
            <CheckCircle className="w-4.5 h-4.5" />
          </button>
        )}
      </div>

    </div>
  );
}
