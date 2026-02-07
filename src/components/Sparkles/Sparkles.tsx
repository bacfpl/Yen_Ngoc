"use client";

import React, { useEffect, useState } from 'react';
import styles from './Sparkles.module.css';

interface SparkleStyle extends React.CSSProperties {
    left: string;
    top: string;
    width: string;
    height: string;
    '--duration'?: string;
    '--delay'?: string;
}

const Sparkles = () => {
    const [sparkles, setSparkles] = useState<{ id: number; style: SparkleStyle }[]>([]);

    useEffect(() => {
        const sparkleCount = 50;
        const newSparkles = Array.from({ length: sparkleCount }).map((_, i) => {
            const size = Math.random() * 5 + 3; // 3px to 8px
            return {
                id: i,
                style: {
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: `${size}px`,
                    height: `${size}px`,
                    '--duration': `${Math.random() * 3 + 2}s`, // 2-5s
                    '--delay': `${Math.random() * 5}s`,
                } as SparkleStyle,
            };
        });
        setSparkles(newSparkles);
    }, []);

    return (
        <div className={styles.container}>
            {sparkles.map((sparkle) => (
                <div
                    key={sparkle.id}
                    className={styles.sparkle}
                    style={sparkle.style}
                />
            ))}
        </div>
    );
};

export default Sparkles;
