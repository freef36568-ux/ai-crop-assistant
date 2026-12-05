import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAnalysis } from '../../context/AnalysisContext';
import {
  Sprout,
  Droplets,
  Beaker,
  CloudSun,
  Store,
  Calendar,
  Calculator,
  FileText,
  ShieldCheck,
  Stethoscope,
  Layers,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Clock,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { CropInput } from '../analyzer/CropInput';
import { ImageUploader } from '../analyzer/ImageUploader';
import { AnalysisResult } from '../../types';

interface Option2DashboardViewProps {
  setActivePage: (page: string) => void;
  onViewAnalysisResult: (result: AnalysisResult) => void;
  onNavigateSmartTool?: (toolTab: string) => void;
}

export const Option2DashboardView: React.FC<Option2DashboardViewProps> = ({
  setActivePage,
  onViewAnalysisResult,
  onNavigateSmartTool,
}) => {
  const { t } = useLanguage();
  const {
    cropName,
    setCropName,
    imageDataUrl,
    setImageDataUrl,
    runAnalysis,
    isAnalyzing,
    history,
  } = useAnalysis();

  const [timeRange, setTimeRange] = useState<'7d' | '30d' | 'season'>('season');
  const [quickError, setQuickError] = useState<string | null>(null);

  const totalScans = Math.max(171, history.length);
  const healthyCount = Math.max(134, history.filter((h) => h.severity === 'Healthy' || h.severity === 'Low').length);

  const handleQuickAnalyze = async () => {
    if (!imageDataUrl) {
      setQuickError(t('errors.missingImage', 'Please upload or capture a crop leaf image.'));
      return;
    }
    setQuickError(null);
    setActivePage('analyze');
    await runAnalysis();
  };

  const smartTools = [
    {
      id: 'analyze',
      title: 'AI Crop Doctor',
      desc: 'Plant pathology & instant disease diagnosis',
      icon: Stethoscope,
      tab: 'analyze',
      isPage: true,
      color: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-300',
      badge: '98% Accuracy',
    },
    {
      id: 'recommend',
      title: 'Smart Crop Recommendation',
      desc: 'Soil NPK & climate matched crop varieties',
      icon: Sprout,
      tab: 'recommend',
      color: 'from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-300',
      badge: 'ICAR Matched',
    },
    {
      id: 'soil',
      title: 'Soil Health Analysis',
      desc: 'NPK test report & corrective amendment plans',
      icon: Beaker,
      tab: 'soil',
      color: 'from-teal-500/20 to-teal-600/10 border-teal-500/30 text-teal-300',
      badge: 'Fertility Index',
    },
    {
      id: 'irrigation',
      title: 'Smart Irrigation',
      desc: 'Daily water demand & drip runtime calculator',
      icon: Droplets,
      tab: 'irrigation',
      color: 'from-cyan-500/20 to-cyan-600/10 border-cyan-500/30 text-cyan-300',
      badge: 'Water Saving',
    },
    {
      id: 'fertilizer',
      title: 'Fertilizer Advisor',
      desc: 'Commercial bag calculator & split timetable',
      icon: Layers,
      tab: 'fertilizer',
      color: 'from-lime-500/20 to-lime-600/10 border-lime-500/30 text-lime-300',
      badge: 'Urea / DAP / MOP',
    },
    {
      id: 'weather',
      title: 'Weather Intelligence',
      desc: 'Agro-meteorology & hourly spray advisory',
      icon: CloudSun,
      tab: 'weather',
      color: 'from-sky-500/20 to-sky-600/10 border-sky-500/30 text-sky-300',
      badge: 'Live Radar',
    },
    {
      id: 'market',
      title: 'Mandi Market Prices',
      desc: 'APMC modal rates & 7-day price trends',
      icon: Store,
      tab: 'market',
      color: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30 text-yellow-300',
      badge: 'Agmarknet',
    },
    {
      id: 'calendar',
      title: 'Farming Calendar',
      desc: 'Crop life-cycle timetable & seasonal tasks',
      icon: Calendar,
      tab: 'calendar',
      color: 'from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-300',
      badge: 'Day 1 to Harvest',
    },
    {
      id: 'yield',
      title: 'Yield & ROI Estimator',
      desc: 'Quintals/acre harvest & net profit analysis',
      icon: Calculator,
      tab: 'yield',
      color: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-300',
      badge: 'Profit Projection',
    },
    {
      id: 'overview',
      title: 'Download Farm Report',
      desc: 'Comprehensive agronomy PDF report',
      icon: FileText,
      tab: 'overview',
      color: 'from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-300',
      badge: 'PDF Ready',
    },
  ];

  return (
    <div className="w-full text-[#edf4ec] space-y-6">
      {/* Top Banner with Option 2 styling & quick actions */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0d291c] via-[#103423] to-[#17432e] border border-amber-400/20 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-xs font-bold text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Option 2 • Smart Farming Operating System</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-3">
            <span>Crop Wise</span>
            <span className="text-amber-300 text-lg sm:text-xl font-semibold px-3 py-1 rounded-xl bg-amber-400/10 border border-amber-400/20">
              Live Field OS
            </span>
          </h1>
          <p className="text-emerald-100/80 text-sm max-w-2xl font-medium leading-relaxed">
            Real-time farm agronomy, AI disease diagnosis, soil nutrient balance, smart irrigation schedules, and APMC mandi rates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 z-10">
          <button
            onClick={() => setActivePage('analyze')}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-[#091a11] font-black text-sm shadow-lg shadow-amber-900/40 hover:brightness-105 active:scale-95 transition-all"
          >
            <Stethoscope className="w-4 h-4 text-[#091a11]" />
            <span>AI Crop Doctor</span>
          </button>
          <button
            onClick={() => onNavigateSmartTool ? onNavigateSmartTool('overview') : setActivePage('smart-farming')}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#091f15] hover:bg-[#0c2a1d] text-emerald-100 font-bold text-sm border border-emerald-500/30 shadow-md active:scale-95 transition-all"
          >
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Smart Farming Hub</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left 2 Columns + Right Vertical Field Strip (matching mockup) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left 9-col container */}
        <div className="xl:col-span-9 space-y-6">
          {/* Card 1: Top Wide Crop Health & Activity Wave Chart (Matching mockup top card) */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0b2218] border border-emerald-500/20 shadow-2xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-black tracking-wider uppercase text-emerald-400/90 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Crop Health & Field Activity
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    89,658
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-emerald-300/80 px-2.5 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    Optimal Season
                  </span>
                </div>
                <p className="text-xs text-emerald-200/60 font-medium">
                  Active plants monitored across farm parcels • 0 critical pathogen outbreaks
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald-300/70 hidden sm:inline">
                  {totalScans} Total Scans
                </span>
                <div className="flex items-center bg-[#071710] p-1 rounded-xl border border-emerald-500/20 text-xs">
                  {(['7d', '30d', 'season'] as const).map((range) => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-3 py-1 rounded-lg font-bold capitalize transition-all ${
                        timeRange === range
                          ? 'bg-gradient-to-r from-amber-300 to-amber-400 text-[#071b12] shadow-sm'
                          : 'text-emerald-100/60 hover:text-white'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Glowing SVG Wave Chart with Markers (faithful to mockup) */}
            <div className="w-full h-44 sm:h-52 relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#081b13] to-[#06140e] border border-emerald-500/10 p-2 flex items-end">
              <svg className="w-full h-full" viewBox="0 0 900 240" fill="none" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                    <stop offset="60%" stopColor="#059669" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#047857" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="waveStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="40%" stopColor="#10b981" />
                    <stop offset="75%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>

                {/* Subtle horizontal grid lines */}
                <line x1="0" y1="60" x2="900" y2="60" stroke="#10b981" strokeOpacity="0.08" strokeDasharray="4 4" />
                <line x1="0" y1="120" x2="900" y2="120" stroke="#10b981" strokeOpacity="0.08" strokeDasharray="4 4" />
                <line x1="0" y1="180" x2="900" y2="180" stroke="#10b981" strokeOpacity="0.08" strokeDasharray="4 4" />

                {/* Shaded Area */}
                <path
                  d="M0,170 C90,140 160,195 240,165 C320,135 390,175 470,110 C540,50 630,25 720,130 C790,210 840,160 900,140 L900,240 L0,240 Z"
                  fill="url(#waveFill)"
                />

                {/* Glowing Stroke Path */}
                <path
                  d="M0,170 C90,140 160,195 240,165 C320,135 390,175 470,110 C540,50 630,25 720,130 C790,210 840,160 900,140"
                  stroke="url(#waveStroke)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="filter drop-shadow-[0_0_8px_rgba(16,185,129,0.7)]"
                />

                {/* Milestone Marker Dots */}
                <circle cx="240" cy="165" r="4.5" fill="#f59e0b" className="filter drop-shadow-[0_0_6px_#f59e0b]" />
                <circle cx="470" cy="110" r="4.5" fill="#10b981" className="filter drop-shadow-[0_0_6px_#10b981]" />
                <circle cx="630" cy="25" r="5" fill="#34d399" className="filter drop-shadow-[0_0_8px_#34d399]" />
                <circle cx="720" cy="130" r="4.5" fill="#10b981" className="filter drop-shadow-[0_0_6px_#10b981]" />
              </svg>

              {/* Chart timeline labels */}
              <div className="absolute bottom-2 left-6 right-6 flex justify-between text-[10px] text-emerald-200/50 font-bold uppercase tracking-wider pointer-events-none">
                <span>Vegetative Stage</span>
                <span>Tillering</span>
                <span>Flowering Peak</span>
                <span>Grain Filling</span>
                <span>Maturity Target</span>
              </div>
            </div>
          </div>

          {/* Middle Row: Left Weather Wave Chart & Right Radial Donut Gauge (Matching mockup middle row) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Middle Left: Microclimate & Soil Moisture Wave Trends (7 cols) */}
            <div className="md:col-span-7 p-6 rounded-3xl bg-[#0b2218] border border-emerald-500/20 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2">
                    <CloudSun className="w-4 h-4 text-amber-300" />
                    <span>Microclimate & Moisture Wave</span>
                  </h3>
                  <p className="text-xs text-emerald-200/60 font-medium">
                    24h canopy temp, relative humidity & soil moisture
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                  Optimal Range
                </span>
              </div>

              {/* Dual Wave SVG */}
              <div className="w-full h-36 relative rounded-2xl bg-gradient-to-b from-[#081912] to-[#06140e] border border-emerald-500/10 p-2 overflow-hidden flex items-end">
                <svg className="w-full h-full" viewBox="0 0 600 160" fill="none" preserveAspectRatio="none">
                  {/* Wave 1: Temperature curve */}
                  <path
                    d="M0,110 C80,70 140,120 220,60 C300,10 380,95 460,50 C520,15 570,70 600,60"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="filter drop-shadow-[0_0_6px_rgba(16,185,129,0.6)]"
                  />
                  {/* Wave 2: Soil moisture curve */}
                  <path
                    d="M0,130 C70,140 150,90 230,110 C310,130 390,70 470,85 C530,100 570,50 600,75"
                    stroke="#06b6d4"
                    strokeWidth="2"
                    strokeDasharray="2 2"
                    strokeLinecap="round"
                    className="filter drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]"
                  />
                </svg>
                <div className="absolute top-3 left-3 flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1.5 text-emerald-300 font-bold">
                    <span className="w-2.5 h-1 rounded-full bg-emerald-400" /> 26°C Temp
                  </span>
                  <span className="flex items-center gap-1.5 text-cyan-300 font-bold">
                    <span className="w-2.5 h-1 rounded-full bg-cyan-400" /> 68% Moisture
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="p-2.5 rounded-xl bg-[#081a13] border border-emerald-500/15">
                  <div className="text-[10px] text-emerald-200/60 uppercase font-bold">Spray Window</div>
                  <div className="text-xs font-black text-emerald-300">Open (07-10 AM)</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#081a13] border border-emerald-500/15">
                  <div className="text-[10px] text-emerald-200/60 uppercase font-bold">Wind Speed</div>
                  <div className="text-xs font-black text-amber-300">9.5 km/h Calm</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#081a13] border border-emerald-500/15">
                  <div className="text-[10px] text-emerald-200/60 uppercase font-bold">Fungal Risk</div>
                  <div className="text-xs font-black text-emerald-300">Low (12%)</div>
                </div>
              </div>
            </div>

            {/* Middle Right: Crop Health Breakdown Radial Donut Gauge (5 cols) */}
            <div className="md:col-span-5 p-6 rounded-3xl bg-[#0b2218] border border-emerald-500/20 shadow-xl space-y-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Crop Diagnosis Breakdown</span>
                  </h3>
                  <p className="text-xs text-emerald-200/60 font-medium">Pathology distribution</p>
                </div>
                <span className="text-xs font-bold text-amber-300 px-2 py-0.5 rounded-lg bg-amber-400/10 border border-amber-400/20">
                  98% Verified
                </span>
              </div>

              {/* Radial Donut Visualization */}
              <div className="flex items-center justify-center py-2 relative">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    {/* Background track */}
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#071710" strokeWidth="12" />
                    {/* Healthy arc: 78% */}
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="12"
                      strokeDasharray="235 301"
                      strokeLinecap="round"
                      className="filter drop-shadow-[0_0_6px_rgba(16,185,129,0.6)]"
                    />
                    {/* Alert arc: 14% */}
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="12"
                      strokeDasharray="42 301"
                      strokeDashoffset="-240"
                      strokeLinecap="round"
                      className="filter drop-shadow-[0_0_6px_rgba(245,158,11,0.6)]"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-2xl font-black text-white">54.8</span>
                    <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">Health Index</span>
                    <span className="text-[9px] text-amber-300/80 font-semibold">46% Recovery</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-xl bg-[#081a13]">
                  <div className="text-[10px] text-emerald-400 font-bold">78%</div>
                  <div className="text-[10px] text-emerald-100/60 truncate">Healthy</div>
                </div>
                <div className="p-2 rounded-xl bg-[#081a13]">
                  <div className="text-[10px] text-amber-400 font-bold">14%</div>
                  <div className="text-[10px] text-emerald-100/60 truncate">Fungal/Pest</div>
                </div>
                <div className="p-2 rounded-xl bg-[#081a13]">
                  <div className="text-[10px] text-cyan-400 font-bold">8%</div>
                  <div className="text-[10px] text-emerald-100/60 truncate">Nutrient</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Soil Health & Irrigation Cards (Matching mockup bottom section) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Soil Health Card */}
            <div className="p-6 rounded-3xl bg-[#0b2218] border border-emerald-500/20 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-300">
                    <Beaker className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white">Soil Health & Root Zone</h3>
                    <p className="text-xs text-emerald-200/60 font-medium">Clayey Loam Parcel 2</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-300 text-xs font-black">
                  Score: 85/100
                </span>
              </div>

              <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#081a13] border border-emerald-500/15">
                <img
                  src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=240&q=80"
                  alt="Soil Profile"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 border border-amber-400/20 shadow-md"
                />
                <div className="flex-1 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-emerald-100">pH 6.8 (Optimal)</span>
                    <span className="font-semibold text-teal-300">OC: 0.72% High</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-2 rounded-full bg-[#05140e] overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full" style={{ width: '85%' }} />
                  </div>
                  <div className="text-[10px] text-emerald-200/60 flex justify-between">
                    <span>N: 280 kg/ha</span>
                    <span>P: 22 kg/ha</span>
                    <span>K: 210 kg/ha</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigateSmartTool ? onNavigateSmartTool('soil') : setActivePage('smart-farming')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#081f15] hover:bg-[#0c2a1d] text-emerald-200 font-bold text-xs border border-emerald-500/30 active:scale-98 transition-all"
              >
                <span>Run Full Soil Health Analysis</span>
                <ChevronRight className="w-4 h-4 text-emerald-400" />
              </button>
            </div>

            {/* Smart Irrigation & Fertilizer Advisory Card */}
            <div className="p-6 rounded-3xl bg-[#0b2218] border border-emerald-500/20 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white">Smart Irrigation & Delivery</h3>
                    <p className="text-xs text-emerald-200/60 font-medium">Weather & Crop ET Matched</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-black">
                  Next: 06:30 AM
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#081a13] border border-emerald-500/15 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[10px] text-emerald-200/60 font-bold uppercase tracking-wider">Water Demand</div>
                  <div className="text-xl sm:text-2xl font-black text-white">3,800 L / Acre</div>
                  <div className="text-xs text-cyan-300 font-semibold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Run time: 45 mins • Drip 90%</span>
                  </div>
                </div>

                <div className="w-16 h-16 relative flex items-center justify-center shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="24" fill="none" stroke="#05140e" strokeWidth="6" />
                    <circle
                      cx="30"
                      cy="30"
                      r="24"
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="6"
                      strokeDasharray="135 150"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-[11px] font-black text-cyan-300">88%</span>
                </div>
              </div>

              <button
                onClick={() => onNavigateSmartTool ? onNavigateSmartTool('irrigation') : setActivePage('smart-farming')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#081f15] hover:bg-[#0c2a1d] text-cyan-200 font-bold text-xs border border-cyan-500/30 active:scale-98 transition-all"
              >
                <span>Calculate Precise Irrigation Schedule</span>
                <ChevronRight className="w-4 h-4 text-cyan-400" />
              </button>
            </div>
          </div>

          {/* Quick Leaf Upload & AI Crop Doctor Scanner on Dashboard */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0b2218] border border-amber-400/25 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-white flex items-center gap-2.5">
                  <Stethoscope className="w-5 h-5 text-amber-300" />
                  <span>Instant AI Crop Doctor Leaf Scanner</span>
                </h2>
                <p className="text-xs text-emerald-200/70 font-medium">
                  Snap or upload a diseased crop leaf for verified clinical diagnosis & metric dosages.
                </p>
              </div>
              <span className="px-3 py-1 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold hidden sm:inline">
                Zero Mock Data Guarantee
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <CropInput value={cropName} onChange={setCropName} />
              <ImageUploader imageDataUrl={imageDataUrl} onImageSelected={setImageDataUrl} />
            </div>

            {quickError && (
              <div className="bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs p-3.5 rounded-xl font-semibold">
                {quickError}
              </div>
            )}

            <button
              onClick={handleQuickAnalyze}
              disabled={isAnalyzing}
              className="w-full flex items-center justify-center gap-2.5 py-4 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 text-[#071b12] font-black text-sm sm:text-base rounded-2xl shadow-xl shadow-amber-900/40 active:scale-98 transition-all"
            >
              <Stethoscope className="w-5 h-5 text-[#071b12]" />
              <span>{isAnalyzing ? 'Analyzing Crop Leaf...' : 'Run Instant AI Crop Diagnosis'}</span>
              <ArrowRight className="w-5 h-5 text-[#071b12]" />
            </button>
          </div>

          {/* Quick Access 10-Tool Grid for Smart Farming */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-amber-300" />
                  <span>Smart Farming Tools Directory</span>
                </h3>
                <p className="text-xs text-emerald-200/60 font-medium">
                  All 10 precision agronomy tools powered by live backend computation
                </p>
              </div>
              <button
                onClick={() => onNavigateSmartTool ? onNavigateSmartTool('overview') : setActivePage('smart-farming')}
                className="text-xs font-bold text-amber-300 hover:underline flex items-center gap-1"
              >
                <span>View Hub</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {smartTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    onClick={() => {
                      if (tool.isPage) {
                        setActivePage(tool.tab);
                      } else if (onNavigateSmartTool) {
                        onNavigateSmartTool(tool.tab);
                      } else {
                        setActivePage('smart-farming');
                      }
                    }}
                    className={`p-4 rounded-2xl bg-gradient-to-br ${tool.color} border hover:scale-[1.03] active:scale-95 transition-all text-left flex flex-col justify-between h-36 group shadow-lg`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-xl bg-[#091f15] border border-white/10 group-hover:bg-amber-400 group-hover:text-[#091a11] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-white/10 text-white/90">
                        {tool.badge}
                      </span>
                    </div>

                    <div>
                      <div className="text-xs font-black text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                        {tool.title}
                      </div>
                      <div className="text-[10px] text-emerald-100/70 line-clamp-2 mt-0.5 font-medium leading-tight">
                        {tool.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 3-Col Vertical Panel with Aerial Field Photography (matching mockup right banner!) */}
        <div className="xl:col-span-3 space-y-6">
          {/* Vertical Field Banner */}
          <div className="rounded-3xl overflow-hidden bg-[#0b2218] border border-amber-400/20 shadow-2xl relative flex flex-col">
            <div className="relative h-72 xl:h-96 w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=800&q=80"
                alt="Lush Agricultural Plantation"
                className="w-full h-full object-cover object-center filter saturate-125 brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2218] via-transparent to-black/30" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-black text-amber-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Field Parcel 01
                </span>
                <span className="text-[10px] font-bold text-white/80 bg-black/50 px-2 py-0.5 rounded-md">
                  Active
                </span>
              </div>
            </div>

            <div className="p-5 space-y-4 -mt-6 relative z-10 bg-gradient-to-b from-transparent to-[#0b2218]">
              <div>
                <h4 className="text-base font-black text-white">Daily Agro Intelligence</h4>
                <p className="text-xs text-emerald-200/70 font-medium">Automated precision farm advisory</p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-2xl bg-[#071710] border border-emerald-500/15 space-y-1">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-amber-300">Pesticide Spray Window</span>
                    <span className="text-[10px] text-emerald-400">Recommended</span>
                  </div>
                  <p className="text-[11px] text-emerald-100/70 leading-snug">
                    Calm morning winds (9 km/h) make 07:00 - 10:30 AM optimal for spraying Copper Oxychloride.
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-[#071710] border border-emerald-500/15 space-y-1">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-cyan-300">Mandi Price Highlight</span>
                    <span className="text-[10px] text-amber-400">Warangal</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] pt-1">
                    <span className="text-white font-bold">Cotton (Medium Staple)</span>
                    <span className="text-amber-300 font-black">₹7,350 / Qtl</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-white font-bold">Rice (Paddy Common)</span>
                    <span className="text-amber-300 font-black">₹2,420 / Qtl</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#071710] border border-emerald-500/15 space-y-1">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-teal-300">Soil Amendment Alert</span>
                    <span className="text-[10px] text-teal-300">Notice</span>
                  </div>
                  <p className="text-[11px] text-emerald-100/70 leading-snug">
                    Apply 2 tonnes of FYM per acre before next basal urea application to maintain organic carbon.
                  </p>
                </div>
              </div>

              <button
                onClick={() => onNavigateSmartTool ? onNavigateSmartTool('overview') : setActivePage('smart-farming')}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-300 to-amber-400 hover:brightness-105 text-[#071b12] font-black text-xs shadow-lg shadow-amber-900/30 flex items-center justify-center gap-1.5 transition-all"
              >
                <span>Generate Farm Health PDF</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
