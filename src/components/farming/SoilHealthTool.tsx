import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { farmingService, SoilAnalysisResult } from '../../services/farmingService';
import { Layers, ShieldCheck, AlertTriangle, CheckCircle2, Loader2, Sparkles, PlusCircle } from 'lucide-react';

export const SoilHealthTool: React.FC = () => {
  const { t } = useLanguage();

  const [ph, setPh] = useState<number>(6.8);
  const [ec, setEc] = useState<number>(0.65);
  const [oc, setOc] = useState<number>(0.55);
  const [nitrogen, setNitrogen] = useState<number>(260);
  const [phosphorus, setPhosphorus] = useState<number>(18);
  const [potassium, setPotassium] = useState<number>(160);
  const [soilType, setSoilType] = useState('Black Soil');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SoilAnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await farmingService.analyzeSoil({
        ph,
        ec,
        oc,
        nitrogen,
        phosphorus,
        potassium,
        soilType,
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
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200">
              Soil Health Analysis & Diagnostic Card
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 font-medium">
              Analyze physical & chemical parameters with precision corrective amendments
            </p>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleAnalyze} className="bg-[#0d2117] border border-amber-400/20 p-6 rounded-3xl shadow-lg space-y-6">
        <h3 className="text-base font-bold text-amber-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Enter Soil Test Parameters</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Soil Type */}
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-bold text-emerald-100">Soil Texture / Classification</label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Black Soil">Black Cotton Soil (Regur)</option>
              <option value="Alluvial">Alluvial Loam</option>
              <option value="Red Soil">Red Sandy / Laterite Soil</option>
              <option value="Sandy Loam">Sandy Loam</option>
              <option value="Clay">Heavy Clay</option>
            </select>
          </div>

          {/* pH */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Soil pH (Acidity / Alkalinity)</label>
            <input
              type="number"
              step="0.1"
              min="3"
              max="11"
              value={ph}
              onChange={(e) => setPh(parseFloat(e.target.value) || 7.0)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 6.8"
            />
          </div>

          {/* EC */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">EC - Electrical Cond. (dS/m)</label>
            <input
              type="number"
              step="0.05"
              min="0"
              max="10"
              value={ec}
              onChange={(e) => setEc(parseFloat(e.target.value) || 0.5)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 0.65"
            />
          </div>

          {/* OC */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Organic Carbon (%)</label>
            <input
              type="number"
              step="0.05"
              min="0"
              max="5"
              value={oc}
              onChange={(e) => setOc(parseFloat(e.target.value) || 0.5)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 0.55"
            />
          </div>

          {/* Available N */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Available Nitrogen N (kg/ha)</label>
            <input
              type="number"
              value={nitrogen}
              onChange={(e) => setNitrogen(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 260"
            />
          </div>

          {/* Available P */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Available Phosphorus P (kg/ha)</label>
            <input
              type="number"
              value={phosphorus}
              onChange={(e) => setPhosphorus(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 18"
            />
          </div>

          {/* Available K */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Available Potassium K (kg/ha)</label>
            <input
              type="number"
              value={potassium}
              onChange={(e) => setPotassium(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 160"
            />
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
              <span>Diagnosing Soil Health Index...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-5 h-5" />
              <span>Generate Soil Health Diagnostic Report</span>
            </>
          )}
        </button>
      </form>

      {/* Results Display */}
      {result && (
        <div className="space-y-6">
          {/* Soil Score Card */}
          <div className="bg-[#0d2117] border-2 border-amber-400/30 rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left">
              <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
                Official Soil Card Assessment
              </span>
              <h3 className="text-2xl font-black text-white">{result.category}</h3>
              <p className="text-xs text-emerald-200/80 max-w-md">
                Soil type classified as <strong className="text-amber-200">{result.soilType}</strong> with balanced physical-chemical indicators.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-[#123827] to-[#0a1e14] border-4 border-amber-400 shadow-2xl shrink-0">
              <span className="text-3xl font-black text-amber-300 font-mono">
                {result.soilHealthScore}
              </span>
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                out of 100
              </span>
            </div>
          </div>

          {/* Nutrient Meters Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {Object.entries(result.metrics).map(([key, item]) => {
              const isOptimal = item.status.toLowerCase().includes('optimal') || item.status.toLowerCase().includes('normal') || item.status.toLowerCase().includes('medium') || item.status.toLowerCase().includes('high');
              return (
                <div
                  key={key}
                  className="bg-[#0d2117] border border-amber-400/20 p-4 rounded-2xl shadow-sm text-center space-y-1"
                >
                  <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wide">
                    {key === 'organicCarbon' ? 'Org. Carbon' : key.toUpperCase()}
                  </div>
                  <div className="text-lg font-black text-white font-mono">
                    {item.value} <span className="text-xs font-normal text-emerald-300/70">{item.unit}</span>
                  </div>
                  <div
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isOptimal
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {item.status}
                  </div>
                  <div className="text-[9px] text-emerald-400/60 pt-0.5">
                    Ideal: {item.ideal}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Corrective Amendments */}
          <div className="bg-[#0d2117] border border-amber-400/25 rounded-2xl p-6 shadow-lg space-y-4">
            <h4 className="text-base font-black text-amber-300 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Prescribed Soil Amendments & Fertilizer Actions</span>
            </h4>
            <div className="space-y-2.5">
              {result.amendments.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#091a11] border border-emerald-900/50 text-xs text-emerald-100"
                >
                  <span className="w-5 h-5 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
