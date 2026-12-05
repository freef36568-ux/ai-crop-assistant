import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { farmingService, WeatherIntelligenceData } from '../../services/farmingService';
import { CloudSun, Wind, Droplets, AlertTriangle, ShieldAlert, CheckCircle2, Loader2, Thermometer, Compass, Sun } from 'lucide-react';

export const WeatherIntelligenceTool: React.FC = () => {
  const { t } = useLanguage();
  const [data, setData] = useState<WeatherIntelligenceData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    farmingService.getWeatherIntelligence().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <div className="p-12 text-center text-amber-300 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin" />
        <span className="text-xs font-bold text-emerald-200">Loading Weather Intelligence...</span>
      </div>
    );
  }

  const { current, sprayAdvisory, alerts, forecast7Days } = data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0c2419] to-[#123827] border border-amber-400/20 p-6 rounded-3xl shadow-xl text-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-600 flex items-center justify-center text-[#091a11] shadow-lg">
            <CloudSun className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200">
              Weather Intelligence & Agricultural Alerts
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 font-medium">
              Real-time agro-meteorology, hourly pesticide spray windows, and fungal risk alerts
            </p>
          </div>
        </div>
      </div>

      {/* Spray Advisory Banner */}
      <div className="bg-[#0d2117] border-2 border-emerald-500/40 p-6 rounded-3xl shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase tracking-wider border border-emerald-500/30">
                Pesticide / Fungicide Spray Advisory
              </span>
              <span className="text-xs font-bold text-emerald-400 font-mono">STATUS: OPTIMAL</span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white mt-1">
              {sprayAdvisory.window}
            </h3>
            <p className="text-xs text-emerald-200/80 mt-1 max-w-xl">
              {sprayAdvisory.reason}
            </p>
          </div>
        </div>
      </div>

      {/* Current Conditions Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-[#0d2117] border border-amber-400/20 p-4 rounded-2xl text-center shadow-sm">
          <Thermometer className="w-4 h-4 text-amber-400 mx-auto mb-1" />
          <div className="text-[10px] font-bold text-emerald-300/80 uppercase">Temperature</div>
          <div className="text-2xl font-black text-white font-mono">{current.temperature}°C</div>
          <div className="text-[10px] text-emerald-300/60">Feels like {current.feelsLike}°C</div>
        </div>

        <div className="bg-[#0d2117] border border-amber-400/20 p-4 rounded-2xl text-center shadow-sm">
          <Droplets className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
          <div className="text-[10px] font-bold text-emerald-300/80 uppercase">Humidity</div>
          <div className="text-2xl font-black text-white font-mono">{current.humidity}%</div>
          <div className="text-[10px] text-emerald-300/60">Dew point {current.dewPoint}°C</div>
        </div>

        <div className="bg-[#0d2117] border border-amber-400/20 p-4 rounded-2xl text-center shadow-sm">
          <Wind className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
          <div className="text-[10px] font-bold text-emerald-300/80 uppercase">Wind Speed</div>
          <div className="text-2xl font-black text-white font-mono">{current.windSpeed}</div>
          <div className="text-[10px] text-emerald-300/60">km/h ({current.windDirection})</div>
        </div>

        <div className="bg-[#0d2117] border border-amber-400/20 p-4 rounded-2xl text-center shadow-sm">
          <CloudSun className="w-4 h-4 text-amber-300 mx-auto mb-1" />
          <div className="text-[10px] font-bold text-emerald-300/80 uppercase">Rain Chance</div>
          <div className="text-2xl font-black text-cyan-300 font-mono">{current.rainProbability}%</div>
          <div className="text-[10px] text-emerald-300/60">Low precipitation</div>
        </div>

        <div className="bg-[#0d2117] border border-amber-400/20 p-4 rounded-2xl text-center shadow-sm">
          <Sun className="w-4 h-4 text-yellow-400 mx-auto mb-1" />
          <div className="text-[10px] font-bold text-emerald-300/80 uppercase">UV Index</div>
          <div className="text-2xl font-black text-white font-mono">{current.uvIndex}</div>
          <div className="text-[10px] text-emerald-300/60">Moderate solar level</div>
        </div>

        <div className="bg-[#0d2117] border border-amber-400/20 p-4 rounded-2xl text-center shadow-sm">
          <Compass className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
          <div className="text-[10px] font-bold text-emerald-300/80 uppercase">Pressure</div>
          <div className="text-2xl font-black text-white font-mono">{current.pressure}</div>
          <div className="text-[10px] text-emerald-300/60">hPa (Stable)</div>
        </div>
      </div>

      {/* Farming Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {alerts.map((alert, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-[#0d2117] border border-amber-400/30 flex items-start gap-3.5 shadow-lg"
          >
            <div className="p-2.5 rounded-xl bg-amber-400/20 text-amber-300 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30">
                  {alert.type}
                </span>
                <span className="text-xs text-emerald-300/70 font-semibold">{alert.severity} Severity</span>
              </div>
              <h4 className="text-sm font-black text-white mt-1.5">{alert.title}</h4>
              <p className="text-xs text-emerald-200/80 mt-1 leading-relaxed">{alert.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 7-Day Agricultural Forecast */}
      <div className="bg-[#0d2117] border border-amber-400/20 p-6 rounded-3xl shadow-lg space-y-4">
        <h3 className="text-base font-black text-amber-300 flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-amber-400" />
          <span>7-Day Agricultural Weather Forecast</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {forecast7Days.map((f, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border text-center space-y-1.5 ${
                idx === 0
                  ? 'bg-amber-400/10 border-amber-400/40'
                  : 'bg-[#091a11] border-emerald-900/40'
              }`}
            >
              <div className="text-xs font-bold text-white">{f.day}</div>
              <div className="text-[11px] text-emerald-300/80">{f.condition}</div>
              <div className="text-base font-black text-amber-200 font-mono">
                {f.tempMax}° / <span className="text-xs font-normal text-emerald-300/70">{f.tempMin}°</span>
              </div>
              <div className="text-[10px] text-cyan-300 font-semibold">🌧️ {f.rain}</div>
              <div
                className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                  f.spraySafe
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {f.spraySafe ? 'Spray OK' : 'No Spray'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
