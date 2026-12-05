import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { farmingService, IrrigationResult } from '../../services/farmingService';
import { Droplets, Clock, Calendar, AlertCircle, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';

export const SmartIrrigationTool: React.FC = () => {
  const { t } = useLanguage();

  const [crop, setCrop] = useState('Tomato');
  const [growthStage, setGrowthStage] = useState('Flowering & Early Fruit Set');
  const [soilType, setSoilType] = useState('Black Soil');
  const [areaAcres, setAreaAcres] = useState<number>(1);
  const [irrigationMethod, setIrrigationMethod] = useState('Drip Irrigation');
  const [temperature, setTemperature] = useState<number>(32);
  const [recentRainfall, setRecentRainfall] = useState<number>(0);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IrrigationResult | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await farmingService.calculateIrrigation({
        crop,
        growthStage,
        soilType,
        areaAcres,
        irrigationMethod,
        temperature,
        recentRainfall,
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
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-[#091a11] shadow-lg">
            <Droplets className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200">
              Smart Irrigation & Water Requirement Advisor
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 font-medium">
              Calculate daily crop water demands, runtime hours, and precision intervals
            </p>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleCalculate} className="bg-[#0d2117] border border-amber-400/20 p-6 rounded-3xl shadow-lg space-y-6">
        <h3 className="text-base font-bold text-amber-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Crop & Farm Irrigation Details</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Crop */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Target Crop</label>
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

          {/* Growth Stage */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Current Crop Stage</label>
            <select
              value={growthStage}
              onChange={(e) => setGrowthStage(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Seedling / Nursery">Seedling / Nursery (0-25 days)</option>
              <option value="Vegetative Growth">Vegetative Growth (25-50 days)</option>
              <option value="Flowering & Early Fruit Set">Flowering & Fruit Set (Critical)</option>
              <option value="Fruit/Pod Development">Fruit / Grain Filling</option>
              <option value="Maturity & Pre-Harvest">Maturity / Ripening</option>
            </select>
          </div>

          {/* Land Area */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Cultivated Area (Acres)</label>
            <input
              type="number"
              step="0.25"
              min="0.25"
              max="100"
              value={areaAcres}
              onChange={(e) => setAreaAcres(parseFloat(e.target.value) || 1)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          {/* Irrigation Method */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Irrigation Method</label>
            <select
              value={irrigationMethod}
              onChange={(e) => setIrrigationMethod(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            >
              <option value="Drip Irrigation">Drip Irrigation (90% Efficiency)</option>
              <option value="Sprinkler System">Sprinkler System (75% Efficiency)</option>
              <option value="Surface / Furrow">Surface / Furrow (60% Efficiency)</option>
            </select>
          </div>

          {/* Temperature */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Current Ambient Temp (°C)</label>
            <input
              type="number"
              value={temperature}
              onChange={(e) => setTemperature(parseInt(e.target.value) || 30)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
          </div>

          {/* Recent Rainfall */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-100">Recent 24h Rainfall (mm)</label>
            <input
              type="number"
              value={recentRainfall}
              onChange={(e) => setRecentRainfall(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              placeholder="e.g. 0"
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
              <span>Calculating Crop Water Budget...</span>
            </>
          ) : (
            <>
              <Droplets className="w-5 h-5" />
              <span>Calculate Smart Irrigation Schedule</span>
            </>
          )}
        </button>
      </form>

      {/* Results */}
      {result && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#0d2117] border border-cyan-500/30 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-cyan-300 font-bold uppercase tracking-wider">
                Daily Requirement / Acre
              </span>
              <div className="text-2xl font-black text-white font-mono">
                {result.dailyWaterLitersPerAcre.toLocaleString()} <span className="text-xs font-normal text-cyan-200">Liters</span>
              </div>
              <p className="text-[11px] text-emerald-300/70">Per acre per day</p>
            </div>

            <div className="bg-[#0d2117] border border-amber-400/30 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                Total Daily Water Demand
              </span>
              <div className="text-2xl font-black text-amber-300 font-mono">
                {result.totalDailyWaterLiters.toLocaleString()} <span className="text-xs font-normal text-amber-200">Liters</span>
              </div>
              <p className="text-[11px] text-emerald-300/70">For {result.areaAcres} acre(s)</p>
            </div>

            <div className="bg-[#0d2117] border border-amber-400/20 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                Watering Interval
              </span>
              <div className="text-xl font-black text-white">
                {result.wateringInterval}
              </div>
              <p className="text-[11px] text-emerald-300/70">Soil moisture cycle</p>
            </div>

            <div className="bg-[#0d2117] border border-amber-400/20 p-5 rounded-2xl text-center shadow-lg space-y-1">
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                Runtime Session
              </span>
              <div className="text-sm font-black text-amber-200 leading-tight">
                {result.recommendedRuntime}
              </div>
              <p className="text-[10px] text-emerald-300/70 mt-1">Based on {result.irrigationMethod}</p>
            </div>
          </div>

          <div className="bg-[#0d2117] border border-amber-400/25 rounded-2xl p-6 shadow-lg space-y-4">
            <h4 className="text-base font-black text-amber-300 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Water Conservation & Irrigation Advice</span>
            </h4>
            <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-xs text-cyan-200 font-medium">
              🌧️ {result.rainfallStatus}
            </div>
            <div className="space-y-2">
              {result.conservationTips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-emerald-100">
                  <span className="text-amber-400 font-bold">✔</span>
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
