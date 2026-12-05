import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { farmingService, FertilizerResult } from '../../services/farmingService';
import { Sparkles, Package, Calendar, Loader2, CheckCircle2, Leaf, Beaker } from 'lucide-react';

export const FertilizerAdvisorTool: React.FC = () => {
  const { t } = useLanguage();

  const [crop, setCrop] = useState('Tomato');
  const [areaAcres, setAreaAcres] = useState<number>(1);
  const [soilN, setSoilN] = useState('Medium');
  const [soilP, setSoilP] = useState('Medium');
  const [soilK, setSoilK] = useState('Medium');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FertilizerResult | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await farmingService.getFertilizerAdvice({
        crop,
        areaAcres,
        soilN,
        soilP,
        soilK,
      });
      setResult(data);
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
            <Beaker className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200">
              Fertilizer Advisor & Split Application Calculator
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 font-medium">
              Precision NPK nutrition, commercial 50kg bag conversions, and organic inputs
            </p>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleCalculate} className="bg-[#0d2117] border border-amber-400/20 p-6 rounded-3xl shadow-lg space-y-6">
        <h3 className="text-base font-bold text-amber-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Select Crop & Soil Nutrient Status</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-bold text-emerald-100">Crop Variety</label>
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Tomato">Tomato</option>
              <option value="Potato">Potato</option>
              <option value="Rice">Rice (Paddy)</option>
              <option value="Wheat">Wheat</option>
              <option value="Cotton">Cotton</option>
              <option value="Chilli">Chilli</option>
              <option value="Groundnut">Groundnut</option>
              <option value="Sugarcane">Sugarcane</option>
              <option value="Banana">Banana</option>
              <option value="Mango">Mango</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Area (Acres)</label>
            <input
              type="number"
              step="0.5"
              min="0.5"
              max="50"
              value={areaAcres}
              onChange={(e) => setAreaAcres(parseFloat(e.target.value) || 1)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Soil Nitrogen (N)</label>
            <select
              value={soilN}
              onChange={(e) => setSoilN(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Low">Low (&lt; 280 kg/ha)</option>
              <option value="Medium">Medium (280 - 560)</option>
              <option value="High">High (&gt; 560 kg/ha)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Soil Phosphorus (P)</label>
            <select
              value={soilP}
              onChange={(e) => setSoilP(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Low">Low (&lt; 10 kg/ha)</option>
              <option value="Medium">Medium (10 - 25)</option>
              <option value="High">High (&gt; 25 kg/ha)</option>
            </select>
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
              <span>Formulating Nutrient Schedule...</span>
            </>
          ) : (
            <>
              <Package className="w-5 h-5" />
              <span>Calculate Fertilizer Dosage & Split Plan</span>
            </>
          )}
        </button>
      </form>

      {/* Results Display */}
      {result && (
        <div className="space-y-6">
          {/* Commercial Bags Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#0d2117] border border-amber-400/30 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                Urea (46% Nitrogen)
              </span>
              <div className="text-3xl font-black text-white font-mono">
                {result.commercialBags.ureaBags50kg} <span className="text-sm font-normal text-amber-200">Bags</span>
              </div>
              <p className="text-[11px] text-emerald-300/70 font-mono">({result.exactKg.urea} kg total)</p>
            </div>

            <div className="bg-[#0d2117] border border-amber-400/30 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                DAP (18% N : 46% P₂O₅)
              </span>
              <div className="text-3xl font-black text-white font-mono">
                {result.commercialBags.dapBags50kg} <span className="text-sm font-normal text-amber-200">Bags</span>
              </div>
              <p className="text-[11px] text-emerald-300/70 font-mono">({result.exactKg.dap} kg total)</p>
            </div>

            <div className="bg-[#0d2117] border border-amber-400/30 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                MOP (60% Potash K₂O)
              </span>
              <div className="text-3xl font-black text-white font-mono">
                {result.commercialBags.mopBags50kg} <span className="text-sm font-normal text-amber-200">Bags</span>
              </div>
              <p className="text-[11px] text-emerald-300/70 font-mono">({result.exactKg.mop} kg total)</p>
            </div>
          </div>

          {/* Split Schedule */}
          <div className="bg-[#0d2117] border border-amber-400/25 rounded-2xl p-6 shadow-lg space-y-4">
            <h4 className="text-base font-black text-amber-300 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              <span>Recommended Split Application Timetable</span>
            </h4>
            <div className="space-y-3">
              {result.applicationSchedule.map((stage, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#091a11] border border-amber-400/15 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-amber-200">
                      Step {idx + 1}: {stage.stage}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white font-mono">
                    {stage.fertilizers}
                  </div>
                  <p className="text-xs text-emerald-200/70">{stage.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Organic Options */}
          <div className="bg-[#0d2117] border border-emerald-500/25 rounded-2xl p-6 shadow-lg space-y-3">
            <h4 className="text-base font-black text-emerald-300 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-400" />
              <span>Organic & Bio-Fertilizer Alternatives</span>
            </h4>
            <div className="space-y-2">
              {result.organicAlternatives.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-emerald-100">
                  <span className="text-emerald-400 font-bold">🌿</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
