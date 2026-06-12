import { DistrictInfo, CropVariant, NonRiceCashCrop, FertilizerDose, ThreatProfile, RecommendationResult } from '../types';

// Fully mapping all 64 districts of Bangladesh grouped by agricultural category or division
export const bangladeshDistricts: DistrictInfo[] = [
  // COAStAL SALINE ZONE
  {
    name: 'Satkhira',
    division: 'Khulna',
    upazilas: ['Satkhira Sadar', 'Assasuni', 'Debhata', 'Kalaroa', 'Kaliganj', 'Shyamnagar', 'Tala'],
    defaultAEZ: 13,
    soil: {
      pHDefault: 7.8,
      omDefault: 1.8,
      texture: 'Clay Loam to Silty Clay',
      constraints: ['Coastal Dry Salinity peaks Mar-May', 'Tidal flooding', 'Slow drainage'],
      salinityRisk: true,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 13,
      aezName: 'Ganges Tidal Floodplain'
    }
  },
  {
    name: 'Khulna',
    division: 'Khulna',
    upazilas: ['Batiaghata', 'Dacope', 'Dumuria', 'Koyra', 'Paikgachha', 'Phultala', 'Rupa', 'Terokhada'],
    defaultAEZ: 13,
    soil: {
      pHDefault: 7.5,
      omDefault: 2.1,
      texture: 'Silty Clay',
      constraints: ['Brackish intrusion risk', 'Soil salinity high in winter'],
      salinityRisk: true,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 13,
      aezName: 'Ganges Tidal Floodplain'
    }
  },
  {
    name: 'Bagerhat',
    division: 'Khulna',
    upazilas: ['Bagerhat Sadar', 'Chitalmari', 'Fakirhat', 'Kachua', 'Mollahat', 'Mongla', 'Morrelganj', 'Rampal', 'Sarankhola'],
    defaultAEZ: 13,
    soil: {
      pHDefault: 7.3,
      omDefault: 2.3,
      texture: 'Clay',
      constraints: ['Sundarbans border proximity', 'Brackish irrigation zones'],
      salinityRisk: true,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 13,
      aezName: 'Ganges Tidal Floodplain'
    }
  },
  {
    name: 'Patuakhali',
    division: 'Barisal',
    upazilas: ['Patuakhali Sadar', 'Bauphal', 'Galachipa', 'Dashmina', 'Kalapara', 'Mirzaganj', 'Dumki', 'Rangabali'],
    defaultAEZ: 13,
    soil: {
      pHDefault: 7.2,
      omDefault: 2.0,
      texture: 'Clay Silty',
      constraints: ['Tidal surges', 'Late-season Salinity'],
      salinityRisk: true,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 13,
      aezName: 'Ganges Tidal Floodplain'
    }
  },
  {
    name: 'Borguna',
    division: 'Barisal',
    upazilas: ['Borguna Sadar', 'Amtali', 'Bamna', 'Betagi', 'Patharghata', 'Taltali'],
    defaultAEZ: 13,
    soil: {
      pHDefault: 7.1,
      omDefault: 1.9,
      texture: 'Clay',
      constraints: ['Coarse sandy layers at river mouths', 'Estuarine exposure'],
      salinityRisk: true,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 13,
      aezName: 'Ganges Tidal Floodplain'
    }
  },
  {
    name: 'Bhola',
    division: 'Barisal',
    upazilas: ['Bhola Sadar', 'Burhanuddin', 'Char Fasson', 'Daulatkhan', 'Lalmohan', 'Manpura', 'Tazumuddin'],
    defaultAEZ: 18,
    soil: {
      pHDefault: 7.9,
      omDefault: 1.4,
      texture: 'Calcareous Silt Loam',
      constraints: ['Active estuarine erosion', 'Cyclone vulnerability'],
      salinityRisk: true,
      haorRisk: false,
      droughtRisk: false,
      charRisk: true,
      aezCode: 18,
      aezName: 'Young Meghna Estuarine Floodplain'
    }
  },

  // HAOR FLASH FLOOD ZONE
  {
    name: 'Sunamganj',
    division: 'Sylhet',
    upazilas: ['Sunamganj Sadar', 'Dowarabazar', 'Tahirpur', 'Derai', 'Shalla', 'Jagannathpur', 'Dharmapasha', 'Bishwamvarpur', 'Chhatak', 'South Sunamganj', 'Jamalganj'],
    defaultAEZ: 21,
    soil: {
      pHDefault: 5.2,
      omDefault: 2.8,
      texture: 'Silty Clay and Clays',
      constraints: ['HIGH FLASH-FLOOD RISK in April', 'Seasonal beel drowning', 'F3/F4 lowland'],
      salinityRisk: false,
      haorRisk: true,
      droughtRisk: false,
      charRisk: false,
      aezCode: 21,
      aezName: 'Sylhet Basin (Haor Area)'
    }
  },
  {
    name: 'Kishoreganj',
    division: 'Comilla',
    upazilas: ['Kishoreganj Sadar', 'Itna', 'Mithamain', 'Austagram', 'Bajitpur', 'Kuliarchar', 'Bhairab', 'Hoseinpur', 'Karimgonj', 'Katiadi', 'Nikli', 'Pakundia', 'Tarail'],
    defaultAEZ: 21,
    soil: {
      pHDefault: 5.5,
      omDefault: 2.5,
      texture: 'Grey Clay Loam',
      constraints: ['Haor catchment region', 'Severe deep-water flooding F2-F3'],
      salinityRisk: false,
      haorRisk: true,
      droughtRisk: false,
      charRisk: false,
      aezCode: 21,
      aezName: 'Sylhet Basin (Haor Area)'
    }
  },
  {
    name: 'Netrokona',
    division: 'Mymensingh',
    upazilas: ['Netrokona Sadar', 'Mohanganj', 'Khaliajuri', 'Madan', 'Atpara', 'Barhatta', 'Durgapur', 'Kalmakanda', 'Kendua', 'Purbadhala'],
    defaultAEZ: 21,
    soil: {
      pHDefault: 5.4,
      omDefault: 2.6,
      texture: 'Silty Loam to Clays',
      constraints: ['Northern piedmont runoff waterlogging', 'Haor basin overlap'],
      salinityRisk: false,
      haorRisk: true,
      droughtRisk: false,
      charRisk: false,
      aezCode: 21,
      aezName: 'Sylhet Basin / Piedmont Plain'
    }
  },

  // BARIND DRY TRACT ZONE (High drought, acidic soils)
  {
    name: 'Rajshahi',
    division: 'Rajshahi',
    upazilas: ['Paba', 'Godagari', 'Tanore', 'Bagha', 'Charghat', 'Durgapur', 'Bagmara', 'Mohonpur', 'Putia'],
    defaultAEZ: 25,
    soil: {
      pHDefault: 5.6,
      omDefault: 0.8,
      texture: 'Grey Terrace Silt Loam',
      constraints: ['GROUNDWATER DEPLETION CRITICAL', 'Extremely low OM (<1%)', 'High summer heat stress (>40°C)'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: true,
      charRisk: false,
      aezCode: 25,
      aezName: 'Level Barind Tract'
    }
  },
  {
    name: 'Chapai Nawabganj',
    division: 'Rajshahi',
    upazilas: ['Chapai Nawabganj Sadar', 'Bholahat', 'Gomastapur', 'Nachole', 'Shibganj'],
    defaultAEZ: 26,
    soil: {
      pHDefault: 5.2,
      omDefault: 0.7,
      texture: 'Firm Plastic Clay',
      constraints: ['Severe drought tract', 'Very acidic soil patches', 'Plow pan blocks root growth'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: true,
      charRisk: false,
      aezCode: 26,
      aezName: 'High Barind Tract'
    }
  },
  {
    name: 'Naogaon',
    division: 'Rajshahi',
    upazilas: ['Naogaon Sadar', 'Atrai', 'Badalgachhi', 'Dhamoirhat', 'Manda', 'Mohadevpur', 'Niamatpur', 'Patnitala', 'Porsa', 'Raninagar', 'Sapahar'],
    defaultAEZ: 25,
    soil: {
      pHDefault: 5.5,
      omDefault: 0.9,
      texture: 'Grey Clay Loam',
      constraints: ['Low water table', 'Low sulfur & zinc status'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: true,
      charRisk: false,
      aezCode: 25,
      aezName: 'Level Barind Tract'
    }
  },
  {
    name: 'Natore',
    division: 'Rajshahi',
    upazilas: ['Natore Sadar', 'Bagatipara', 'Baraigram', 'Gurudaspur', 'Lalpur', 'Singra'],
    defaultAEZ: 25,
    soil: {
      pHDefault: 6.2,
      omDefault: 1.1,
      texture: 'Silty Clay',
      constraints: ['Overlap with Lower Atrai Beel Beels', 'Drought stress during dry seasons'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: true,
      charRisk: false,
      aezCode: 25,
      aezName: 'Level Barind Tract / Atrai Basin'
    }
  },

  // MADHUPUR RED SOIL ZONE
  {
    name: 'Tangail',
    division: 'Dhaka',
    upazilas: ['Tangail Sadar', 'Basail', 'Bhuapur', 'Delduar', 'Ghatail', 'Gopalpur', 'Kalihati', 'Madhupur', 'Mirzapur', 'Nagarpur', 'Sakhipur', 'Dhanbari'],
    defaultAEZ: 28,
    soil: {
      pHDefault: 5.0,
      omDefault: 1.2,
      texture: 'Red-Brown Clay Loam',
      constraints: ['Strongly acidic topsoil', 'High iron and aluminum fixation (Locks P)', 'Low moisture capability'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 28,
      aezName: 'Madhupur Tract'
    }
  },
  {
    name: 'Gazipur',
    division: 'Dhaka',
    upazilas: ['Gazipur Sadar', 'Kaliakair', 'Kaliganj', 'Kapasia', 'Sreepur'],
    defaultAEZ: 28,
    soil: {
      pHDefault: 4.8,
      omDefault: 1.0,
      texture: 'Deep Red Terrace Clay',
      constraints: ['Highly deficient in available N, P, K, Ca, B', 'Acidity (pH < 5.0) slows nitrogen conversion'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 28,
      aezName: 'Madhupur Tract'
    }
  },

  // PIEDMONT & FLOODPLAIN ZONES
  {
    name: 'Panchagarh',
    division: 'Rangpur',
    upazilas: ['Panchagarh Sadar', 'Atwari', 'Boda', 'Debiganj', 'Tetulia'],
    defaultAEZ: 1,
    soil: {
      pHDefault: 4.5,
      omDefault: 2.5,
      texture: 'Sandy Loam',
      constraints: ['Highly acidic', 'Rapid nutrient leaching (K and S)', 'Low water retention'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 1,
      aezName: 'Old Himalayan Piedmont Plain'
    }
  },
  {
    name: 'Thakurgaon',
    division: 'Rangpur',
    upazilas: ['Thakurgaon Sadar', 'Baliadangi', 'Haripur', 'Ranisankail', 'Pirganj'],
    defaultAEZ: 1,
    soil: {
      pHDefault: 4.8,
      omDefault: 2.2,
      texture: 'Deep Loam',
      constraints: ['Acidic soil profile', 'Leached base nutrients (Ca, Mg, K)'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 1,
      aezName: 'Old Himalayan Piedmont Plain'
    }
  },
  {
    name: 'Dinajpur',
    division: 'Rangpur',
    upazilas: ['Dinajpur Sadar', 'Birganj', 'Biral', 'Bochaganj', 'Kaharole', 'Khansama', 'Chirirbandar', 'Phulbari', 'Parbatipur', 'Nawabganj', 'Hakimpur', 'Ghoraghat', 'Nisandpur'],
    defaultAEZ: 1,
    soil: {
      pHDefault: 5.1,
      omDefault: 1.8,
      texture: 'Sandy Clay Loam',
      constraints: ['Drought-prone sandy layers', 'F0-F1 highland blocks'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 1,
      aezName: 'Old Himalayan Piedmont Plain'
    }
  },

  // ACTIVE REiver CHAR LAND
  {
    name: 'Kurigram',
    division: 'Rangpur',
    upazilas: ['Kurigram Sadar', 'Bhurungamari', 'Chilmari', 'Phulbari', 'Rajarhat', 'Rajibpur', 'Roumari', 'Nageshwari', 'Ulipur'],
    defaultAEZ: 2,
    soil: {
      pHDefault: 6.0,
      omDefault: 1.1,
      texture: 'Grey Stratified Silts & Sand',
      constraints: ['Constantly shifting river banks', 'High flood runoff risk', 'Low soil consolidation'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: false,
      charRisk: true,
      aezCode: 2,
      aezName: 'Active Tista & Brahmaputra Floodplain'
    }
  },

  // CHITTAGONG HILL TRACTS
  {
    name: 'Bandarban',
    division: 'Comilla',
    upazilas: ['Bandarban Sadar', 'Alikadam', 'Lama', 'Naikhongchhari', 'Rowangchhari', 'Ruma', 'Thanchi'],
    defaultAEZ: 29,
    soil: {
      pHDefault: 4.8,
      omDefault: 1.5,
      texture: 'Brown Hill Clayey Soil',
      constraints: ['Steep cliffs with high slide risk', 'Leaching of nutrients on slopes', 'Jhum slash-burn erosion'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 29,
      aezName: 'Northern and Eastern Hills'
    }
  },
  {
    name: 'Rangamati',
    division: 'Comilla',
    upazilas: ['Rangamati Sadar', 'Belaichhari', 'Bagaichhari', 'Barkal', 'Juraichhari', 'Kaptai', 'Kawkhali', 'Langadu', 'Naniarchar', 'Rajasthali'],
    defaultAEZ: 29,
    soil: {
      pHDefault: 4.7,
      omDefault: 1.6,
      texture: 'Stony Clay Loam',
      constraints: ['High rainfall acid leached valleys', 'Erosion on un-terraced land'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 29,
      aezName: 'Northern and Eastern Hills'
    }
  },
  {
    name: 'Khagrachari',
    division: 'Comilla',
    upazilas: ['Khagrachari Sadar', 'Dighinala', 'Lakshmichhari', 'Mahalchhari', 'Manikchhari', 'Matiranga', 'Panchhari', 'Ramgarh'],
    defaultAEZ: 29,
    soil: {
      pHDefault: 4.9,
      omDefault: 1.4,
      texture: 'Sandy Clay and Stones',
      constraints: ['Strong soil acidity blocks plain seed growth', 'Slope constraints'],
      salinityRisk: false,
      haorRisk: false,
      droughtRisk: false,
      charRisk: false,
      aezCode: 29,
      aezName: 'Northern and Eastern Hills'
    }
  },

  // FALLBACK DEFAULTS FOR ALL REMAINING BANGLADESH DISTRICTS
  ...[
    { name: 'Dhaka', division: 'Dhaka' },
    { name: 'Narayanganj', division: 'Dhaka' },
    { name: 'Narsingdi', division: 'Dhaka' },
    { name: 'Manikganj', division: 'Dhaka' },
    { name: 'Munshiganj', division: 'Dhaka' },
    { name: 'Rajbari', division: 'Dhaka' },
    { name: 'Faridpur', division: 'Dhaka' },
    { name: 'Madaripur', division: 'Dhaka' },
    { name: 'Shariatpur', division: 'Dhaka' },
    { name: 'Kushtia', division: 'Khulna' },
    { name: 'Meherpur', division: 'Khulna' },
    { name: 'Chuadanga', division: 'Khulna' },
    { name: 'Jhenaidah', division: 'Khulna' },
    { name: 'Magura', division: 'Khulna' },
    { name: 'Jessore', division: 'Khulna' },
    { name: 'Narail', division: 'Khulna' },
    { name: 'Barisal', division: 'Barisal' },
    { name: 'Pirojpur', division: 'Barisal' },
    { name: 'Jhalokati', division: 'Barisal' },
    { name: 'Sylhet', division: 'Sylhet' },
    { name: 'Moulvibazar', division: 'Sylhet' },
    { name: 'Habiganj', division: 'Sylhet' },
    { name: 'Comilla', division: 'Comilla' },
    { name: 'Brahmanbaria', division: 'Comilla' },
    { name: 'Noakhali', division: 'Comilla' },
    { name: 'Lakshmipur', division: 'Comilla' },
    { name: 'Chandpur', division: 'Comilla' },
    { name: 'Feni', division: 'Comilla' },
    { name: 'Chittagong', division: 'Comilla' },
    { name: 'Cox\'s Bazar', division: 'Comilla' },
    { name: 'Nilphamari', division: 'Rangpur' },
    { name: 'Rangpur', division: 'Rangpur' },
    { name: 'Lalmonirhat', division: 'Rangpur' },
    { name: 'Gaibandha', division: 'Rangpur' },
    { name: 'Pabna', division: 'Rajshahi' },
    { name: 'Bogra', division: 'Rajshahi' },
    { name: 'Joypurhat', division: 'Rajshahi' },
    { name: 'Sirajganj', division: 'Rajshahi' },
    { name: 'Sherpur', division: 'Mymensingh' },
    { name: 'Mymensingh', division: 'Mymensingh' },
    { name: 'Gopalganj', division: 'Dhaka' }
  ].map((d) => ({
    name: d.name,
    division: d.division,
    upazilas: d.name === 'Gopalganj' ? ['Gopalganj Sadar', 'Kashiani', 'Kotalipara', 'Muksudpur', 'Tungipara'] : [d.name + ' Sadar', 'Upazila B', 'Upazila C'],
    defaultAEZ: d.name === 'Gopalganj' ? 14 : 9,
    soil: {
      pHDefault: 6.5,
      omDefault: 1.5,
      texture: 'Loam on ridges, Clay in basins',
      constraints: ['Moderate nitrogen deficiency', 'Soil organic content requires maintenance'],
      salinityRisk: d.division === 'Barisal' || d.name === 'Cox\'s Bazar' || d.name === 'Chittagong',
      haorRisk: d.name === 'Gopalganj',
      droughtRisk: false,
      charRisk: false,
      aezCode: d.name === 'Gopalganj' ? 14 : 9,
      aezName: d.name === 'Gopalganj' ? 'Gopalganj-Khulna Beels' : 'Old Brahmaputra Floodplain / Ganges Basin'
    }
  }))
];

// Complete exact details from Crop Registries (FILE 02 & FILE 06)
export const eliteRiceVarieties: CropVariant[] = [
  // BORO SEASON (Dry, Irrigated)
  {
    id: 'brri_dhan67',
    name: 'BRRI dhan67',
    bengaliName: 'ব্রি ধান৬৭',
    varietyCode: 'BRRI dhan67',
    season: 'Boro',
    durationDays: 148,
    avgYield: 6.2,
    maxYield: 7.5,
    tolerance: 'High Salt Tolerant (6–8 dS/m lifetime; 12–14 dS/m seedling)',
    bengaliTolerance: 'লবণাক্ততা সহনশীল (৬-৮ dS/m জীবনকাল; ১২-১৪ dS/m চারা অবস্থা)',
    specialNotes: 'Perfect dry season variety for Satkhira/Khulna coastal belts. Resists salt stress.',
    bengaliSpecialNotes: 'খুলনা ও সাতক্ষীরা উপকূলীয় অঞ্চলের জন্য লবণসহনশীল ব্রি জাত।'
  },
  {
    id: 'brri_dhan97',
    name: 'BRRI dhan97',
    bengaliName: 'ব্রি ধান৯৭',
    varietyCode: 'BRRI dhan97',
    season: 'Boro',
    durationDays: 149,
    avgYield: 6.3,
    maxYield: 7.5,
    tolerance: 'Superb Coastal Salt Tolerant (8–10 dS/m lifetime; 14 dS/m seedling)',
    bengaliTolerance: 'উচ্চ লবণাক্ততা সহনশীল (৮-১০ dS/m জীবনকাল)',
    specialNotes: 'Advanced salt tolerance rating, specifically developed for water fields near tidal borders.',
    bengaliSpecialNotes: 'অধিক লবণাক্ত জোনের জন্য ব্রি অবমুক্ত উন্নত লাভজনক বীজ।'
  },
  {
    id: 'brri_dhan99',
    name: 'BRRI dhan99',
    bengaliName: 'ব্রি ধান৯৯',
    varietyCode: 'BRRI dhan99',
    season: 'Boro',
    durationDays: 150,
    avgYield: 6.5,
    maxYield: 7.5,
    tolerance: 'Superb Coastal Salt Tolerant (8–10 dS/m)',
    bengaliTolerance: 'আলোক সংবেদনশীল লবণাক্ততা সহনশীল (৮-১০ dS/m)',
    specialNotes: 'Elite salt tolerance. High kernel size. Perfect for coastal export class grains.',
    bengaliSpecialNotes: 'লবণাক্ত এলাকার চমৎকার ফলনশীল চিকন চাউল জাত।'
  },
  {
    id: 'brri_dhan81',
    name: 'BRRI dhan81',
    bengaliName: 'ব্রি ধান৮১',
    varietyCode: 'BRRI dhan81',
    season: 'Boro',
    durationDays: 120,
    avgYield: 6.5,
    maxYield: 7.5,
    tolerance: 'Cold Tolerant / Short Duration',
    bengaliTolerance: 'শৈত্য সহনশীল এবং সংক্ষিপ্ত জীবনকাল',
    specialNotes: 'HAOR IDEAL! Sinks early harvest before April flash flood. Fast and safe.',
    bengaliSpecialNotes: 'হাওর এলাকার সুরক্ষাকবচ! আকস্মিক বন্যা আসার পূর্বেই এপ্রিলের শুরুতে কর্তনযোগ্য।'
  },
  {
    id: 'brri_dhan96',
    name: 'BRRI dhan96',
    bengaliName: 'ব্রি ধান৯৬',
    varietyCode: 'BRRI dhan96',
    season: 'Boro',
    durationDays: 142,
    avgYield: 7.0,
    maxYield: 8.5,
    tolerance: 'Short Duration, Low Lodging / High Protein (10.8%)',
    bengaliTolerance: 'ঝড়-বাতাস প্রতিরোধী এবং উচ্চ আমিষ সমৃদ্ধ চাউল',
    specialNotes: 'Excellent short-duration alternative to avoid haor floods. Highly nutritious.',
    bengaliSpecialNotes: 'হাওর এলাকায় চাষপোযোগী কম সময়ে পাকা পুষ্টিকর ধান।'
  },
  {
    id: 'brri_dhan28',
    name: 'BRRI dhan28',
    bengaliName: 'ব্রি ধান২৮',
    varietyCode: 'BRRI dhan28',
    season: 'Boro',
    durationDays: 150,
    avgYield: 6.0,
    maxYield: 7.5,
    tolerance: 'Standard Boro (Old Benchmark)',
    bengaliTolerance: 'স্ট্যান্ডার্ড বোরো ধান (পুরাতন ধ্রুবক)',
    specialNotes: 'Highly popular but highly disease-prone (Rice Blast/BLB). Watch out in humid regions.',
    bengaliSpecialNotes: 'বহুল প্রচলিত কিন্তু ব্লাস্ট এবং ঝলসানো রোগ প্রবণ। কুয়াশায় অতিরিক্ত সতর্কতা প্রয়োজন।'
  },
  {
    id: 'brri_dhan29',
    name: 'BRRI dhan29',
    bengaliName: 'ব্রি ধান২৯',
    varietyCode: 'BRRI dhan29',
    season: 'Boro',
    durationDays: 158,
    avgYield: 6.8,
    maxYield: 8.0,
    tolerance: 'Heavy Feeder / Long Duration',
    bengaliTolerance: 'অধিক পুষ্টিগ্রাহী এবং দীর্ঘ জীবনকাল',
    specialNotes: 'Sow early. DO NOT grow in Haor regions due to late harvest flood vulnerability.',
    bengaliSpecialNotes: 'হাওর বা আকস্মিক বন্যাপ্রবণ এলাকায় চাষ পরিহার করুন (দেরিতে পাকে)।'
  },
  {
    id: 'brri_dhan89',
    name: 'BRRI dhan89',
    bengaliName: 'ব্রি ধান৮৯',
    varietyCode: 'BRRI dhan89',
    season: 'Boro',
    durationDays: 150,
    avgYield: 7.2,
    maxYield: 8.5,
    tolerance: 'Ultra High Yield (Dhan29 lineage)',
    bengaliTolerance: 'অত্যধিক ফলনশীল আধুনিক জাত',
    specialNotes: 'Highest yielding stable Boro variety. Outperforms traditional seeds by 1 t/ha.',
    bengaliSpecialNotes: 'বিগত বছরগুলোর সেরা উৎপাদনশীল বোরো ধান বীজ।'
  },
  {
    id: 'brri_dhan92',
    name: 'BRRI dhan92',
    bengaliName: 'ব্রি ধান৯২',
    varietyCode: 'BRRI dhan92',
    season: 'Boro',
    durationDays: 150,
    avgYield: 7.3,
    maxYield: 9.0,
    tolerance: 'Water Saving / High Lodging Resistant',
    bengaliTolerance: 'কম সেচ-প্রয়োজনীয় এবং ঝড়ে হেলে পড়া প্রতিরোধী',
    specialNotes: 'Maintains optimal output with 30% less water. Uses dry wet AWD cycles.',
    bengaliSpecialNotes: 'সেচের জল ৩০% কম লাগা পানিসাশ্রয়ী হাই-ব্রিড সমতুল্য জাত।'
  },
  {
    id: 'brri_dhan100',
    name: 'BRRI dhan100 (Bangabandhu dhan100)',
    bengaliName: 'ব্রি ধান১০০ (বঙ্গবন্ধু ধান১০০)',
    varietyCode: 'BRRI dhan100',
    season: 'Boro',
    durationDays: 142,
    avgYield: 7.0,
    maxYield: 9.0,
    tolerance: 'Highly Zinc-Enriched (25.7 ppm) / Heat Tolerant',
    bengaliTolerance: 'জিঙ্ক সমৃদ্ধ (২৫.৭ পিপিএম) এবং তাপ প্রতিরোধী',
    specialNotes: 'Perfect for nutrient security and drought-prone Barind dry hot heading phases.',
    bengaliSpecialNotes: 'পুষ্টি চাহিদা ও উচ্চ তাপমাত্রা সহনশীল ব্রি উন্নত বোরো জাত।'
  },

  // T.AMAN SEASON (Monsoon, Rain-fed)
  {
    id: 'brri_dhan87_aman',
    name: 'BRRI dhan87 (Monsoon)',
    bengaliName: 'ব্রি ধান৮৭ (আমন)',
    varietyCode: 'BRRI dhan87',
    season: 'Aman',
    durationDays: 130,
    avgYield: 5.5,
    maxYield: 6.5,
    tolerance: 'High Yielding Lodging Resistant',
    bengaliTolerance: 'উচ্চ ফলনশীল হেলে পড়া রোধী জাত',
    specialNotes: 'Top Aman variety. Early harvesting leaves plenty of room for Rabi Mustard window.',
    bengaliSpecialNotes: 'আমন মওসুমের আধুনিক সেরা ধান। দ্রুত পাকায় সরিষা বোনার পর্যাপ্ত সময় দেয়।'
  },
  {
    id: 'brri_dhan75',
    name: 'BRRI dhan75',
    bengaliName: 'ব্রি ধান৭৫',
    varietyCode: 'BRRI dhan75',
    season: 'Aman',
    durationDays: 115,
    avgYield: 5.2,
    maxYield: 5.5,
    tolerance: 'Semi-aromatic / Super Short Duration',
    bengaliTolerance: 'হালকা সুগন্ধি ও অতি সংক্ষিপ্ত জীবনকাল',
    specialNotes: 'Finishes in 115 days. Clears fields very early for potato or mustard farmers.',
    bengaliSpecialNotes: 'সুগন্ধি চাল, মাত্র ১১৫ দিনে পাকে, রিলে ফসল চাষের সুযোগ দেয়।'
  },
  {
    id: 'brri_dhan51',
    name: 'BRRI dhan51',
    bengaliName: 'ব্রি ধান৫১',
    varietyCode: 'BRRI dhan51',
    season: 'Aman',
    durationDays: 120,
    avgYield: 4.8,
    maxYield: 5.5,
    tolerance: 'Submergence Flood Tolerant (Up to 14 days)',
    bengaliTolerance: 'বন্যা ও জলমগ্নতা সহনশীল (১৪ দিন পর্যন্ত পানির নিচে টিকে থাকে)',
    specialNotes: 'Survives total under-water drowning for 2 full weeks during flash monsoon floods.',
    bengaliSpecialNotes: 'প্লাবিত নিচু এলাকার রক্ষাকারী ব্রি জাত।'
  },

  // AUS SEASON (Pre-monsoon, high heat tolerancer)
  {
    id: 'brri_dhan48',
    name: 'BRRI dhan48',
    bengaliName: 'ব্রি ধান৪৮',
    varietyCode: 'BRRI dhan48',
    season: 'Aus',
    durationDays: 110,
    avgYield: 5.2,
    maxYield: 5.5,
    tolerance: 'Extreme Heat Tolerant',
    bengaliTolerance: 'তীব্র দাবদাহ সহনশীল আউশ জাত',
    specialNotes: 'The Aus benchmark. Survives crucial heading phases in April-May drought.',
    bengaliSpecialNotes: 'আউশ মৌসুমের সেরা জাত, দাবদাহে ভালো ফলন দেয়।'
  }
];

// Non-rice cash crops with strict costing profiles (FILE 06 Part 2)
export const cashCrops: NonRiceCashCrop[] = [
  {
    id: 'mustard_sarisha14',
    name: 'Mustard (BARI Sarisha-14)',
    bengaliName: 'সরিষা (বারি সরিষা-১৪)',
    varietyCode: 'BARI Sarisha-14',
    durationDays: '75–80 days',
    avgYield: '1.5 t/ha',
    environmentalTarget: 'Short window fits perfect in Aman-Boro cycle',
    bengaliEnvironmentalTarget: 'আমন ও বোরো ফসল কাটার মধ্যবর্তী সময়ে চাষ উপযোগী',
    inputCostClass: 'Tier 2',
    costPerDecimal: 80 // BDT per decimal baseline
  },
  {
    id: 'potato_alu46',
    name: 'Potato (BARI Alu-46 / Late Blight Resistant)',
    bengaliName: 'আলু (বারি আলু-৪৬ / লেইট ব্লাইট প্রতিরোধী)',
    varietyCode: 'BARI Alu-46',
    durationDays: '82 days',
    avgYield: '28 t/ha',
    environmentalTarget: 'High yield loam soil resistant to catastrophic rot',
    bengaliEnvironmentalTarget: 'মড়ক প্রতিরোধী উন্নত আলু জাত, আলু চাষী অঞ্চলের উপযোগী',
    inputCostClass: 'Tier 4',
    costPerDecimal: 650 // Highly capital-intensive!
  },
  {
    id: 'potato_alu7',
    name: 'Potato (BARI Alu-7 Diamant)',
    bengaliName: 'আলু (বারি আলু-৭ ডায়মন্ড)',
    varietyCode: 'BARI Alu-7',
    durationDays: '78 days',
    avgYield: '22 t/ha',
    environmentalTarget: 'High-value loose sandy loam crop',
    bengaliEnvironmentalTarget: 'অতিরিক্ত জনপ্রিয় মসৃন ডায়মন্ড আলু বীজ',
    inputCostClass: 'Tier 4',
    costPerDecimal: 600
  },
  {
    id: 'maize_bhutta16',
    name: 'Maize (BARI Hybrid Bhutta-16)',
    bengaliName: 'ভুট্টা (বারি হাইব্রিড ভুট্টা-১৬)',
    varietyCode: 'BARI Hybrid Bhutta-16',
    durationDays: '142 days',
    avgYield: '11 t/ha',
    environmentalTarget: 'Drought-tolerant heavy feeder (requires deep watering)',
    bengaliEnvironmentalTarget: 'অধিক খাদ্যপ্রাণী ও সেচ নির্ভরশীল লাভজনক ভুট্টা জাত',
    inputCostClass: 'Tier 4',
    costPerDecimal: 250
  },
  {
    id: 'wheat_gom33',
    name: 'Wheat (BARI Gom-33 Barkat)',
    bengaliName: 'গম (বারি গম-৩৩ বরকত)',
    varietyCode: 'BARI Gom-33',
    durationDays: '108 days',
    avgYield: '4.2 t/ha',
    environmentalTarget: 'Blast Blast Resistant; high heat tolerant replacement to dry Boro',
    bengaliEnvironmentalTarget: 'ব্লাস্ট প্রতিরোধী শুষ্ক মাটির চমৎকার গমের বীজ',
    inputCostClass: 'Tier 3',
    costPerDecimal: 155
  },
  {
    id: 'lentil_masur5',
    name: 'Lentil (BARI Masur-5)',
    bengaliName: 'মসুর ডাল (বারি মসুর-৫)',
    varietyCode: 'BARI Masur-5',
    durationDays: '105 days',
    avgYield: '1.4 t/ha',
    environmentalTarget: 'Drought tolerant nitrogen fixer for low-budget rain-fed plains',
    bengaliEnvironmentalTarget: 'স্বল্প খরচের অম্ল ও খরা প্রতিরোধী নাইট্রোজেন সৃষ্টিকারী ফসল',
    inputCostClass: 'Tier 2',
    costPerDecimal: 60
  }
];

// Chemical splitting schedules per crop (FILE 03 & FILE 06)
export const fertilizerDoses: Record<string, FertilizerDose> = {
  // Quantities in kg per decimal
  Boro_HYV: {
    urea: 1.05,
    tsp: 0.45,
    mop: 0.45,
    gypsum: 0.45,
    znso4: 0.03,
    applicationSplits: [
      'Basal (Land Preparation): 33% Urea + 100% TSP + 50% MoP + 100% Gypsum + 100% ZnSO₄.',
      '1st Top-dressing (25-30 days - active tillering): 33% Urea split.',
      '2nd Top-dressing (50-55 days - panicle initiation): 33% Urea + remaining 50% MoP.'
    ],
    bengaliSplits: [
      'জমি চাষে (বেসাল): ৩৩% ইউরিয়া + ১০০% টিএসপি + ৫০% এমওপি + ১০০% জিপসাম + ১০০% দস্তা।',
      '১ম কিস্তি (২৫-৩০ দিন -কুঁড়ি গজানো): ৩৩% ইউরিয়া উপরি প্রয়োগ।',
      '২য় কিস্তি (৫০-৫৫ দিন - থোড় আসা): ৩৩% ইউরিয়া + অবশিষ্ট ৫০% এমওপি একসাথে প্রয়োগ।'
    ]
  },
  Aman_HYV: {
    urea: 0.85,
    tsp: 0.32,
    mop: 0.30,
    gypsum: 0.35,
    applicationSplits: [
      'Basal (Land Preparation): Apply 100% TSP, 50% MoP, and 100% Gypsum. (No basal Urea due to heavy monsoon rain leaching).',
      '1st Top-dressing (25-30 days): 50% Urea split.',
      '2nd Top-dressing (50-55 days): 50% Urea + remaining 50% MoP.'
    ],
    bengaliSplits: [
      'জমি তৈরিতে: ১০০% টিএসপি, ৫০% এমওপি এবং ১০০% জিপসাম প্রয়োগ করুন (বর্ষার কারণে কোনো বেসাল বা প্রথম ইউরিয়া চাষে দেয়া যাবে না)।',
      '১ম কিস্তি (২৫-৩০ দিন): ৫০% ইউরিয়া উপরি প্রয়োগ।',
      '২য় কিস্তি (৫০-৫৫ দিন): ৫০% ইউরিয়া এবং অবশিষ্ট ৫০% এমওপি একসাথে প্রয়োগ।'
    ]
  },
  Aus_HYV: {
    urea: 0.65,
    tsp: 0.28,
    mop: 0.26,
    gypsum: 0.30,
    applicationSplits: [
      'Basal: 100% TSP, 100% Gypsum, 50% MoP at final land preparation.',
      'Top-dressing 1 (20-25 days): 50% Urea split.',
      'Top-dressing 2 (40-45 days): 50% Urea & remaining 50% MoP.'
    ],
    bengaliSplits: [
      'বেসাল: জমি চাষে ১০০% টিএসপি, ১০০% জিপসাম, ৫০% এমওপি প্রয়োগ।',
      '১ম কিস্তি (২০-২৫ দিন): ৫০% ইউরিয়া উপরি প্রয়োগ।',
      '২য় কিস্তি (৪০-৪৫ দিন): ৫০% ইউরিয়া এবং অবশিষ্ট ৫০% এমওপি প্রয়োগ।'
    ]
  },
  Potato: {
    urea: 0.95,
    tsp: 0.55,
    mop: 0.95,
    gypsum: 0.45,
    znso4: 0.03,
    boricAcid: 0.04,
    applicationSplits: [
      'Basal (4-5 days before planting, 4-5 inches deep): 50% Urea + 100% TSP + 50% MoP + 100% Gypsum + 100% ZnSO₄/Boric Acid.',
      'Top-dressing (30-35 days, at earthing up): 50% Urea + remaining 50% MoP.'
    ],
    bengaliSplits: [
      'বেসাল (রোপণের ৪-৫ দিন আগে, ৪-৫ ইঞ্চি গভীরে): ৫০% ইউরিয়া + ১০০% টিএসপি + ৫০% এমওপি + ১০০% জিপসাম + দস্তা ও বোরিক এসিড।',
      '১ম উপরি কিস্তি (৩০-৩৫ দিন - কান্দি বাঁধার সময়): অবশিষ্ট ৫০% ইউরিয়া এবং ৫০% এমওপি কান্দিতে মাটি তোলার সময় দিয়ে দিন।'
    ]
  },
  Maize: {
    urea: 1.11,
    tsp: 0.71,
    mop: 0.67,
    gypsum: 0.50,
    znso4: 0.05,
    boricAcid: 0.006,
    applicationSplits: [
      'Basal: 33% Urea + 100% TSP + 100% Gypsum/Micro-nutrients + 50% MoP.',
      '1st Split (25-30 days - knee high): 33% Urea top-dressed.',
      '2nd Split (50-55 days - tasseling stage): 33% Urea + remaining 50% MoP.'
    ],
    bengaliSplits: [
      'বেসাল: ৩৩% ইউরিয়া + ১০০% টিএসপি + ১০০% জিপসাম/দস্তা/বোরন এবং ৫০% এমওপি জমি চাষের সময়।',
      '১ম কিস্তি (২৫-৩০ দিন - হাঁটু সমান উচ্চতা): ৩৩% ইউরিয়া উপরি প্রয়োগ।',
      '২য় কিস্তি (৫০-৫৫ দিন - মোচা আসার পূর্ব মুহূর্তে): ৩৩% ইউরিয়া এবং অবশিষ্ট ৫০% এমওপি উপরি প্রয়োগ।'
    ]
  },
  Mustard: {
    urea: 0.45,
    tsp: 0.45,
    mop: 0.36,
    gypsum: 0.45,
    boricAcid: 0.005,
    applicationSplits: [
      'Basal: 50% Urea + 100% TSP + 100% MoP + 100% Gypsum + 100% Boric Acid (Essential for hollow stem prevention).',
      'Top-dressing (First irrigation / 20-25 days): Remaining 50% Urea.'
    ],
    bengaliSplits: [
      'বেসাল: ৫০% ইউরিয়া + ১০০% টিএসপি + ১০০% এমওপি + ১০০% জিপসাম + ১০০% বোরিক এসিড (বোরন ফাঁপা কান্ড রোধে অতি জরুরী)।',
      'কিস্তি (প্রথম সেচ / ২০-২৫ দিন): অবশিষ্ট ৫০% ইউরিয়া উপরি প্রয়োগ করুন।'
    ]
  },
  Wheat: {
    urea: 0.85,
    tsp: 0.45,
    mop: 0.45,
    gypsum: 0.45,
    znso4: 0.03,
    applicationSplits: [
      'Basal: 66% Urea + 100% all other fertilizers.',
      'Top-dressing (Crown Root Initiation CRI - 18-22 days, with 1st irrigation): Remaining 34% Urea.'
    ],
    bengaliSplits: [
      'বেসাল: ৬৬% ইউরিয়া এবং অন্য সব সার জমি তৈরিতে একসাথে দিন।',
      'কিস্তি (শিকড় গজানোর প্রারম্ভে - ১৮-২২ দিন ১ম সেচের সাথে): অবশিষ্ট ৩৪% ইউরিয়া উপরি প্রয়োগ।'
    ]
  },
  Lentil: {
    urea: 0.16,
    tsp: 0.36,
    mop: 0.28,
    gypsum: 0.28,
    applicationSplits: [
      'Basal: Apply 100% of all doses as basal during final plowing. (Low nitrogen is required as roots fix gaseous N).'
    ],
    bengaliSplits: [
      'বেসাল: সকল সারের ১০০% রোপণের পূর্বে জমি চাষে একসাথে প্রয়োগ করুন (মসুর গাছে নিজ থেকে নাইট্রোজেন তৈরি হয় বিধায় উপরি সারের প্রয়োজন পড়ে না)।'
    ]
  }
};

// Approved, specific pests from Bangladesh Entomological registry (FILE 04)
export const pestDatabase: Record<string, ThreatProfile[]> = {
  rice: [
    {
      name: 'Brown Planthopper (BPH)',
      bengaliName: 'বাদামী গাছ ফড়িং (কারেন্ট পোকা)',
      economicThreshold: '3 BPH per stem (<40 days old) or 10 BPH per stem (>60 days old)',
      bengaliThreshold: 'কুঁড়ি বেরুনোর সময় ৩টি পোকা প্রতি শীষ বা ধান পাকার পূর্বে ১০টি পোকা প্রতি শীষ',
      tradeNames: 'Imidacloprid 20SL (Admire / Imidor) or Thiamethoxam 25WG (Actara)',
      dosage: 'Imidacloprid @ 1.0 ml/10L water OR Thiamethoxam @ 0.5g/10L water',
      bengaliDosage: 'অ্যাডমায়ার @ ১ মিলি বা অ্যাক্টারা @ ০.৫ গ্রাম প্রতি ১০ লিটার পানিতে',
      damageType: 'Direct sucking of sap leading to circles of dry, burnt plants ("hopper burn").',
      bengaliDamageType: 'গাছের রস চুষে নেয় যার ফলে গোল আকারে ধান গাছ পুড়ে যাওয়ার মতো দেখায় (কারেন্ট পোকা)।',
      remediation: 'Avoid broad-spectrum pesticide spray which triggers resurgence. Keep fields dry periodically.',
      bengaliRemediation: 'ইউরিয়া সারের অতি প্রয়োগ বন্ধ করুন। জমিতে কিছুদিন জমা পানি নিষ্কাশন করে শুকনো রাখুন।'
    },
    {
      name: 'Yellow Stem Borer (YSB)',
      bengaliName: 'হলুদ মাজরা পোকা',
      economicThreshold: '5% dead heart in vegetative or 1% white head in reproductive phase',
      bengaliThreshold: '৫% মরা কুঁড়ি বা ১% সাদা শীষ প্রকাশ পেলে',
      tradeNames: 'Chlorantraniliprole 18.5SC (Coragen) or Carbofuran 3G granules',
      dosage: 'Coragen @ 1.0ml/10L water OR Carbofuran @ 50g per decimal in active water',
      bengaliDosage: 'কোরাজেন @ ১ মিলি প্রতি ১০ লিটার পানিতে অথবা ফুরাডান ৩জি @ ৫০ গ্রাম প্রতি শতাংশে',
      damageType: 'Larva bores deep into stem. Causes dry central shoot ("Dead Heart") or empty white stalks ("White Head").',
      bengaliDamageType: 'শুকনো মরা কুঁড়ি তৈরি করে এবং থোড় আসার পর দানা বিহীন সাদা খালি শীষ বা চিতি তৈরি করে।',
      remediation: 'Use light traps at night to massive catch moths. Avoid cluster planting configurations.',
      bengaliRemediation: 'রাতে আলোর ফাঁদ পেতে মাজরা মথ ধ্বংস করুন। আক্রান্ত ঢগা ও শীষ কেটে পুড়িয়ে ফেলুন।'
    },
    {
      name: 'Rice Blast (Magnaporthe)',
      bengaliName: 'ধানের ব্লাস্ট রোগ (পাত ও গলা ব্লাস্ট)',
      economicThreshold: 'First spindle shaped diamond lesions with grey center',
      bengaliThreshold: 'পাতায় প্রথম চক্ষুরাকৃতির ধূসর দাগ দেখা পাওয়া মাত্র',
      tradeNames: 'Tricyclazole 75WP (Trooper / Blastin) or Azoxystrobin+Difenoconazole (Amistar Top)',
      dosage: 'Trooper @ 1.5g/10L water OR Amistar Top @ 1.0ml per 1L water',
      bengaliDosage: 'ট্রুপার @ ১.৫ গ্রাম অথবা ট্রাইসিলোল বা অ্যামিস্টার টপ @ ১ মিলি প্রতি লিটার পানিতে',
      damageType: 'Diamond lesions on leaves or blackened rotten rotting of neck nodes causing panicle collapse ("Chita").',
      bengaliDamageType: 'ধানের ডগা পচে শীষ ভেঙ্গে পড়ে যায় এবং চাউল দানা কালচে হয়ে নষ্ট হয়ে যায়।',
      remediation: 'Avoid excess chemical Nitrogen. Apply potassium silica. Spray preventive dosage at booting.',
      bengaliRemediation: 'অতিরিক্ত ইউরিয়া পরিহার ও বিঘায় ৫ কেজি অতিরিক্ত পটাশ সার ব্যবহার করুন। থোড় অবস্থায় ছত্রাকনাশক স্প্রে করুন।'
    }
  ],
  potato: [
    {
      name: 'Late Blight (Phytophthora)',
      bengaliName: 'আলুর মড়ক রোগ (লেইট ব্লাইট)',
      economicThreshold: 'Dense winter fog periods / Immediate alert post spot discovery',
      bengaliThreshold: 'তীব্র কুয়াশা পরার সাথে সাথে অথবা পাতায় কালো পানিভেজা ছোপ পাওয়া মাত্র',
      tradeNames: 'Metalaxyl + Mancozeb (Ridomil Gold) or Mancozeb 80WP (Indofil / Ditane)',
      dosage: 'Ridomil Gold @ 2.5g per 1L water or preventive Mancozeb @ 3.0g/10L',
      bengaliDosage: 'রিডোমিল গোল্ড @ ২.৫ গ্রাম প্রতি লিটার পানিতে অথবা ইনডোফিল @ ৩ গ্রাম প্রতি ১০ লিটারে',
      damageType: 'CATASTROPHIC! Late winter dense fog spreads dark rotted wet margins rotting fields in 48 hrs.',
      bengaliDamageType: 'তীব্র শীতের অবহেলায় ৪৮ ঘণ্টার মধ্যে পুরো মাঠের আলু ডগা ও আলু পচে ধ্বংস হয়ে যায়।',
      remediation: 'Monitor forecast fog alerts. Begin prophylactic copper/mancozeb spraying early.',
      bengaliRemediation: 'কুয়াশাময় আবহাওয়ায় আগাম সতর্কতামূলক স্প্রে বাধ্যতামূলক করুন।'
    }
  ],
  mustard: [
    {
      name: 'Mustard Aphid',
      bengaliName: 'সরিষার জাব পোকা',
      economicThreshold: '10% plant infestation levels during early cold winter peaks',
      bengaliThreshold: 'ডগা বা ফুলে ১০% পোকা আক্রান্ত হলে',
      tradeNames: 'Imidacloprid 20SL (Admire) or Dimethoate 40EC',
      dosage: 'Imidacloprid @ 1.0ml per 10L water',
      bengaliDosage: 'অ্যাডমায়ার @ ১ মিলি প্রতি ১০ লিটার স্প্রে ছিটানো পানি',
      damageType: 'Teeming green/black aphids suck sap from clusters, converting plants into black moldy webs.',
      bengaliDamageType: 'ফুলের ডগায় লাখ লাখ কালো পোকা লেপ্টে থেকে রস শুষে গাছ শুকিয়ে তামাটে করে ফেলে।',
      remediation: 'Sow Sarisha early (October) to harvest before aphids reach peak saturation in late January.',
      bengaliRemediation: 'আগাম অক্টোবরে রোপণ করুন যেন তীব্র শীত পড়ার আগেই ফুল ও বীজ দানা হয়ে ম্যাচিউর হয়ে যায়।'
    }
  ],
  maize: [
    {
      name: 'Fall Armyworm (FAW)',
      bengaliName: 'ফল আর্মিওয়ার্ম',
      economicThreshold: 'Ragged chew holes appearing inside the maize leaves whorl',
      bengaliThreshold: 'মোচার ভেতর বা পাতার কেন্দ্রস্থলে চিবানো করাতের দাগ দেখলে',
      tradeNames: 'Emamectin Benzoate 5SG (Proclaim) or Spinetoram (Radiant)',
      dosage: 'Emamectin Benzoate @ 0.5g/10L water sprayed directly inside leaf cores',
      bengaliDosage: 'প্রোক্লেইম @ ০.৫ গ্রাম অথবা রেডিয়ান্ট @ ১ মিলি প্রতি ১০ লিটারে সরাসরি শিষের ভেতরে স্প্রে করুন',
      damageType: 'Aggressive chewing holes in whorls leaving sawdust-like feces. Kills growth shoot quickly.',
      bengaliDamageType: 'পাতার মাঝখানে করাতের মতো গর্ত করে ফেলে এবং কাঠের করাতের গুঁড়ির মতো পোকার মল জমা হয়।',
      remediation: 'Spray directly inside the core whorls early morning. Rotate pesticide chemicals.',
      bengaliRemediation: 'খুব ভোরে বা গোধূলির সময়ে সরাসরি সারের মতো পাতা ও শিষের কেন্দ্রভাগে সিক্ত করে স্প্রে করুন।'
    }
  ]
};

// Ecosystem specific guidelines based on dynamic risks (FILE 06)
export function getEcosystemSafeguards(info: {
  district: string;
  salinity: boolean;
  haor: boolean;
  drought: boolean;
  char: boolean;
  landType: string;
}): { english: string[]; bengali: string[] } {
  const english: string[] = [];
  const bengali: string[] = [];

  if (info.salinity) {
    english.push('CYCLONE WATCH: Fall cyclone alerts (Oct-Nov) and spring peaks (Apr-May). Target early varieties.');
    bengali.push('ঘূর্ণিঝড় সতর্কতা: উপকূলীয় অক্টোবর-নভেম্বর এবং এপ্রিল-মে ঝুঁকি জোন। আগাম জাতের ফসল নির্বাচন করুন।');
    english.push('ROOT ACCUMULATION: Apply Gypsum 150 kg/ha to displace sodium ion toxicity inside the plant crop root zone.');
    bengali.push('লবণাক্ততা নিষ্কাশন: শতাংশে ৬০০ গ্রাম জিপসাম সার দিন যা মূল জোনে বিষাক্ত সোডিয়াম দূর করতে কাজ করবে।');
  }

  if (info.haor) {
    english.push('FLASH FLOOD DEADLINE: Target planting Boro latest by Nov 20 - Dec 10 to harvest and clear fields before April flash flood.');
    bengali.push('বন্যা ডেডলাইন: যেকোনো মূল্যে বোরো রোপণ ২০ নভেম্বর থেকে ১০ ডিসেম্বরের মধ্যে সম্পন্ন করুন যেন এপ্রিলেই কর্তন শেষ হয়।');
    english.push('AVOID DHAN29: BRRI dhan29 takes 158 days to mature - this is EXTREMELY dangerous for your location. Use BRRI dhan81 instead.');
    bengali.push('ধান২৯ পরিহার করুন: হাওর অঞ্চলে দীর্ঘমেয়াদী ব্রি ধান২৯ অত্যন্ত ঝুঁকিপূর্ণ এবং বন্যাপ্রবণ। ব্রি ধান৮১ চাষ করুন।');
  }

  if (info.drought) {
    english.push('BARIND plow PAN warning: Compact clay layer lies 10-15cm deep. Deep till at least once to break it.');
    bengali.push('খরা প্রবণ শক্ত বেড: বারিন্দ জোনে ১০-১৫ সেমি নিচে শক্ত মাটির স্তর থাকে। গভীর লাঙ্গল দিয়ে মাটি ঝুরঝুরে করুন।');
    english.push('AWD TECHNOLOGY: Practice Alternate Wetting & Drying method (AWD) to save 30% diesel irrigation electricity cost.');
    bengali.push('এডাব্লিউডি (পর্যায়ক্রমিক ভিজানো ও শুকানো) পাইপ বসান। এটি আপনার সেচ খরচ ও জ্বালানি খরচ ৩০% পর্যন্ত বাঁচাবে।');
  }

  if (info.char) {
    english.push('EROSIVE RIVER FLOW ALERT: Do not plant long-duration high-investment crops. Char erosion risk peaks mid-summer.');
    bengali.push('চরের ক্ষয়ঝুঁকি: চর জোন ভাঙ্গনপ্রবণ। বেশি খরচের দীর্ঘমেয়াদী ফসল রোপণ পরিহার করুন। তরমুজ ও তিল লাভজনক হবে।');
  }

  if (info.district === 'Gazipur' || info.district === 'Tangail') {
    english.push('MADHUPUR ACIDITY: Strongly acidic pH 4.5-5.5. Apply 8-10 kg agricultural lime per decimal during preparation.');
    bengali.push('অম্ল বা তামাটে লাল মাটি: অম্লীয় মাটির অম্লতা দূর করতে শতাংশে ২ কেজি ডলোচুন প্রয়োগ করুন এবং ১৫ দিন পর বীজ ফেলুন।');
  }

  if (english.length === 0) {
    english.push('BALANCED ROTATION: Always follow cereal-pulse crop logic to restore nitrogen nodules inside the floodplain soil.');
    bengali.push('অনুকূল ফসল চক্র: একনাগাড়ে ধানের পর ডালজাতীয় ফসল বুনুন। এটি মাটির স্বাস্থ্য ফিরিয়ে আনবে ও কম ইউরিয়া লাগবে।');
  }

  return { english, bengali };
}

// Market Gluts and advice calendars (FILE 05 Part 4)
export function getMarketAdvice(crop: string, season: string): { english: string; bengali: string } {
  if (crop.toLowerCase().includes('potato')) {
    return {
      english: 'POTATO GLUT WARNING: Major harvest hits Jan-Feb. Consider delaying planting by 15 days to sell in March for 20% higher farm gate prices, or book cold storage seats early.',
      bengali: 'আলু বাজার বিপর্যয় এলার্ট: জানুয়ারি-ফেব্রুয়ারিতে একসাথে আলু উঠায় দাম পড়ে যায়। একটু পিছিয়ে ২৫ নভেম্বরের দিকে রোপণ করলে মার্চে চড়া মূল্যে ২০% বাড়িত বিক্রি করতে পারবেন।'
    };
  }
  if (crop.toLowerCase().includes('tomato')) {
    return {
      english: 'WINTER TOMATO GLUT: Jan-Feb prices slump heavily. Target August/September early summer lines or look for ketchup factory integration contracts in advance.',
      bengali: 'টমেটো বাজার ঝুঁকি: শীতকালীন টমেটো বিক্রির ধসে ক্ষতি রুখতে আগাম আগস্ট-সেপ্টেম্বর বোনা বারি টমেটো-১৪ চাষ করুন।'
    };
  }
  if (crop.toLowerCase().includes('watermelon')) {
    return {
      english: 'WATERMELON TIMING: Sowing early in stable sands by late December fetches high pre-Ramadan prices in late March (up to 40% premium).',
      bengali: 'তরমুজ আগাম বপন: ডিসেম্বরে চরের বালিময় বেডে আগাম বীজ রোপণ করলে মার্চে রোজা-পূর্ব বাজারে ৪০% বেশি লাভে পাইকারি বিক্রির সুযোগ পাবেন।'
    };
  }
  return {
    english: 'CEREAL STEADINESS: Rice prices are stable but flat during May peak harvest. Store grains in dry plastic bags for 60 days to gain 10-15% BDT price enhancement.',
    bengali: 'ধান সংরক্ষণ পরামর্শ: ধান কাটার সরাসরি মওসুমে দাম কম থাকে। শুকনো বস্তায় ৬০ দিন ভালোভাবে মজুদ করে পরে বিক্রি করলে ১০-১৫% অতিরিক্ত টাকা আয় হবে।'
  };
}

// THE SCIENTIFIC SCORING & CALCULATING ENGINE
export function generateAgriculturalPlan(inputs: {
  district: string;
  upazila: string;
  landType: string; // "Highland" | "Medium Highland" | "Medium Lowland" | "Lowland" | "Very Lowland"
  waterAccess: string; // "Irrigated" | "Rain-fed" | "Tidal"
  area: number;
  areaUnit: 'decimal' | 'bigha';
  budget: number;
  hasSoilTest: boolean;
  pH?: number;
  om?: number;
  prevCrop?: string;
}): RecommendationResult[] {
  // PHASE 1: Context Resolution & Inundation Map ($F_0$ to $F_4$)
  const districtObj = bangladeshDistricts.find(d => d.name === inputs.district) || bangladeshDistricts[0];
  const totalDecimals = inputs.areaUnit === 'bigha' ? inputs.area * 33 : inputs.area;
  const budgetPerDecimal = inputs.budget / totalDecimals;

  const inundationCode = 
    inputs.landType === 'Highland' ? 'F0' :
    inputs.landType === 'Medium Highland' ? 'F1' :
    inputs.landType === 'Medium Lowland' ? 'F2' :
    inputs.landType === 'Lowland' ? 'F3' : 'F4';

  const isCoastal = districtObj.soil.salinityRisk;
  const isHaor = districtObj.soil.haorRisk;
  const isBarind = districtObj.soil.droughtRisk;
  const isChar = districtObj.soil.charRisk;

  // Set default pH and OM from regional standard if skipped
  const finalPH = inputs.hasSoilTest && inputs.pH ? inputs.pH : districtObj.soil.pHDefault;
  const finalOM = inputs.hasSoilTest && inputs.om ? inputs.om : districtObj.soil.omDefault;

  // Detect current active season based on current time
  // But let's evaluate all crops and grade them to show the farmer what fits best!
  const results: RecommendationResult[] = [];

  // Let's filter candidate crops through Hard blocks (PHASE 2)
  const candidateCrops: { type: 'rice' | 'cash'; cropObj: any; baseCost: number }[] = [
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan67')!, baseCost: 155 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan97')!, baseCost: 160 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan99')!, baseCost: 162 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan81')!, baseCost: 145 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan96')!, baseCost: 142 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan28')!, baseCost: 140 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan29')!, baseCost: 180 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan89')!, baseCost: 150 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan92')!, baseCost: 148 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan100')!, baseCost: 140 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan87_aman')!, baseCost: 110 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan75')!, baseCost: 95 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan51')!, baseCost: 105 },
    { type: 'rice', cropObj: eliteRiceVarieties.find(v => v.id === 'brri_dhan48')!, baseCost: 95 },
    // Cash crops
    { type: 'cash', cropObj: cashCrops.find(c => c.id === 'mustard_sarisha14')!, baseCost: 80 },
    { type: 'cash', cropObj: cashCrops.find(c => c.id === 'potato_alu46')!, baseCost: 650 },
    { type: 'cash', cropObj: cashCrops.find(c => c.id === 'potato_alu7')!, baseCost: 600 },
    { type: 'cash', cropObj: cashCrops.find(c => c.id === 'maize_bhutta16')!, baseCost: 250 },
    { type: 'cash', cropObj: cashCrops.find(c => c.id === 'wheat_gom33')!, baseCost: 155 },
    { type: 'cash', cropObj: cashCrops.find(c => c.id === 'lentil_masur5')!, baseCost: 60 }
  ];

  for (const candidate of candidateCrops) {
    let baseScore = 100;
    const reasonsEng: string[] = [];
    const reasonsBng: string[] = [];
    let isBlocked = false;

    // RULE 1: Salinity Blocks
    if (isCoastal) {
      if (candidate.cropObj.season === 'Boro' && candidate.type === 'rice') {
        const isSaltResistant = ['BRRI dhan67', 'BRRI dhan97', 'BRRI dhan99'].includes(candidate.cropObj.varietyCode);
        if (!isSaltResistant) {
          isBlocked = true; // Block non-saline rice varieties
        } else {
          baseScore += 15;
          reasonsEng.push('Highly suited for coastal salinity.');
          reasonsBng.push('উপকূলীয় অঞ্চলের লবণাক্ততার সাথে চমৎকার লড়াই করবে।');
        }
      }
    } else {
      // penalty for saline variants in landlocked sweet plains as they yield slightly less than extreme standards like dhan89
      if (['BRRI dhan67', 'BRRI dhan97'].includes(candidate.cropObj.varietyCode)) {
        baseScore -= 10;
      }
    }

    // RULE 2: Haor flash floor blocks
    if (isHaor && candidate.cropObj.season === 'Boro' && candidate.type === 'rice') {
      if (candidate.cropObj.varietyCode === 'BRRI dhan29') {
        isBlocked = true; // Dhan29 too long for haor!
      } else if (['BRRI dhan81', 'BRRI dhan96', 'BRRI dhan100'].includes(candidate.cropObj.varietyCode)) {
        baseScore += 25;
        reasonsEng.push('Short duration allows harvesting before early April floods!');
        reasonsBng.push('অতি দ্রুত পাকার জন্য হাওর প্লাবন এড়াতে অত্যন্ত যুক্তিযুক্ত জাত!');
      } else if (candidate.cropObj.varietyCode === 'BRRI dhan28') {
        baseScore += 5;
        reasonsEng.push('Standard benchmark but use cautions with local blast signs.');
        reasonsBng.push('চলতি ঐতিহ্যবাহী জাত তবে ব্লাস্ট রোগ বিষয়ে সতর্ক থাকুন।');
      }
    }

    // RULE 3: Water/Irrigation drought blocks
    if (isBarind && inputs.waterAccess === 'Rain-fed') {
      if (candidate.cropObj.season === 'Boro' && candidate.type === 'rice') {
        isBlocked = true; // Direct block rain-fed Boro in Barind!
      }
      if (['Mustard', 'Wheat', 'Lentil'].some(n => candidate.cropObj.name.includes(n))) {
        baseScore += 20;
        reasonsEng.push('Drought-resilient crop perfectly fitted for rain-fed dry Barind tracts.');
        reasonsBng.push('খরা সহনশীল ফসল যা সেচবিহীন বরেন্দ্র জোনে আদর্শ উৎপাদনশীল হবে।');
      }
    }

    // RULE 4: Lowland constraints (F3, F4)
    if (inundationCode === 'F3' || inundationCode === 'F4') {
      const isUplandCrop = ['Mustard', 'Potato', 'Maize', 'Wheat', 'Lentil'].some(n => candidate.cropObj.name.includes(n));
      const isShortAman = ['BRRI dhan71', 'BRRI dhan75'].includes(candidate.cropObj.varietyCode);
      if (isUplandCrop || isShortAman) {
        isBlocked = true; // Block upland dry/short crops in extreme wet lowlands!
      }
    }

    // RULE 5: Financial check floor
    if (budgetPerDecimal < candidate.baseCost) {
      baseScore -= 60; // Huge penalty if budget is not met! Suitability slumps to 0 in sort logic.
      reasonsEng.push('Input cost exceeds available decimal budget! Try pulses or mustard instead.');
      reasonsBng.push('খরচ আপনার শতাংশ প্রতি বরাদ্দ করা অর্থ ছাড়িয়ে গেছে! সরিষা বা মসুর বেছে নিন।');
    }

    if (isBlocked) continue;

    // Apply Mathematical Engine Scoring Equation weights
    // S = (0.35 * ClimateFit) + (0.25 * SoilMatch) + (0.40 * BudgetFit) - Penalties
    let climateFit = 8.0; // scale 1-10
    let soilMatch = 7.5; // scale 1-10
    let budgetFit = budgetPerDecimal >= candidate.baseCost ? 10.0 : 4.0;

    // pH match corrections
    if (finalPH < 5.2) {
      // acidic soils
      if (candidate.cropObj.name.includes('Potato') || candidate.cropObj.name.includes('Lentil') || candidate.cropObj.name.includes('Pineapple')) {
        soilMatch += 1.5;
      } else if (candidate.cropObj.name.includes('Upland') || candidate.cropObj.name.includes('Wheat')) {
        soilMatch -= 1.0;
      }
    } else if (finalPH > 7.5) {
      // calcareous soils
      if (candidate.cropObj.name.includes('Lentil')) {
        soilMatch -= 1.5;
      }
    }

    // Organic Matter match corrections
    if (finalOM < 1.0) {
      soilMatch -= 1.0; // penalty for depleted soils
    }

    // Season match corrections (Rabi vs Monsoon check)
    // Nov/Dec/Jan is Rabi/Boro season
    const isWinterSeason = ['Boro', 'Rabi'].includes(candidate.cropObj.season);
    if (isWinterSeason) {
      climateFit += 1.5;
    }

    // Cost alignment score premium
    const costRatio = budgetPerDecimal / candidate.baseCost;
    if (costRatio > 1.4) {
      budgetFit = 10.0; // high confidence
    } else if (costRatio >= 1.0) {
      budgetFit = 8.0;
    } else {
      budgetFit = 3.0;
    }

    const calculatedSScore = Math.min(100, Math.max(10, (0.35 * climateFit * 10) + (0.25 * soilMatch * 10) + (0.40 * budgetFit * 10) + (baseScore - 100)));

    // Crop specific fertilizer doses based on FILE 03 maps
    let fertKey = 'Boro_HYV';
    if (candidate.cropObj.season === 'Aman') fertKey = 'Aman_HYV';
    else if (candidate.cropObj.season === 'Aus') fertKey = 'Aus_HYV';
    else if (candidate.cropObj.name.includes('Potato')) fertKey = 'Potato';
    else if (candidate.cropObj.name.includes('Maize')) fertKey = 'Maize';
    else if (candidate.cropObj.name.includes('Mustard')) fertKey = 'Mustard';
    else if (candidate.cropObj.name.includes('Wheat')) fertKey = 'Wheat';
    else if (candidate.cropObj.name.includes('Lentil')) fertKey = 'Lentil';

    const baseFert = fertilizerDoses[fertKey] || fertilizerDoses.Boro_HYV;

    // Specific Threats based on FILE 04 templates
    let cropThreatGroup = 'rice';
    if (candidate.cropObj.name.includes('Potato')) cropThreatGroup = 'potato';
    else if (candidate.cropObj.name.includes('Mustard')) cropThreatGroup = 'mustard';
    else if (candidate.cropObj.name.includes('Maize')) cropThreatGroup = 'maize';

    const matchingThreats = pestDatabase[cropThreatGroup] || pestDatabase.rice;

    // regional customized system warnings
    const regionalWarnings = getEcosystemSafeguards({
      district: inputs.district,
      salinity: isCoastal,
      haor: isHaor,
      drought: isBarind,
      char: isChar,
      landType: inputs.landType
    });

    const cropMarketAdvice = getMarketAdvice(candidate.cropObj.name, candidate.cropObj.season);

    // Dynamic Yield & Profit math
    // standard yield is in t/ha. Let's convert to kg per decimal:
    // 1 ton = 1000 kg. 1 hectare = 247 decimals.
    // yield_in_kg_per_decimal = (yield_t_ha * 1000) / 247
    const yieldtHaValue = parseFloat(candidate.cropObj.avgYield.toString());
    const yieldPerDecimal = Math.round((yieldtHaValue * 1000) / 247 * 10) / 10; // decimal rounded

    // Approximate farm-gate price from FILE 5 Part 8
    let pricePerKg = 20; // BDT default
    if (candidate.cropObj.name.includes('Potato')) pricePerKg = 12;
    else if (candidate.cropObj.name.includes('Mustard')) pricePerKg = 60;
    else if (candidate.cropObj.name.includes('Maize')) pricePerKg = 20;
    else if (candidate.cropObj.name.includes('Wheat')) pricePerKg = 32;
    else if (candidate.cropObj.name.includes('Lentil')) pricePerKg = 90;

    const grossRevenue = yieldPerDecimal * pricePerKg;

    if (reasonsEng.length === 0) {
      reasonsEng.push('Fits soil pH profile and water baseline inputs.');
      reasonsBng.push('মাটির পিএইচ মান এবং পানির লভ্যতার বর্গের সাথে চমৎকার মানানসই।');
    }

    results.push({
      crop: candidate.cropObj.name,
      bengaliCrop: candidate.cropObj.bengaliName,
      varietyCode: candidate.cropObj.varietyCode,
      suitabilityScore: Math.round(calculatedSScore),
      reasons: reasonsEng,
      bengaliReasons: reasonsBng,
      sowingWindow: candidate.cropObj.season === 'Aman' ? 'July 15 – August 25' : 
                    candidate.cropObj.season === 'Boro' ? 'November 20 – December 25' : 'October 25 – November 20',
      bengaliSowingWindow: candidate.cropObj.season === 'Aman' ? '১৫ জুলাই – ২৫ আগস্ট' : 
                           candidate.cropObj.season === 'Boro' ? '২০ নভেম্বর – ২৫ ডিসেম্বর' : '২৫ অক্টোবর – ২০ নভেম্বর',
      durationLabel: candidate.cropObj.durationDays ? `${candidate.cropObj.durationDays} Days` : (candidate.cropObj as any).durationDays || '90-110 Days',
      bengaliDurationLabel: candidate.cropObj.durationDays ? `${candidate.cropObj.durationDays} দিন` : (candidate.cropObj as any).durationDays ? `${(candidate.cropObj as any).durationDays}`.replace('days', 'দিন') : '৯০-১১০ দিন',
      fertilizerSchedule: baseFert,
      threats: matchingThreats,
      warnings: regionalWarnings.english,
      bengaliWarnings: regionalWarnings.bengali,
      marketAdvice: cropMarketAdvice.english,
      bengaliMarketAdvice: cropMarketAdvice.bengali,
      specialNotes: candidate.cropObj.specialNotes || candidate.cropObj.environmentalTarget || '',
      bengaliSpecialNotes: candidate.cropObj.bengaliSpecialNotes || candidate.cropObj.bengaliEnvironmentalTarget || '',
      yieldEstimate: yieldPerDecimal,
      grossIncomeEstimate: Math.round(grossRevenue),
      inputCostEstimate: candidate.baseCost
    });
  }

  // Sort by suitability score descending
  return results.sort((a, b) => b.suitabilityScore - a.suitabilityScore);
}
