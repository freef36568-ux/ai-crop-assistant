import { aiService } from '../services/aiService.js';

// Agronomic data constants for Indian agro-climatic conditions
const CROP_AGRONOMY_DATA = {
  tomato: {
    name: 'Tomato',
    idealPh: [6.0, 7.0],
    soilTypes: ['Sandy Loam', 'Clay Loam', 'Alluvial', 'Red Soil'],
    seasons: ['Rabi', 'Kharif', 'Zaid'],
    waterNeed: 'Medium',
    durationDays: '110-130',
    npkKgPerAcre: { n: 50, p: 25, k: 30 },
    waterRequirementMm: 600,
    waterLitersPerAcreDay: 14000,
    yieldQuintalPerAcre: [160, 240],
    avgCostPerAcre: 45000,
    modalPricePerQuintal: 2200,
    stages: [
      { name: 'Nursery & Land Preparation', days: '0-25 DAS', task: 'Raise nursery beds with FYM; treat seeds with Trichoderma.' },
      { name: 'Transplanting & Establishment', days: '25-40 DAS', task: 'Transplant 25-day seedlings; apply basal DAP 50kg + MOP 25kg.' },
      { name: 'Vegetative Growth & Staking', days: '40-60 DAS', task: 'Erect bamboo stakes; apply first Urea top-dress (25kg/acre).' },
      { name: 'Flowering & Early Fruit Set', days: '60-80 DAS', task: 'Spray micronutrients (Boron 1g/L); maintain consistent moisture.' },
      { name: 'Fruit Enlargement & Harvesting', days: '80-120 DAS', task: 'Harvest at breaker/pink stage every 3-4 days; second Urea split.' }
    ]
  },
  rice: {
    name: 'Rice (Paddy)',
    idealPh: [5.5, 6.8],
    soilTypes: ['Clay', 'Clay Loam', 'Alluvial', 'Black Soil'],
    seasons: ['Kharif', 'Rabi'],
    waterNeed: 'High',
    durationDays: '120-140',
    npkKgPerAcre: { n: 48, p: 24, k: 24 },
    waterRequirementMm: 1200,
    waterLitersPerAcreDay: 28000,
    yieldQuintalPerAcre: [22, 30],
    avgCostPerAcre: 24000,
    modalPricePerQuintal: 2350,
    stages: [
      { name: 'Nursery & Puddling', days: '0-25 DAS', task: 'Level and puddle main field; incorporate green manure / FYM.' },
      { name: 'Transplanting', days: '25-35 DAS', task: 'Plant 2-3 seedlings/hill; apply basal DAP + Zinc Sulphate (10kg).' },
      { name: 'Tillering Stage', days: '35-60 DAS', task: 'Apply 1st top dress Urea (30kg/acre); maintain 2-3 cm water depth.' },
      { name: 'Panicle Initiation & Flowering', days: '60-90 DAS', task: 'Apply 2nd top dress Urea + MOP; prevent water stress.' },
      { name: 'Grain Filling & Maturity', days: '90-130 DAS', task: 'Drain water 10 days before harvest when 85% grains turn golden.' }
    ]
  },
  cotton: {
    name: 'Cotton',
    idealPh: [6.5, 8.0],
    soilTypes: ['Black Soil', 'Deep Alluvial', 'Clay Loam'],
    seasons: ['Kharif'],
    waterNeed: 'Medium',
    durationDays: '150-180',
    npkKgPerAcre: { n: 48, p: 24, k: 24 },
    waterRequirementMm: 700,
    waterLitersPerAcreDay: 16000,
    yieldQuintalPerAcre: [8, 14],
    avgCostPerAcre: 28000,
    modalPricePerQuintal: 7200,
    stages: [
      { name: 'Deep Ploughing & Sowing', days: '0-20 DAS', task: 'Deep plough black soil; sow acid-delinted seeds with basal DAP.' },
      { name: 'Square Formation', days: '40-60 DAS', task: 'Weeding, earthing up, and first top-dressing of Urea (30kg/acre).' },
      { name: 'Flowering & Boll Setting', days: '60-100 DAS', task: 'Foliar spray of 19:19:19 + Potassium Nitrate; scout for bollworms.' },
      { name: 'Boll Development & Bursting', days: '100-140 DAS', task: 'Maintain dry soil surface; monitor whitefly and jassids.' },
      { name: 'Picking (Harvesting)', days: '140-180 DAS', task: 'Pick clean, dried bolls in morning hours; avoid leaf debris.' }
    ]
  },
  chilli: {
    name: 'Chilli',
    idealPh: [6.2, 7.5],
    soilTypes: ['Black Soil', 'Red Loam', 'Sandy Loam'],
    seasons: ['Kharif', 'Rabi'],
    waterNeed: 'Medium',
    durationDays: '130-160',
    npkKgPerAcre: { n: 45, p: 25, k: 25 },
    waterRequirementMm: 650,
    waterLitersPerAcreDay: 15000,
    yieldQuintalPerAcre: [15, 25],
    avgCostPerAcre: 50000,
    modalPricePerQuintal: 18500,
    stages: [
      { name: 'Nursery & Land Prep', days: '0-35 DAS', task: 'Prepare raised nursery; apply neem cake (100kg/acre) in main field.' },
      { name: 'Transplanting', days: '35-45 DAS', task: 'Transplant 35-day seedlings; apply basal NPK.' },
      { name: 'Vegetative & Staking', days: '45-75 DAS', task: 'Install yellow sticky traps; spray neem oil for thrips/mites.' },
      { name: 'Flowering & Pod Formation', days: '75-110 DAS', task: 'Split Urea application; spray NAA (Plano-fix) to reduce flower drop.' },
      { name: 'Green & Red Chilli Picking', days: '110-160 DAS', task: 'Regular harvests every 10-12 days; dry red pods on clean tarpaulins.' }
    ]
  },
  wheat: {
    name: 'Wheat',
    idealPh: [6.0, 7.5],
    soilTypes: ['Alluvial', 'Clay Loam', 'Black Soil'],
    seasons: ['Rabi'],
    waterNeed: 'Medium',
    durationDays: '115-135',
    npkKgPerAcre: { n: 48, p: 24, k: 16 },
    waterRequirementMm: 450,
    waterLitersPerAcreDay: 12000,
    yieldQuintalPerAcre: [18, 26],
    avgCostPerAcre: 18000,
    modalPricePerQuintal: 2425,
    stages: [
      { name: 'Sowing & Crown Root (CRI)', days: '0-25 DAS', task: 'Sow certified seed with Seed Drill; 1st irrigation at 21 DAS (Critical CRI).' },
      { name: 'Tillering Stage', days: '25-45 DAS', task: 'Apply 1st split Urea (30kg/acre); weed control with 2,4-D / Metsulfuron.' },
      { name: 'Jointing & Booting', days: '45-70 DAS', task: '2nd irrigation at jointing; apply remaining Nitrogen.' },
      { name: 'Heading & Flowering', days: '70-90 DAS', task: 'Inspect for yellow/brown rust; 3rd irrigation at flowering.' },
      { name: 'Dough Stage & Harvest', days: '90-130 DAS', task: 'Final light irrigation at milking; harvest when grain moisture < 12%.' }
    ]
  },
  potato: {
    name: 'Potato',
    idealPh: [5.2, 6.5],
    soilTypes: ['Sandy Loam', 'Alluvial', 'Well-Drained Loam'],
    seasons: ['Rabi'],
    waterNeed: 'Medium',
    durationDays: '90-110',
    npkKgPerAcre: { n: 60, p: 35, k: 45 },
    waterRequirementMm: 500,
    waterLitersPerAcreDay: 14000,
    yieldQuintalPerAcre: [100, 160],
    avgCostPerAcre: 40000,
    modalPricePerQuintal: 1450,
    stages: [
      { name: 'Seed Tuber Prep & Planting', days: '0-15 DAS', task: 'Sprout certified seed tubers; plant on ridges with basal NPK.' },
      { name: 'Emergence & Early Vegetative', days: '15-30 DAS', task: 'Light irrigation; first earthing up when plants are 15cm tall.' },
      { name: 'Tuber Initiation & Earthing Up', days: '30-50 DAS', task: 'Thorough earthing up to prevent greening; apply Urea split.' },
      { name: 'Tuber Bulking', days: '50-80 DAS', task: 'Maintain optimal moisture; preventive spray for Late Blight.' },
      { name: 'Dehaulming & Harvest', days: '80-105 DAS', task: 'Cut foliage 10 days before harvest to harden skin; cure tubers in shade.' }
    ]
  },
  groundnut: {
    name: 'Groundnut (Peanut)',
    idealPh: [6.0, 7.2],
    soilTypes: ['Sandy Loam', 'Red Sandy Soil', 'Light Alluvial'],
    seasons: ['Kharif', 'Rabi', 'Zaid'],
    waterNeed: 'Low',
    durationDays: '105-125',
    npkKgPerAcre: { n: 10, p: 20, k: 25 },
    waterRequirementMm: 450,
    waterLitersPerAcreDay: 10000,
    yieldQuintalPerAcre: [10, 16],
    avgCostPerAcre: 22000,
    modalPricePerQuintal: 6800,
    stages: [
      { name: 'Seed Treatment & Sowing', days: '0-20 DAS', task: 'Treat kernels with Rhizobium culture; sow in well-pulverized beds.' },
      { name: 'Vegetative & Pegging', days: '20-45 DAS', task: 'Apply Gypsum (200kg/acre) at flowering for calcium/pod development.' },
      { name: 'Pod Development', days: '45-80 DAS', task: 'Do NOT disturb soil after peg penetration; irrigate at pod filling.' },
      { name: 'Pod Maturation & Harvest', days: '80-115 DAS', task: 'Harvest when inside shell turns dark brown; dry pods in sun.' }
    ]
  },
  sugarcane: {
    name: 'Sugarcane',
    idealPh: [6.5, 7.8],
    soilTypes: ['Deep Loam', 'Clay Loam', 'Alluvial', 'Black Soil'],
    seasons: ['Kharif', 'Rabi'],
    waterNeed: 'High',
    durationDays: '330-365',
    npkKgPerAcre: { n: 110, p: 35, k: 45 },
    waterRequirementMm: 1800,
    waterLitersPerAcreDay: 26000,
    yieldQuintalPerAcre: [350, 500],
    avgCostPerAcre: 55000,
    modalPricePerQuintal: 350,
    stages: [
      { name: 'Sett Planting & Germination', days: '0-35 DAS', task: 'Dip two-budded setts in Carbendazim; place in furrows with basal DAP.' },
      { name: 'Tillering Phase', days: '35-100 DAS', task: 'First earthing up; apply 1st split Urea (40kg/acre); trash mulching.' },
      { name: 'Grand Growth Phase', days: '100-240 DAS', task: 'Heavy water and nutrient uptake; wrap canes to prevent lodging.' },
      { name: 'Ripening & Maturation', days: '240-330 DAS', task: 'Withhold irrigation 15 days before harvest to maximize brix sugar.' },
      { name: 'Harvesting', days: '330-365 DAS', task: 'Cut canes at ground level; supply to sugar mill within 24 hours.' }
    ]
  },
  banana: {
    name: 'Banana',
    idealPh: [6.0, 7.5],
    soilTypes: ['Rich Alluvial', 'Clay Loam', 'Volcanic Soil'],
    seasons: ['Kharif', 'Zaid', 'Rabi'],
    waterNeed: 'High',
    durationDays: '300-360',
    npkKgPerAcre: { n: 80, p: 25, k: 100 },
    waterRequirementMm: 1500,
    waterLitersPerAcreDay: 22000,
    yieldQuintalPerAcre: [250, 400],
    avgCostPerAcre: 70000,
    modalPricePerQuintal: 2100,
    stages: [
      { name: 'Sucker Planting & Rooting', days: '0-45 DAP', task: 'Plant disease-free sword suckers or tissue culture; basal FYM 10kg/pit.' },
      { name: 'Active Vegetative Growth', days: '45-150 DAP', task: 'Monthly fertigation of N and K; remove unwanted side suckers (desuckering).' },
      { name: 'Shooting & Flower Emergence', days: '150-240 DAP', task: 'Apply MOP; cover bunch with perforated polypropylene sleeve.' },
      { name: 'Bunch Development & Propping', days: '240-300 DAP', task: 'Prop heavy pseudostems with double bamboo poles to prevent toppling.' },
      { name: 'Bunch Harvesting', days: '300-360 DAP', task: 'Harvest at 75-80% maturity when angles of fingers become rounded.' }
    ]
  },
  mango: {
    name: 'Mango',
    idealPh: [5.5, 7.5],
    soilTypes: ['Deep Red Loam', 'Alluvial', 'Lateritic Loam'],
    seasons: ['Zaid', 'Kharif'],
    waterNeed: 'Low',
    durationDays: 'Perennial',
    npkKgPerAcre: { n: 40, p: 20, k: 40 },
    waterRequirementMm: 800,
    waterLitersPerAcreDay: 12000,
    yieldQuintalPerAcre: [40, 80],
    avgCostPerAcre: 30000,
    modalPricePerQuintal: 4500,
    stages: [
      { name: 'Post-Harvest Pruning & Manuring', days: 'July-Aug', task: 'Apply FYM 50kg/tree + NPK ring application; prune dead wood.' },
      { name: 'Vegetative Flush Management', days: 'Sept-Nov', task: 'Withhold irrigation to induce flower bud differentiation.' },
      { name: 'Flowering & Panicle Emergence', days: 'Dec-Feb', task: 'Spray Imidacloprid + Hexaconazole to protect against hoppers and Powdery Mildew.' },
      { name: 'Fruit Development & Sizing', days: 'March-April', task: 'Regular light irrigation to prevent premature fruit drop; apply Potassium.' },
      { name: 'Fruit Maturity & Harvesting', days: 'May-June', task: 'Harvest with 8-10mm pedicel attached using mechanical clippers.' }
    ]
  }
};

