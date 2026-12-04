"use client";

import styles from './MenuBar.module.css';
import Image from 'next/image';
import { useState, useEffect } from 'react';

interface MenuBarProps {
  onOpenPortfolio?: () => void;
  onOpenContact?: () => void;
}

export default function MenuBar({ onOpenPortfolio, onOpenContact }: MenuBarProps) {
  const [timeString, setTimeString] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      setTimeString(new Date().toLocaleTimeString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }));
    };

    const timeout = setTimeout(updateTime, 0);
    const interval = setInterval(updateTime, 60000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className={styles.menuBar}>
      <div className={styles.left}>
        <span className={styles.appleLogo}>
          <Image src="/images/logo.svg" alt="Apple" width={19} height={19} />
        </span>
        <span className={styles.brand}><h4>Adarsh&apos;s Portfolio</h4></span>
        <span className={styles.menuItem} onClick={onOpenPortfolio}>Projects</span>
        <span className={styles.menuItem} onClick={onOpenContact}>Contact</span>
        <span className={styles.menuItem} onClick={() => window.open('/files/resume.pdf', '_blank')}>Resume</span>
      </div>
      <div className={styles.right}>
        <span className={styles.icon}>
          <Image src="/icons/wifi.svg" alt="Wifi" width={19} height={19} />
        </span>
        <span className={styles.icon}>
          <Image src="/icons/search.svg" alt="Search" width={19} height={19} />
        </span>
        <span className={styles.icon}>
          <Image src="/icons/info.svg" alt="Info" width={19} height={19} />
        </span>
        <span className={styles.time}>{timeString}</span>
      </div>
    </div>
  );
}
