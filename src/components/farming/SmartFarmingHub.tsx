import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { CropRecommendationTool } from './CropRecommendationTool';
import { SoilHealthTool } from './SoilHealthTool';
import { SmartIrrigationTool } from './SmartIrrigationTool';
import { FertilizerAdvisorTool } from './FertilizerAdvisorTool';
import { WeatherIntelligenceTool } from './WeatherIntelligenceTool';
import { MarketPricesTool } from './MarketPricesTool';
import { FarmingCalendarTool } from './FarmingCalendarTool';
import { YieldEstimationTool } from './YieldEstimationTool';
import {
  Sprout,
  Layers,
  Droplets,
  Beaker,
  CloudSun,
  Store,
  Calendar,
  Calculator,
  FileText,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { generatePdfReport } from '../../services/pdfService';
import { AnalysisResult } from '../../types';

export type SmartToolTab =
  | 'overview'
  | 'recommend'
  | 'soil'
  | 'irrigation'
  | 'fertilizer'
  | 'weather'
  | 'market'
  | 'calendar'
  | 'yield';

interface SmartFarmingHubProps {
  initialTab?: SmartToolTab;
  onNavigateToAnalyze?: () => void;
}

export const SmartFarmingHub: React.FC<SmartFarmingHubProps> = ({
  initialTab = 'overview',
  onNavigateToAnalyze,
}) => {
  const { t, currentLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState<SmartToolTab>(initialTab);
  const [reportGenerating, setReportGenerating] = useState(false);

  const tools = [
    {
      id: 'recommend' as SmartToolTab,
      title: 'Crop Recommendation',
      desc: 'Soil, season & water match',
      icon: Sprout,
      color: 'from-amber-400 to-amber-600',
    },
    {
      id: 'soil' as SmartToolTab,
      title: 'Soil Health Analysis',
      desc: 'pH, NPK, OC & amendments',
      icon: Layers,
      color: 'from-emerald-400 to-emerald-600',
    },
    {
      id: 'irrigation' as SmartToolTab,
      title: 'Smart Irrigation',
      desc: 'Watering volume & intervals',
      icon: Droplets,
      color: 'from-cyan-400 to-blue-600',
    },
    {
      id: 'fertilizer' as SmartToolTab,
      title: 'Fertilizer Advisor',
      desc: 'Commercial bags & split schedule',
      icon: Beaker,
      color: 'from-amber-300 to-orange-500',
    },
    {
      id: 'weather' as SmartToolTab,
      title: 'Weather & Spray Alerts',
      desc: '7-day agricultural forecast',
      icon: CloudSun,
      color: 'from-sky-400 to-indigo-600',
    },
    {
      id: 'market' as SmartToolTab,
      title: 'Mandi Market Prices',
      desc: 'Daily APMC modal rates & trends',
      icon: Store,
      color: 'from-emerald-300 to-teal-600',
    },
    {
      id: 'calendar' as SmartToolTab,
      title: 'Farming Calendar',
      desc: 'Stage-by-stage crop schedule',
      icon: Calendar,
      color: 'from-yellow-400 to-amber-600',
    },
    {
      id: 'yield' as SmartToolTab,
      title: 'Yield & Profit Estimator',
      desc: 'Harvest & financial projections',
      icon: Calculator,
      color: 'from-amber-400 to-emerald-600',
    },
  ];

  const handleDownloadPlatformReport = async () => {
    setReportGenerating(true);
    try {
      // Create a comprehensive farm summary report
      const mockSummaryResult: AnalysisResult = {
        id: 'farm-report-' + Date.now(),
        cropName: 'Farm Advisory Summary',
        diseaseName: 'Healthy Comprehensive Profile',
        confidence: 96,
        severity: 'Low',
        language: currentLanguage,
        symptoms: [
          'Comprehensive Soil Health Index: 82/100 (Optimal Fertility)',
          'Daily Irrigation Budget: 15,500 L/acre (Drip Method)',
          'NPK Fertilization Ratio: 100:50:50 with Vermicompost base',
          'Market Forecast: Stable to Bullish trends across regional APMCs',
        ],
        possibleCauses: ['Regular soil testing and scientific agronomic practices'],
        recommendedCare: {
          organic: [
            'Farmyard Manure (FYM) @ 4 Tons/acre',
            'Trichoderma viride seed treatment',
            'Neem oil 10,000 ppm preventive foliar spray',
          ],
          chemical: [
            'DAP 50 kg/acre (Basal)',
            'MOP 25 kg/acre (Flowering split)',
            'Zinc Sulphate 5 kg/acre',
          ],
          immediateAction:
            'Maintain balanced split fertilizer top-dressing. Keep drip laterals flushed and adhere to the 7-day spray advisory windows.',
        },
        prevention: [
          'Follow crop rotation with legumes',
          'Use solar-powered yellow sticky traps for vector control',
          'Mulch root zones to conserve 35% soil moisture',
        ],
        imageUrl: '/pwa-192x192.png',
        createdAt: new Date().toISOString(),
      };
      await generatePdfReport(mockSummaryResult, currentLanguage);
    } finally {
      setReportGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-20">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#091f15] via-[#0d2a1d] to-[#143d2b] border border-amber-400/25 text-white rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-xs font-bold text-amber-300 border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Crop Wise Smart Farming Platform</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white">
            Precision Agriculture & Decision Suite
          </h1>
          <p className="text-emerald-100/80 text-xs sm:text-sm max-w-xl font-medium">
            Complete smart farming toolset covering crop recommendations, soil testing, irrigation, fertilizers, weather, mandi prices, and crop schedules.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            onClick={handleDownloadPlatformReport}
            disabled={reportGenerating}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-[#091a11] font-black text-xs sm:text-sm shadow-xl active:scale-95 transition-all disabled:opacity-50"
          >
            <FileText className="w-4 h-4" />
            <span>{reportGenerating ? 'Creating PDF...' : 'Download Farm PDF Report'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-amber-400/15">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black shrink-0 transition-all ${
            activeTab === 'overview'
              ? 'bg-amber-400 text-[#091a11] shadow-lg shadow-amber-400/20'
              : 'bg-[#0d2117] text-emerald-200 border border-amber-400/20 hover:bg-[#122b1e]'
          }`}
        >
          All Farming Tools Overview
        </button>

        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTab === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => setActiveTab(tool.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                isActive
                  ? 'bg-amber-400 text-[#091a11] shadow-lg shadow-amber-400/20'
                  : 'bg-[#0d2117] text-emerald-200 border border-amber-400/20 hover:bg-[#122b1e]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tool.title}</span>
            </button>
          );
        })}
      </div>

      {/* Render Active View */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-amber-200">
              Select a Smart Farming Tool
            </h3>
            <span className="text-xs text-emerald-300 font-semibold">
              8 Integrated Agricultural Engines
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.id}
                  onClick={() => setActiveTab(tool.id)}
                  className="bg-[#0d2117] border border-amber-400/20 p-5 rounded-3xl shadow-lg hover:border-amber-400/50 hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-[#091a11] shadow-lg group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-white group-hover:text-amber-300 transition-colors">
                        {tool.title}
                      </h4>
                      <p className="text-xs text-emerald-300/70 font-medium mt-1">
                        {tool.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-amber-400 pt-2 border-t border-emerald-950">
                    <span>Open Tool</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'recommend' && <CropRecommendationTool />}
      {activeTab === 'soil' && <SoilHealthTool />}
      {activeTab === 'irrigation' && <SmartIrrigationTool />}
      {activeTab === 'fertilizer' && <FertilizerAdvisorTool />}
      {activeTab === 'weather' && <WeatherIntelligenceTool />}
      {activeTab === 'market' && <MarketPricesTool />}
      {activeTab === 'calendar' && <FarmingCalendarTool />}
      {activeTab === 'yield' && <YieldEstimationTool />}
    </div>
  );
};
