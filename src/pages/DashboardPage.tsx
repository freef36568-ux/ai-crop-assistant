import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Option2DashboardView } from '../components/dashboard/Option2DashboardView';
import { RecentAnalysesWidget } from '../components/dashboard/RecentAnalysesWidget';
import { SeasonalTips } from '../components/dashboard/SeasonalTips';
import { AnalysisResult } from '../types';

interface DashboardPageProps {
  setActivePage: (page: string) => void;
  onViewAnalysisResult: (result: AnalysisResult) => void;
  onNavigateSmartTool?: (toolTab: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  setActivePage,
  onViewAnalysisResult,
  onNavigateSmartTool,
}) => {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 pb-24">
      {/* Option 2 Premium Dark Dashboard View (Faithfully matching mockup design) */}
      <Option2DashboardView
        setActivePage={setActivePage}
        onViewAnalysisResult={onViewAnalysisResult}
        onNavigateSmartTool={onNavigateSmartTool}
      />

      {/* Historical Detection Records & Activity */}
      <div className="pt-2">
        <RecentAnalysesWidget
          onViewDetails={(item: AnalysisResult) => {
            onViewAnalysisResult(item);
            setActivePage('analyze');
          }}
          onNavigateToAnalyze={() => setActivePage('analyze')}
          onNavigateToHistory={() => setActivePage('history')}
        />
      </div>

      {/* Seasonal Agronomic Tips */}
      <SeasonalTips />
    </div>
  );
};
