import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { farmingService, YieldEstimationResult } from '../../services/farmingService';
import { TrendingUp, Calculator, IndianRupee, PieChart, Sparkles, Loader2, CheckCircle2 } from 'lucide-react';

export const YieldEstimationTool: React.FC = () => {
  const { t } = useLanguage();

  const [crop, setCrop] = useState('Tomato');
  const [areaAcres, setAreaAcres] = useState<number>(2);
  const [irrigationMethod, setIrrigationMethod] = useState('Drip Irrigation');
  const [variety, setVariety] = useState('Hybrid');
  const [soilHealth, setSoilHealth] = useState('Good');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<YieldEstimationResult | null>(null);

  const handleEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await farmingService.estimateYield({
        crop,
        areaAcres,
        irrigationMethod,
        variety,
        soilHealth,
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
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200">
              Crop Yield & Revenue Financial Estimator
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 font-medium">
              Forecast expected harvest in quintals/tons, production costs, and net profit margins
            </p>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleEstimate} className="bg-[#0d2117] border border-amber-400/20 p-6 rounded-3xl shadow-lg space-y-6">
        <h3 className="text-base font-bold text-amber-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Farm Parameters & Variety</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-bold text-emerald-100">Crop</label>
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
              max="100"
              value={areaAcres}
              onChange={(e) => setAreaAcres(parseFloat(e.target.value) || 1)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Seed Variety</label>
            <select
              value={variety}
              onChange={(e) => setVariety(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Hybrid">High-Yield Hybrid F1</option>
              <option value="Improved">Improved Certified Seed</option>
              <option value="Traditional">Desi / Traditional Variety</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Irrigation System</label>
            <select
              value={irrigationMethod}
              onChange={(e) => setIrrigationMethod(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Drip Irrigation">Drip Irrigation</option>
              <option value="Sprinkler System">Sprinkler System</option>
              <option value="Surface / Furrow">Flood / Furrow</option>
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
              <span>Projecting Yield & Profit Curves...</span>
            </>
          ) : (
            <>
              <TrendingUp className="w-5 h-5" />
              <span>Generate Yield & Revenue Forecast</span>
            </>
          )}
        </button>
      </form>

      {/* Results Display */}
      {result && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#0d2117] border border-amber-400/30 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                Expected Total Harvest
              </span>
              <div className="text-2xl font-black text-white font-mono">
                {result.totalYieldQuintals.toLocaleString()} <span className="text-xs font-normal text-amber-200">Quintals</span>
              </div>
              <p className="text-[11px] text-emerald-300/70">~ {result.totalYieldTons} Metric Tonnes</p>
            </div>

            <div className="bg-[#0d2117] border border-amber-400/20 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                Gross Market Revenue
              </span>
              <div className="text-2xl font-black text-emerald-300 font-mono">
                ₹{result.financials.grossRevenue.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-emerald-300/70">@ ₹{result.financials.modalPricePerQuintal}/Qtl</p>
            </div>

            <div className="bg-[#0d2117] border border-amber-400/20 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-rose-300 font-bold uppercase tracking-wider">
                Est. Cultivation Cost
              </span>
              <div className="text-2xl font-black text-rose-300 font-mono">
                ₹{result.financials.totalCostOfCultivation.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-emerald-300/70">Seed, input & labor</p>
            </div>

            <div className="bg-[#0d2117] border-2 border-emerald-400/50 p-5 rounded-2xl text-center shadow-xl space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                Net Expected Profit
              </span>
              <div className="text-2xl font-black text-amber-300 font-mono">
                ₹{result.financials.netExpectedProfit.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-emerald-400 font-bold">ROI: +{result.financials.returnOnInvestmentPercent}%</p>
            </div>
          </div>

          <div className="bg-[#0d2117] border border-amber-400/25 rounded-2xl p-6 shadow-lg space-y-3">
            <h4 className="text-sm font-black text-amber-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Yield Optimization & Profit Boosting Strategies</span>
            </h4>
            <div className="space-y-2">
              {result.boostTips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-emerald-100">
                  <span className="text-amber-400 font-bold">💡</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
