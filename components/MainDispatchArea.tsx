import React from 'react';
import { Mic, Send, MapPin, Headphones } from 'lucide-react';
import styles from './MainDispatchArea.module.css';

const MainDispatchArea = () => {
    return (
        <main className={styles.mainArea}>
            {/* Top Status Bar */}
            <div className={styles.statusBar}>
                <div className={styles.statusLeft}>
                    <span className={styles.statusBadge}>WAITING</span>
                    <div className={styles.callId}>
                        <span className={styles.label}>CID:</span>
                        <span className={styles.value}>--- ---</span>
                    </div>
                    <div className={styles.timer}>00:00:00</div>
                </div>
                <div className={styles.audioViz}>
                    {/* Simple visualizer placeholder */}
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className={styles.bar} style={{ height: Math.random() * 20 + 5 + 'px' }}></div>
                    ))}
                </div>
            </div>

            {/* Center Content (Map/Audio Placeholder) */}
            <div className={styles.centerContent}>
                <div className={styles.mapContainer}>
                    <div className={styles.mapPlaceholder}>
                        {/* Ideally this would be a map, for now a dark pattern or image */}
                        <div className={styles.locatingOverlay}>
                            <MapPin className={styles.pinIcon} size={20} />
                            <span>Locating...</span>
                        </div>
                    </div>
                </div>

                <div className={styles.activeCallOverlay}>
                    <div className={styles.waitingState}>
                        <Headphones size={64} className={styles.headphoneIcon} />
                        <p>Select an incoming call to begin dispatch</p>
                    </div>
                </div>
            </div>

            {/* Input Area */}
            <div className={styles.inputArea}>
                <button className={styles.micButton}>
                    <Mic size={20} />
                </button>
                <div className={styles.inputWrapper}>
                    <input
                        type="text"
                        placeholder="Type message for translation (Korean)..."
                        className={styles.textInput}
                    />
                </div>
                <button className={styles.sendButton}>
                    SEND
                </button>
            </div>
        </main>
    );
};

export default MainDispatchArea;
