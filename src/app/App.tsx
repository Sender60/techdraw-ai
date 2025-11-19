import { Header } from '@/widgets/header/header';
import AnalysisReport from '@/pages/analysis-report/analysis-report';
import './app.scss';

function App() {
  return (
    <>
      <Header />
      <div className="main-container">
        <AnalysisReport />
      </div>
    </>
  );
}

export default App;
