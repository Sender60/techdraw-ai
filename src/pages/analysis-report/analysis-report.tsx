import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import AnalysisResult from '@/widgets/analysis-result/analysis-result';
import Sidebar from '@/widgets/sidebar/ui/sidebar';
import OperationsPanel from '@/widgets/operations-panel/ui/operations-panel';
import CalculationPanel from '@/widgets/calculation-panel/ui/calculation-panel';
import LaborDistribution from '@/widgets/labor-distribution/labor-distribution';
import TechRequirements from '@/widgets/tech-requirements/ui/tech-requirements';

import './analysis-report.scss';

const AnalysisReport = () => {
  return (
    <div>
      <Breadcrumbs items={['Анализ чертежей', 'Результаты анализа']} />
      <AnalysisResult />

      <div className="analysis-layout">
        <Sidebar />
        <div className="analysis-content">
          <OperationsPanel />
          <div className="calculation-layout">
            <CalculationPanel />
            <LaborDistribution />
          </div>
          <TechRequirements />
        </div>
      </div>
    </div>
  );
};

export default AnalysisReport;
