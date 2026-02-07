"use client";

import React, { useEffect, useState } from 'react';
import styles from './HeartAnimation.module.css';

const HEART_IMAGES = [
  '/images/heart/heart_1141800.png',
  '/images/heart/heart_1469576.png',
  '/images/heart/heart_1469582.png',
  '/images/heart/heart_1469722.png',
  '/images/heart/heart_1469735.png',
  '/images/heart/heart_177043.png'
];

interface HeartItem {
  id: number;
  src: string;
  left: string;
  animationDuration: string;
  animationDelay: string;
}

const HeartAnimation = () => {
  const [hearts, setHearts] = useState<HeartItem[]>([]);

  useEffect(() => {
    // Generate hearts on client-side
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      src: HEART_IMAGES[Math.floor(Math.random() * HEART_IMAGES.length)],
      left: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 5 + 5}s`, // 5-10s
      animationDelay: `${Math.random() * 5}s`,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className={styles.container}>
      {hearts.map((heart) => (
        <img
          key={heart.id}
          src={heart.src}
          className={styles.heart}
          style={{
            left: heart.left,
            animationDuration: heart.animationDuration,
            animationDelay: heart.animationDelay
          }}
          alt="heart"
        />
      ))}
    </div>
  );
};

export default HeartAnimation;
