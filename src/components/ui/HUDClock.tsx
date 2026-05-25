import React, { useState, useEffect } from 'react';

export function HUDClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toISOString().split('T')[1].split('.')[0] + ' UTC';
  };

  return (
    <span>{formatTime(time)}</span>
  );
}