export const farmingController = {
  // 1. SMART CROP RECOMMENDATION
  recommendCrops(req, res) {
    try {
      const {
        soilType = 'Alluvial',
        ph = 6.5,
        nitrogen = 280,
        phosphorus = 20,
        potassium = 150,
        season = 'Kharif',
        waterAvailability = 'Medium',
        rainfall = 650,
      } = req.body || {};

      const numPh = parseFloat(ph) || 6.5;
      const numN = parseFloat(nitrogen) || 280;
      const numP = parseFloat(phosphorus) || 20;
      const numK = parseFloat(potassium) || 150;

      const scoredCrops = Object.entries(CROP_AGRONOMY_DATA).map(([key, data]) => {
        let score = 70; // baseline

        // Soil type match
        if (data.soilTypes.some((st) => st.toLowerCase().includes(soilType.toLowerCase()))) {
          score += 12;
        }

        // pH match
        if (numPh >= data.idealPh[0] && numPh <= data.idealPh[1]) {
          score += 10;
        } else {
          const diff = Math.min(Math.abs(numPh - data.idealPh[0]), Math.abs(numPh - data.idealPh[1]));
          score -= Math.min(diff * 5, 15);
        }

        // Season match
        if (data.seasons.includes(season)) {
          score += 10;
        } else {
          score -= 15;
        }

        // Water availability
        if (waterAvailability === 'Low' && data.waterNeed === 'High') score -= 20;
        if (waterAvailability === 'High' && data.waterNeed === 'High') score += 8;
        if (waterAvailability === 'Low' && data.waterNeed === 'Low') score += 10;

        // Cap score
        const finalScore = Math.max(35, Math.min(98, Math.round(score)));

        return {
          id: key,
          cropName: data.name,
          suitabilityScore: finalScore,
          waterNeed: data.waterNeed,
          durationDays: data.durationDays,
          idealPhRange: `${data.idealPh[0]} - ${data.idealPh[1]}`,
          expectedYieldAcre: `${data.yieldQuintalPerAcre[0]} - ${data.yieldQuintalPerAcre[1]} Quintals`,
          profitEstimateAcre: `₹${(data.yieldQuintalPerAcre[0] * data.modalPricePerQuintal - data.avgCostPerAcre).toLocaleString('en-IN')} - ₹${(data.yieldQuintalPerAcre[1] * data.modalPricePerQuintal - data.avgCostPerAcre).toLocaleString('en-IN')}`,
          recommendedNpk: `${data.npkKgPerAcre.n} N : ${data.npkKgPerAcre.p} P : ${data.npkKgPerAcre.k} K`,
          keyAdvice: `Best for ${season} season in ${soilType} soils. Optimal pH between ${data.idealPh[0]} and ${data.idealPh[1]}.`
        };
      });

      scoredCrops.sort((a, b) => b.suitabilityScore - a.suitabilityScore);

      return res.json({
        status: 'success',
        inputParameters: { soilType, ph: numPh, nitrogen: numN, phosphorus: numP, potassium: numK, season, waterAvailability },
        topRecommendations: scoredCrops.slice(0, 5),
        allCrops: scoredCrops
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  // 2. SOIL HEALTH ANALYSIS
  analyzeSoil(req, res) {
    try {
      const {
        ph = 6.8,
        ec = 0.65,
        oc = 0.55,
        nitrogen = 260,
        phosphorus = 18,
        potassium = 160,
        soilType = 'Black Soil',
      } = req.body || {};

      const numPh = parseFloat(ph) || 6.8;
      const numEc = parseFloat(ec) || 0.65;
      const numOc = parseFloat(oc) || 0.55;
      const numN = parseFloat(nitrogen) || 260;
      const numP = parseFloat(phosphorus) || 18;
      const numK = parseFloat(potassium) || 160;

      // Status calculations
      const phStatus = numPh < 6.0 ? 'Acidic' : numPh > 7.5 ? 'Alkaline' : 'Optimal Neutral';
      const ecStatus = numEc < 1.0 ? 'Normal (Non-saline)' : numEc < 2.0 ? 'Critical' : 'Saline';
      const ocStatus = numOc < 0.5 ? 'Low' : numOc < 0.75 ? 'Medium' : 'High';
      const nStatus = numN < 280 ? 'Low' : numN < 560 ? 'Medium' : 'High';
      const pStatus = numP < 10 ? 'Low' : numP < 25 ? 'Medium' : 'High';
      const kStatus = numK < 110 ? 'Low' : numK < 280 ? 'Medium' : 'High';

      // Soil Health Score out of 100
      let healthScore = 50;
      if (phStatus === 'Optimal Neutral') healthScore += 18;
      else healthScore += 8;

      if (ecStatus === 'Normal (Non-saline)') healthScore += 12;
      else if (ecStatus === 'Critical') healthScore += 4;

      if (ocStatus === 'High') healthScore += 15;
      else if (ocStatus === 'Medium') healthScore += 10;
      else healthScore += 4;

      if (nStatus === 'Medium' || nStatus === 'High') healthScore += 12;
      else healthScore += 5;

      if (pStatus === 'Medium' || pStatus === 'High') healthScore += 12;
      else healthScore += 5;

      if (kStatus === 'Medium' || kStatus === 'High') healthScore += 12;
      else healthScore += 5;

      healthScore = Math.min(96, Math.max(30, healthScore));

      const amendments = [];
      if (numPh < 6.0) amendments.push('Apply Agricultural Lime (calcium carbonate) @ 250 kg/acre to neutralize soil acidity.');
      if (numPh > 7.8) amendments.push('Apply Agricultural Gypsum @ 300 kg/acre and sulphur to lower soil alkalinity and displace sodium.');
      if (numOc < 0.5) amendments.push('Incorporate 4-5 tons of Farmyard Manure (FYM) or 2 tons of Vermicompost per acre before sowing.');
      if (numN < 280) amendments.push('Inoculate seeds with Azotobacter or Rhizobium bio-fertilizer to naturally fix atmospheric nitrogen.');
      if (numP < 10) amendments.push('Apply Phosphate Solubilizing Bacteria (PSB) @ 2kg/acre along with rock phosphate or DAP.');
      if (numK < 110) amendments.push('Incorporate Potassium Mobilizing Biofertilizers (KMB) and apply Muriate of Potash (MOP).');
      if (amendments.length === 0) amendments.push('Soil fertility balance is excellent! Maintain with regular organic mulching.');

      return res.json({
        status: 'success',
        soilHealthScore: healthScore,
        category: healthScore >= 80 ? 'Excellent Fertility' : healthScore >= 60 ? 'Good / Moderate' : 'Needs Nutrient Amendments',
        metrics: {
          ph: { value: numPh, status: phStatus, ideal: '6.0 - 7.5', unit: 'pH' },
          ec: { value: numEc, status: ecStatus, ideal: '< 1.0', unit: 'dS/m' },
          organicCarbon: { value: numOc, status: ocStatus, ideal: '> 0.75', unit: '%' },
          nitrogen: { value: numN, status: nStatus, ideal: '280 - 560', unit: 'kg/ha' },
          phosphorus: { value: numP, status: pStatus, ideal: '10 - 25', unit: 'kg/ha' },
          potassium: { value: numK, status: kStatus, ideal: '110 - 280', unit: 'kg/ha' },
        },
        amendments,
        soilType
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  // 3. SMART IRRIGATION
  smartIrrigation(req, res) {
    try {
      const {
        crop = 'Tomato',
        growthStage = 'Flowering & Early Fruit Set',
        soilType = 'Black Soil',
        areaAcres = 1,
        irrigationMethod = 'Drip Irrigation',
        temperature = 32,
        recentRainfall = 0,
      } = req.body || {};

      const cropKey = Object.keys(CROP_AGRONOMY_DATA).find((k) =>
        k.toLowerCase() === crop.toLowerCase() || CROP_AGRONOMY_DATA[k].name.toLowerCase().includes(crop.toLowerCase())
      ) || 'tomato';

      const cropInfo = CROP_AGRONOMY_DATA[cropKey];
      const baseDailyLiters = cropInfo.waterLitersPerAcreDay;

      // Stage factor
      let stageFactor = 1.0;
      if (growthStage.toLowerCase().includes('nursery') || growthStage.toLowerCase().includes('seedling')) stageFactor = 0.5;
      if (growthStage.toLowerCase().includes('vegetative')) stageFactor = 0.85;
      if (growthStage.toLowerCase().includes('flower') || growthStage.toLowerCase().includes('boll') || growthStage.toLowerCase().includes('pod')) stageFactor = 1.25;
      if (growthStage.toLowerCase().includes('matur') || growthStage.toLowerCase().includes('harvest')) stageFactor = 0.6;

      // Temp factor
      const tempFactor = temperature > 35 ? 1.25 : temperature > 30 ? 1.1 : 0.95;

      // Method efficiency
      let methodEfficiency = 0.90; // Drip
      if (irrigationMethod.toLowerCase().includes('sprinkler')) methodEfficiency = 0.75;
      if (irrigationMethod.toLowerCase().includes('surface') || irrigationMethod.toLowerCase().includes('furrow')) methodEfficiency = 0.60;

      // Calculate requirement
      const effectiveLitersPerAcre = Math.round((baseDailyLiters * stageFactor * tempFactor) / methodEfficiency);
      const totalDailyLiters = Math.round(effectiveLitersPerAcre * (parseFloat(areaAcres) || 1));

      // Rain offset
      const rainOffset = parseFloat(recentRainfall) > 15 ? 'Recent rainfall (>15mm) meets immediate needs. Skip watering for 24-48 hours.' : 'Normal scheduled watering recommended.';

      // Runtime estimate (for drip assuming 4 liters/hour per dripper, 4000 drippers/acre)
      const hoursRuntime = (effectiveLitersPerAcre / (4000 * 4)).toFixed(1);

      return res.json({
        status: 'success',
        crop: cropInfo.name,
        areaAcres: parseFloat(areaAcres) || 1,
        dailyWaterLitersPerAcre: effectiveLitersPerAcre,
        totalDailyWaterLiters: totalDailyLiters,
        irrigationMethod,
        growthStage,
        wateringInterval: soilType.toLowerCase().includes('sandy') ? 'Every day' : soilType.toLowerCase().includes('black') ? 'Every 2-3 days' : 'Every 1-2 days',
        recommendedRuntime: irrigationMethod.toLowerCase().includes('drip') ? `${hoursRuntime} hours per session` : '3-4 hours per furrow cycle',
        rainfallStatus: rainOffset,
        conservationTips: [
          'Apply organic straw/leaf mulching around root zones to cut evaporation loss by 35%.',
          'Operate drip irrigation early in the morning (6 AM - 9 AM) or late afternoon to maximize absorption.',
          'Inspect drip lateral pipes and emitters bi-weekly for mineral scale clogging.'
        ]
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  // 4. FERTILIZER ADVISOR
  fertilizerAdvisor(req, res) {
    try {
      const {
        crop = 'Tomato',
        areaAcres = 1,
        soilN = 'Medium',
        soilP = 'Medium',
        soilK = 'Medium',
      } = req.body || {};

      const cropKey = Object.keys(CROP_AGRONOMY_DATA).find((k) =>
        k.toLowerCase() === crop.toLowerCase() || CROP_AGRONOMY_DATA[k].name.toLowerCase().includes(crop.toLowerCase())
      ) || 'tomato';

      const cropInfo = CROP_AGRONOMY_DATA[cropKey];
      const area = parseFloat(areaAcres) || 1;

      // Adjust NPK based on soil fertility tests
      const nMultiplier = soilN === 'Low' ? 1.25 : soilN === 'High' ? 0.75 : 1.0;
      const pMultiplier = soilP === 'Low' ? 1.25 : soilP === 'High' ? 0.75 : 1.0;
      const kMultiplier = soilK === 'Low' ? 1.25 : soilK === 'High' ? 0.75 : 1.0;

      const targetN = Math.round(cropInfo.npkKgPerAcre.n * nMultiplier * area);
      const targetP = Math.round(cropInfo.npkKgPerAcre.p * pMultiplier * area);
      const targetK = Math.round(cropInfo.npkKgPerAcre.k * kMultiplier * area);

      // Fertilizer calculation (DAP provides 18% N, 46% P2O5; Urea provides 46% N; MOP provides 60% K2O)
      const dapKg = Math.round((targetP / 0.46));
      const nFromDap = Math.round(dapKg * 0.18);
      const remainingN = Math.max(0, targetN - nFromDap);
      const ureaKg = Math.round(remainingN / 0.46);
      const mopKg = Math.round(targetK / 0.60);

      const schedule = [
        {
          stage: 'Basal Application (At Sowing/Transplanting)',
          fertilizers: `${Math.round(dapKg * 0.5)} kg DAP + ${Math.round(mopKg * 0.5)} kg MOP + ${Math.round(ureaKg * 0.25)} kg Urea`,
          note: 'Place 5cm below and beside seeds/seedlings to prevent burn.'
        },
        {
          stage: 'First Top Dressing (25-30 Days After Sowing)',
          fertilizers: `${Math.round(ureaKg * 0.45)} kg Urea + Zinc Sulphate (5 kg/acre)`,
          note: 'Apply during active vegetative tillering/branching.'
        },
        {
          stage: 'Second Top Dressing / Flowering (50-60 Days)',
          fertilizers: `${Math.round(ureaKg * 0.30)} kg Urea + ${Math.round(mopKg * 0.5)} kg MOP`,
          note: 'Promotes flower retention and healthy fruit/grain setting.'
        }
      ];

      return res.json({
        status: 'success',
        crop: cropInfo.name,
        areaAcres: area,
        totalRequirementKg: { nitrogen: targetN, phosphorus: targetP, potassium: targetK },
        commercialBags: {
          ureaBags50kg: Math.ceil(ureaKg / 50),
          dapBags50kg: Math.ceil(dapKg / 50),
          mopBags50kg: Math.ceil(mopKg / 50),
        },
        exactKg: { urea: ureaKg, dap: dapKg, mop: mopKg },
        applicationSchedule: schedule,
        organicAlternatives: [
          `Farmyard Manure (FYM): ${Math.round(4 * area)} Tons/acre incorporated during summer tillage.`,
          `Vermicompost: ${Math.round(1.5 * area)} Tons/acre as basal dose.`,
          `Neem Cake: ${Math.round(100 * area)} kg/acre to prevent subterranean pests and slow-release nitrogen.`
        ]
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  // 5. MARKET PRICE INTELLIGENCE
  getMarketPrices(req, res) {
    try {
      const { crop = '', state = '' } = req.query || {};

      const MARKET_DATA = [
        { crop: 'Tomato', variety: 'Hybrid / Roma', market: 'Madanapalle (AP)', state: 'Andhra Pradesh', minPrice: 1800, maxPrice: 2600, modalPrice: 2200, trend: 'up', change7d: '+8.5%', arrivalsTons: 125, updateDate: 'Today' },
        { crop: 'Cotton', variety: 'Medium Staple (Shankar-6)', market: 'Warangal (TG)', state: 'Telangana', minPrice: 6800, maxPrice: 7600, modalPrice: 7200, trend: 'up', change7d: '+3.2%', arrivalsTons: 84, updateDate: 'Today' },
        { crop: 'Rice (Paddy)', variety: 'Sona Masoori (Common)', market: 'Nizamabad (TG)', state: 'Telangana', minPrice: 2250, maxPrice: 2450, modalPrice: 2350, trend: 'stable', change7d: '+0.5%', arrivalsTons: 310, updateDate: 'Today' },
        { crop: 'Chilli', variety: 'Teja / Guntur Sannam', market: 'Guntur (AP)', state: 'Andhra Pradesh', minPrice: 16500, maxPrice: 21000, modalPrice: 18500, trend: 'up', change7d: '+5.4%', arrivalsTons: 95, updateDate: 'Today' },
        { crop: 'Wheat', variety: 'Sharbati / Lok-1', market: 'Indore (MP)', state: 'Madhya Pradesh', minPrice: 2300, maxPrice: 2600, modalPrice: 2425, trend: 'stable', change7d: '-0.8%', arrivalsTons: 420, updateDate: 'Today' },
        { crop: 'Potato', variety: 'Jyoti / Kufri Pukhraj', market: 'Agra (UP)', state: 'Uttar Pradesh', minPrice: 1200, maxPrice: 1650, modalPrice: 1450, trend: 'down', change7d: '-4.2%', arrivalsTons: 280, updateDate: 'Today' },
        { crop: 'Groundnut', variety: 'Pod (Bold)', market: 'Rajkot (GJ)', state: 'Gujarat', minPrice: 6200, maxPrice: 7300, modalPrice: 6800, trend: 'up', change7d: '+2.8%', arrivalsTons: 65, updateDate: 'Today' },
        { crop: 'Sugarcane', variety: 'Co 86032', market: 'Kolhapur (MH)', state: 'Maharashtra', minPrice: 320, maxPrice: 380, modalPrice: 350, trend: 'stable', change7d: '0.0%', arrivalsTons: 850, updateDate: 'Today' },
        { crop: 'Banana', variety: 'Grand Naine (G9)', market: 'Jalgaon (MH)', state: 'Maharashtra', minPrice: 1700, maxPrice: 2400, modalPrice: 2100, trend: 'up', change7d: '+6.1%', arrivalsTons: 110, updateDate: 'Today' },
        { crop: 'Mango', variety: 'Banganapalli / Alphonso', market: 'Vijayawada (AP)', state: 'Andhra Pradesh', minPrice: 3800, maxPrice: 5200, modalPrice: 4500, trend: 'stable', change7d: '+1.5%', arrivalsTons: 40, updateDate: 'Today' },
        { crop: 'Onion', variety: 'Red Nasik', market: 'Lasalgaon (MH)', state: 'Maharashtra', minPrice: 1900, maxPrice: 2700, modalPrice: 2350, trend: 'up', change7d: '+11.2%', arrivalsTons: 360, updateDate: 'Today' },
        { crop: 'Soybean', variety: 'Yellow (JS 335)', market: 'Nagpur (MH)', state: 'Maharashtra', minPrice: 4300, maxPrice: 4750, modalPrice: 4550, trend: 'stable', change7d: '-1.1%', arrivalsTons: 190, updateDate: 'Today' },
      ];

      let filtered = MARKET_DATA;
      if (crop) {
        filtered = filtered.filter((item) => item.crop.toLowerCase().includes(crop.toLowerCase()));
      }
      if (state) {
        filtered = filtered.filter((item) => item.state.toLowerCase().includes(state.toLowerCase()));
      }

      return res.json({
        status: 'success',
        lastUpdated: new Date().toISOString(),
        totalCommodities: filtered.length,
        commodities: filtered,
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  // 6. WEATHER INTELLIGENCE & FARMING ALERTS
  getWeatherIntelligence(req, res) {
    try {
      const weatherData = {
        current: {
          location: 'Agricultural Region, India',
          temperature: 31,
          feelsLike: 34,
          condition: 'Partly Sunny',
          humidity: 62,
          windSpeed: 11,
          windDirection: 'SW',
          rainProbability: 15,
          uvIndex: 7,
          dewPoint: 22,
          pressure: 1012,
        },
        sprayAdvisory: {
          status: 'Optimal',
          badgeColor: 'green',
          window: 'Best spraying window: 6:30 AM - 10:00 AM',
          reason: 'Wind speed is low (11 km/h) and rain probability is below 20%. Pesticides will absorb effectively without drift or washout.'
        },
        alerts: [
          {
            type: 'Rain Watch',
            severity: 'Low',
            title: 'Scattered Showers in 48h',
            description: 'Light rains (5-10mm) predicted day after tomorrow. Delay fertilizer top dressing until soil absorbs rain.'
          },
          {
            type: 'Pest Advisory',
            severity: 'Medium',
            title: 'High Humidity Fungal Risk',
            description: 'Night humidity (>78%) favors fungal spore germination. Check tomato and potato lower leaves for early blight spots.'
          }
        ],
        forecast7Days: [
          { day: 'Today', tempMax: 32, tempMin: 22, condition: 'Sunny', rain: '10%', wind: '11 km/h', spraySafe: true },
          { day: 'Tomorrow', tempMax: 33, tempMin: 23, condition: 'Partly Cloudy', rain: '20%', wind: '13 km/h', spraySafe: true },
          { day: 'Day 3', tempMax: 30, tempMin: 21, condition: 'Scattered Rain', rain: '65%', wind: '19 km/h', spraySafe: false },
          { day: 'Day 4', tempMax: 29, tempMin: 20, condition: 'Cloudy', rain: '30%', wind: '14 km/h', spraySafe: true },
          { day: 'Day 5', tempMax: 31, tempMin: 21, condition: 'Sunny', rain: '10%', wind: '10 km/h', spraySafe: true },
          { day: 'Day 6', tempMax: 32, tempMin: 22, condition: 'Sunny', rain: '5%', wind: '9 km/h', spraySafe: true },
          { day: 'Day 7', tempMax: 33, tempMin: 23, condition: 'Clear', rain: '5%', wind: '12 km/h', spraySafe: true },
        ]
      };

      return res.json({ status: 'success', weather: weatherData });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  // 7. FARMING CALENDAR
  getFarmingCalendar(req, res) {
    try {
      const { crop = 'Tomato' } = req.query || {};

      const cropKey = Object.keys(CROP_AGRONOMY_DATA).find((k) =>
        k.toLowerCase() === crop.toLowerCase() || CROP_AGRONOMY_DATA[k].name.toLowerCase().includes(crop.toLowerCase())
      ) || 'tomato';

      const cropInfo = CROP_AGRONOMY_DATA[cropKey];

      return res.json({
        status: 'success',
        crop: cropInfo.name,
        season: cropInfo.seasons.join(', '),
        totalDuration: `${cropInfo.durationDays} days`,
        schedule: cropInfo.stages,
        monthlyReminders: [
          'Calibrate seed drill and spray nozzles before season start.',
          'Test irrigation well water salinity before peak summer.',
          'Store harvest in moisture-proof ventilated sacks.'
        ]
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  // 8. YIELD ESTIMATION & REVENUE
  estimateYield(req, res) {
    try {
      const {
        crop = 'Tomato',
        areaAcres = 1,
        irrigationMethod = 'Drip Irrigation',
        variety = 'Hybrid',
        soilHealth = 'Good',
      } = req.body || {};

      const cropKey = Object.keys(CROP_AGRONOMY_DATA).find((k) =>
        k.toLowerCase() === crop.toLowerCase() || CROP_AGRONOMY_DATA[k].name.toLowerCase().includes(crop.toLowerCase())
      ) || 'tomato';

      const cropInfo = CROP_AGRONOMY_DATA[cropKey];
      const area = parseFloat(areaAcres) || 1;

      // Calculation multipliers
      let multiplier = 1.0;
      if (irrigationMethod.toLowerCase().includes('drip')) multiplier += 0.15;
      if (variety.toLowerCase().includes('hybrid')) multiplier += 0.12;
      if (soilHealth.toLowerCase().includes('excellent') || soilHealth.toLowerCase().includes('high')) multiplier += 0.10;
      if (soilHealth.toLowerCase().includes('low') || soilHealth.toLowerCase().includes('poor')) multiplier -= 0.15;

      const minYieldAcre = Math.round(cropInfo.yieldQuintalPerAcre[0] * multiplier);
      const maxYieldAcre = Math.round(cropInfo.yieldQuintalPerAcre[1] * multiplier);
      const avgYieldAcre = Math.round((minYieldAcre + maxYieldAcre) / 2);

      const totalYieldQuintals = Math.round(avgYieldAcre * area);
      const totalYieldTons = (totalYieldQuintals * 0.1).toFixed(1);

      const grossRevenue = totalYieldQuintals * cropInfo.modalPricePerQuintal;
      const totalCost = Math.round(cropInfo.avgCostPerAcre * area);
      const netProfit = Math.max(0, grossRevenue - totalCost);
      const roi = Math.round((netProfit / totalCost) * 100);

      return res.json({
        status: 'success',
        crop: cropInfo.name,
        areaAcres: area,
        yieldPerAcreQuintals: { min: minYieldAcre, max: maxYieldAcre, avg: avgYieldAcre },
        totalYieldQuintals,
        totalYieldTons,
        financials: {
          modalPricePerQuintal: cropInfo.modalPricePerQuintal,
          grossRevenue,
          totalCostOfCultivation: totalCost,
          netExpectedProfit: netProfit,
          returnOnInvestmentPercent: roi,
        },
        boostTips: [
          'Maintain balanced NPK ratio; avoid excessive nitrogen which creates vegetative leaf growth without fruit setting.',
          'Install micro-drip fertigation to save 30% fertilizer and increase yield by 20%.',
          'Use insect netting and yellow sticky traps to reduce viral vector damage.'
        ]
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  }
};
