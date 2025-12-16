import React from 'react';
import { Shield, User, Activity } from 'lucide-react';
import styles from './Header.module.css';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.left}>
                <div className={styles.logoContainer}>
                    <Shield className={styles.logoIcon} size={24} />
                    <div className={styles.titleGroup}>
                        <h1 className={styles.title}>AI 112 Intelligent Dispatch System</h1>
                        <span className={styles.subtitle}>National Police Agency // Next-Gen Pilot v1.0</span>
                    </div>
                </div>
            </div>

            <div className={styles.center}>
                <div className={styles.dispatchStatus}>
                    <div className={styles.statusIconCheck}>✔</div>
                    <div className={styles.statusTextGroup}>
                        <span className={styles.statusTitle}>Dispatch Confirmed</span>
                        <span className={styles.statusSubtitle}>Units deployed to location.</span>
                    </div>
                </div>
            </div>

            <div className={styles.right}>
                <div className={styles.systemStatus}>
                    <span className={styles.label}>SYSTEM STATUS</span>
                    <span className={styles.statusOnline}>● ONLINE</span>
                </div>
                <div className={styles.profile}>
                    <div className={styles.profileInfo}>
                        <span className={styles.profileName}>Officer Kang</span>
                        <span className={styles.profileRole}>Seoul Metro HQ</span>
                    </div>
                    <div className={styles.avatar}>
                        <User size={20} />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
