import React from 'react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
    const incomingCalls = [
        { id: 1, type: 'High Urgency (EN)', status: 'Incoming...', badge: 'EN', urgency: 'high' },
        { id: 2, type: 'Medium Urgency (ZH)', status: 'Incoming...', badge: 'ZH', urgency: 'medium' },
        { id: 3, type: 'Low Urgency (EN)', status: 'Incoming...', badge: 'EN', urgency: 'low' },
    ];

    return (
        <aside className={styles.sidebar}>
            <div className={styles.sectionHeader}>
                <span className={styles.sectionTitle}>INCOMING STREAM</span>
            </div>

            <div className={styles.tabs}>
                <button className={`${styles.tab} ${styles.active}`}>All (12)</button>
                <button className={styles.tab}>High (3)</button>
            </div>

            <div className={styles.cardList}>
                {incomingCalls.map((call) => (
                    <div key={call.id} className={`${styles.card} ${styles[call.urgency]}`}>
                        <div className={styles.cardHeader}>
                            <span className={styles.cardType}>{call.type}</span>
                            <span className={`${styles.badge} ${styles['badge' + call.badge]}`}>{call.badge}</span>
                        </div>
                        <div className={styles.cardStatus}>{call.status}</div>
                    </div>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;
