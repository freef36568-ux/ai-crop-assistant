import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { farmingService, CommodityPrice } from '../../services/farmingService';
import { TrendingUp, TrendingDown, Minus, Search, Store, ArrowUpRight, Loader2, Sparkles } from 'lucide-react';

export const MarketPricesTool: React.FC = () => {
  const { t } = useLanguage();

  const [prices, setPrices] = useState<CommodityPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchCrop, setSearchCrop] = useState('');
  const [selectedState, setSelectedState] = useState('');

  useEffect(() => {
    farmingService.getMarketPrices().then((res) => {
      setPrices(res);
      setLoading(false);
    });
  }, []);

  const filteredPrices = prices.filter((p) => {
    const matchCrop = !searchCrop || p.crop.toLowerCase().includes(searchCrop.toLowerCase());
    const matchState = !selectedState || p.state.toLowerCase() === selectedState.toLowerCase();
    return matchCrop && matchState;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0c2419] to-[#123827] border border-amber-400/20 p-6 rounded-3xl shadow-xl text-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-600 flex items-center justify-center text-[#091a11] shadow-lg">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-200">
              Live Agricultural Mandi & Market Prices
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 font-medium">
              Daily modal, min and max rates (₹/Quintal) across major Indian agricultural markets
            </p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#0d2117] border border-amber-400/20 p-4 sm:p-5 rounded-2xl shadow-lg flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchCrop}
            onChange={(e) => setSearchCrop(e.target.value)}
            placeholder="Search crop (e.g. Tomato, Cotton, Chilli)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
          />
        </div>

        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#091a11] border border-amber-400/20 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40"
        >
          <option value="">All Indian States</option>
          <option value="Andhra Pradesh">Andhra Pradesh</option>
          <option value="Telangana">Telangana</option>
          <option value="Maharashtra">Maharashtra</option>
          <option value="Gujarat">Gujarat</option>
          <option value="Madhya Pradesh">Madhya Pradesh</option>
          <option value="Uttar Pradesh">Uttar Pradesh</option>
        </select>
      </div>

      {/* Commodity Price Cards */}
      {loading ? (
        <div className="p-12 text-center text-amber-300 flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="text-xs font-bold text-emerald-200">Fetching Mandi APMC Prices...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPrices.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0d2117] border border-amber-400/20 rounded-2xl p-5 shadow-lg space-y-3 hover:border-amber-400/50 transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-base font-black text-white">{item.crop}</h4>
                  <div className="text-[11px] text-amber-300/80 font-medium">{item.variety}</div>
                  <div className="text-[10px] text-emerald-400/70">{item.market}</div>
                </div>

                <div
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black ${
                    item.trend === 'up'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : item.trend === 'down'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {item.trend === 'up' && <TrendingUp className="w-3.5 h-3.5" />}
                  {item.trend === 'down' && <TrendingDown className="w-3.5 h-3.5" />}
                  {item.trend === 'stable' && <Minus className="w-3.5 h-3.5" />}
                  <span>{item.change7d}</span>
                </div>
              </div>

              {/* Price Details */}
              <div className="p-3 rounded-xl bg-[#091a11] border border-emerald-900/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-emerald-300/70 uppercase font-bold tracking-wider">
                    Modal Rate
                  </span>
                  <div className="text-xl font-black text-amber-300 font-mono">
                    ₹{item.modalPrice.toLocaleString('en-IN')}{' '}
                    <span className="text-[11px] font-normal text-emerald-200">/ Qtl</span>
                  </div>
                </div>

                <div className="text-right text-[11px] text-emerald-200/80 font-medium">
                  <div>Min: ₹{item.minPrice.toLocaleString('en-IN')}</div>
                  <div>Max: ₹{item.maxPrice.toLocaleString('en-IN')}</div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-emerald-400/70 pt-1 border-t border-emerald-950">
                <span>Daily Arrival: {item.arrivalsTons} Tons</span>
                <span>Updated: {item.updateDate}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
