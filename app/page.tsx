import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import MainDispatchArea from '@/components/MainDispatchArea';
import AnalysisPanel from '@/components/AnalysisPanel';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.dashboardContainer}>
      <Header />
      <div className={styles.contentRow}>
        <Sidebar />
        <MainDispatchArea />
        <AnalysisPanel />
      </div>
    </div>
  );
}
