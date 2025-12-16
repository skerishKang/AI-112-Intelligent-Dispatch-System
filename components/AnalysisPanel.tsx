import React from 'react';
import { CheckCircle } from 'lucide-react';
import styles from './AnalysisPanel.module.css';

const AnalysisPanel = () => {
    return (
        <aside className={styles.panel}>
            <div className={styles.sectionHeader}>
                <span className={styles.headerIcon}>⌖</span>
                <span className={styles.title}>REAL-TIME AI ANALYSIS</span>
            </div>

            {/* Urgency Score */}
            <div className={styles.card}>
                <div className={styles.scoreHeader}>
                    <span>Urgency Score</span>
                    <span className={styles.scoreValue}>--</span>
                </div>
                <div className={styles.progressBarBg}>
                    <div className={styles.progressBarFill} style={{ width: '0%' }}></div>
                </div>
                <div className={styles.aiRecommendation}>
                    <span>AI Recommendation</span>
                    <span className={styles.badgeAnalyzing}>ANALYZING</span>
                </div>
            </div>

            {/* Location / Meta */}
            <div className={styles.card}>
                <div className={styles.fieldLabel}>LOCATION</div>
                <div className={styles.fieldValue}>Detecting...</div>
            </div>

            <div className={styles.gridRow}>
                <div className={styles.card}>
                    <div className={styles.fieldLabel}>WEAPON</div>
                    <div className={styles.fieldValue}>---</div>
                </div>
                <div className={styles.card}>
                    <div className={styles.fieldLabel}>INJURY</div>
                    <div className={styles.fieldValue}>---</div>
                </div>
            </div>

            {/* Dispatch Decision */}
            <div className={styles.decisionSection}>
                <div className={styles.sectionHeader}>
                    <span className={styles.headerIcon}>⚖</span>
                    <span className={styles.title}>DISPATCH DECISION (HITL)</span>
                </div>
                <p className={styles.description}>Confirm AI urgency code or override.</p>

                <button className={styles.confirmButton}>
                    <CheckCircle size={18} />
                    CONFIRM & DISPATCH
                </button>

                <div className={styles.codeGrid}>
                    <button className={`${styles.codeBtn} ${styles.code0}`}>Code 0</button>
                    <button className={`${styles.codeBtn} ${styles.code1}`}>Code 1</button>
                    <button className={`${styles.codeBtn} ${styles.code2}`}>Code 2</button>
                    <button className={`${styles.codeBtn} ${styles.code3}`}>Code 3</button>
                    <button className={`${styles.codeBtn} ${styles.code4}`}>Code 4 (Civil)</button>
                </div>
            </div>
        </aside>
    );
};

export default AnalysisPanel;
