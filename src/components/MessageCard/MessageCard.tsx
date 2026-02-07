"use client";

import React, { useState, MouseEvent } from 'react';
import styles from './MessageCard.module.css';

interface MessageCardProps {
    recipientName: string;
    message: string;
}

const MessageCard: React.FC<MessageCardProps> = ({ recipientName, message }) => {
    const [rotation, setRotation] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5; // Subtle rotation
        const rotateY = ((x - centerX) / centerX) * 5;

        setRotation({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setRotation({ x: 0, y: 0 });
    };

    return (
        <div className={styles.cardContainer}>
            <div
                className={styles.card}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                }}
            >
                <div className={styles.decoration}>♥</div>
                <img src="/images/11644631.png" alt="Decoration" className={styles.cornerImage} />
                <div className={styles.content}>
                    <h1 className={styles.title}>{recipientName}</h1>
                    <div className={styles.divider} />
                    <p className={styles.message}>{message}</p>
                    <div className={styles.divider} />
                </div>
            </div>
        </div>
    );
};

export default MessageCard;
