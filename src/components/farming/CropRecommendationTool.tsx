import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { farmingService, CropRecommendationItem } from '../../services/farmingService';
import { Sprout, Sparkles, Droplets, Clock, TrendingUp, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

export const CropRecommendationTool: React.FC<{ onSelectCrop?: (cropName: string) => void }> = ({ onSelectCrop }) => {
  const { t } = useLanguage();

  const [soilType, setSoilType] = useState('Alluvial');
  const [ph, setPh] = useState<number>(6.8);
  const [nitrogen, setNitrogen] = useState<number>(280);
  const [phosphorus, setPhosphorus] = useState<number>(22);
  const [potassium, setPotassium] = useState<number>(180);
  const [season, setSeason] = useState('Kharif');
  const [waterAvailability, setWaterAvailability] = useState('Medium');

  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<CropRecommendationItem[] | null>(null);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const results = await farmingService.getCropRecommendations({
        soilType,
        ph,
        nitrogen,
        phosphorus,
        potassium,
        season,
        waterAvailability,
      });
      setRecommendations(results);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0c2419] to-[#123827] border border-amber-400/20 p-6 rounded-3xl shadow-xl text-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-600 flex items-center justify-center text-[#091a11] shadow-lg">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200">
              Smart Crop Recommendation
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 font-medium">
              Data-driven crop matching based on soil chemistry, season, and water resources
            </p>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleRecommend} className="bg-[#0d2117] border border-amber-400/20 p-6 rounded-3xl shadow-lg space-y-6">
        <h3 className="text-base font-bold text-amber-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Enter Soil & Farm Conditions</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Soil Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Soil Type</label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Alluvial">Alluvial Soil (River Plains)</option>
              <option value="Black Soil">Black Cotton Soil (Regur)</option>
              <option value="Red Soil">Red / Laterite Soil</option>
              <option value="Sandy Loam">Sandy Loam (Light Soil)</option>
              <option value="Clay Loam">Clay Loam (Heavy Soil)</option>
            </select>
          </div>

          {/* Soil pH */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-bold text-emerald-100">
              <span>Soil pH Level</span>
              <span className="text-amber-300 font-mono">{ph.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="4.5"
              max="9.0"
              step="0.1"
              value={ph}
              onChange={(e) => setPh(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-emerald-300/60 font-semibold">
              <span>Acidic (4.5)</span>
              <span>Neutral (7.0)</span>
              <span>Alkaline (9.0)</span>
            </div>
          </div>

          {/* Season */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Cultivation Season</label>
            <select
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Kharif">Kharif (Monsoon: June - October)</option>
              <option value="Rabi">Rabi (Winter: October - March)</option>
              <option value="Zaid">Zaid (Summer: March - June)</option>
            </select>
          </div>

          {/* Nitrogen N */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Available Nitrogen (N) kg/ha</label>
            <input
              type="number"
              value={nitrogen}
              onChange={(e) => setNitrogen(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 280"
            />
          </div>

          {/* Phosphorus P */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Available Phosphorus (P) kg/ha</label>
            <input
              type="number"
              value={phosphorus}
              onChange={(e) => setPhosphorus(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 22"
            />
          </div>

          {/* Potassium K */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Available Potassium (K) kg/ha</label>
            <input
              type="number"
              value={potassium}
              onChange={(e) => setPotassium(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 180"
            />
          </div>

          {/* Water Availability */}
          <div className="space-y-1.5 sm:col-span-2 lg:col-span-3">
            <label className="text-xs font-bold text-emerald-100">Irrigation / Water Availability</label>
            <div className="grid grid-cols-3 gap-3">
              {['Low', 'Medium', 'High'].map((level) => (
                <button
                  type="button"
                  key={level}
                  onClick={() => setWaterAvailability(level)}
                  className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
                    waterAvailability === level
                      ? 'bg-amber-400 text-[#091a11] shadow-lg shadow-amber-400/20'
                      : 'bg-[#122b1e] text-emerald-200 border border-amber-400/20 hover:bg-[#1a3a2a]'
                  }`}
                >
                  {level === 'Low' ? '💧 Scarce / Rainfed' : level === 'Medium' ? '💧💧 Moderate / Tubewell' : '💧💧💧 Abundant / Canal'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-[#07170e] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20 hover:opacity-95 active:scale-[0.99] transition-all disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analyzing Agronomy Models...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Get AI Crop Recommendations</span>
            </>
          )}
        </button>
      </form>

      {/* Results */}
      {recommendations && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-amber-300">
              Top Recommended Crops ({recommendations.length})
            </h3>
            <span className="text-xs font-semibold text-emerald-300/80">
              Sorted by Agronomic Match
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map((item, index) => (
              <div
                key={item.id}
                className="bg-[#0d2117] border border-amber-400/25 rounded-2xl p-5 shadow-lg space-y-4 hover:border-amber-400/50 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center font-black text-sm">
                      #{index + 1}
                    </span>
                    <div>
                      <h4 className="text-lg font-black text-white">{item.cropName}</h4>
                      <p className="text-xs text-amber-200/70 font-semibold">{item.durationDays} growth cycle</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-black text-amber-300 font-mono">
                      {item.suitabilityScore}%
                    </div>
                    <div className="text-[10px] uppercase tracking-wider font-bold text-emerald-400">
                      Suitability Match
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#091a11] border border-emerald-900/40">
                    <div className="text-[10px] text-emerald-300/70 font-bold flex items-center gap-1">
                      <Droplets className="w-3 h-3 text-cyan-400" />
                      <span>Water Need</span>
                    </div>
                    <div className="text-white font-bold mt-0.5">{item.waterNeed}</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#091a11] border border-emerald-900/40">
                    <div className="text-[10px] text-emerald-300/70 font-bold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-emerald-400" />
                      <span>Est. Yield/Acre</span>
                    </div>
                    <div className="text-white font-bold mt-0.5">{item.expectedYieldAcre}</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/20 text-xs">
                  <div className="text-[10px] font-bold text-amber-300 uppercase tracking-wide">
                    Est. Profit Range (per Acre)
                  </div>
                  <div className="text-base font-black text-amber-200 mt-0.5">
                    {item.profitEstimateAcre}
                  </div>
                  <p className="text-[11px] text-emerald-200/80 mt-1">{item.keyAdvice}</p>
                </div>

                {onSelectCrop && (
                  <button
                    onClick={() => onSelectCrop(item.cropName)}
                    className="w-full py-2.5 rounded-xl bg-[#122b1e] hover:bg-amber-400 hover:text-[#091a11] text-amber-300 text-xs font-bold border border-amber-400/30 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>View Calendar & Fertilizer Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
