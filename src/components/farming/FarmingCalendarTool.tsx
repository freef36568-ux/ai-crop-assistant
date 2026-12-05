import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { farmingService, FarmingCalendarResult } from '../../services/farmingService';
import { Calendar, Clock, CheckCircle2, AlertCircle, Loader2, Sparkles, ChevronRight } from 'lucide-react';

export const FarmingCalendarTool: React.FC = () => {
  const { t } = useLanguage();

  const [crop, setCrop] = useState('Tomato');
  const [data, setData] = useState<FarmingCalendarResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const fetchCalendar = (selectedCrop: string) => {
    setLoading(true);
    farmingService.getFarmingCalendar(selectedCrop).then((res) => {
      setData(res);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchCalendar(crop);
  }, [crop]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0c2419] to-[#123827] border border-amber-400/20 p-6 rounded-3xl shadow-xl text-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-600 flex items-center justify-center text-[#091a11] shadow-lg">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200">
              Crop-Wise Farming Calendar & Activity Schedule
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 font-medium">
              Stage-by-stage agronomic timetable from land preparation to harvest
            </p>
          </div>
        </div>
      </div>

      {/* Crop Selector Bar */}
      <div className="bg-[#0d2117] border border-amber-400/20 p-4 rounded-2xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-100">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Select Crop to View Timetable:</span>
        </div>

        <select
          value={crop}
          onChange={(e) => setCrop(e.target.value)}
          className="w-full sm:w-64 px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400/40"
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

      {loading || !data ? (
        <div className="p-12 text-center text-amber-300 flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="text-xs font-bold text-emerald-200">Building Agronomic Calendar...</span>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Overview Banner */}
          <div className="bg-[#0d2117] border border-amber-400/25 p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                Active Crop
              </span>
              <h3 className="text-xl font-black text-white">{data.crop}</h3>
            </div>
            <div>
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                Ideal Season
              </span>
              <div className="text-sm font-black text-amber-200">{data.season}</div>
            </div>
            <div>
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                Full Duration
              </span>
              <div className="text-sm font-black text-white font-mono">{data.totalDuration}</div>
            </div>
            <div>
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                Key Growth Stages
              </span>
              <div className="text-sm font-black text-emerald-400">{data.schedule.length} Stages</div>
            </div>
          </div>

          {/* Timeline Stages */}
          <div className="space-y-3">
            {data.schedule.map((stage, idx) => {
              const isSelected = activeStageIndex === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#123122] border-amber-400/60 shadow-xl'
                      : 'bg-[#0d2117] border-amber-400/15 hover:border-amber-400/40'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                          isSelected
                            ? 'bg-amber-400 text-[#091a11]'
                            : 'bg-emerald-900/60 text-emerald-200'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="text-base font-black text-white">{stage.name}</h4>
                        <span className="text-xs font-mono text-amber-300/80 font-bold">
                          ⏱ {stage.days}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-bold text-emerald-300/80 flex items-center gap-1">
                      <span>{isSelected ? 'Selected Stage' : 'Click to Focus'}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                    </span>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-emerald-900/40 text-xs text-emerald-100/90 leading-relaxed pl-10">
                    <strong className="text-amber-200">Prescribed Farming Task: </strong>
                    {stage.task}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Monthly Reminders */}
          <div className="bg-[#0d2117] border border-amber-400/20 p-6 rounded-2xl space-y-3">
            <h4 className="text-sm font-black text-amber-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>General Seasonal Reminders</span>
            </h4>
            <div className="space-y-2">
              {data.monthlyReminders.map((reminder, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-emerald-100">
                  <span className="text-amber-400 font-bold">📌</span>
                  <span>{reminder}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
