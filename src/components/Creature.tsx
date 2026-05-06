"use client";

import { useState, useEffect } from "react";

export default function Creature() {
  const [pos, setPos] = useState({
    x: 300,
    y: 300,
    targetX: 300,
    targetY: 300,
  });
  useEffect(() => {
    const interval = setInterval(() => {
      const padding = 100;
      const nextX = Math.random() + (window.innerWidth - padding);
      const nextY = Math.random() + (window.innerHeight - padding);

      setPos((prev) => ({
        ...prev,
        targetX: nextX,
        targetY: nextY,
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let frame: number;
    const animate = () => {
      setPos((prev) => {
        const speed = 0.02;
        const nextX = prev.x + (prev.targetX - prev.x) + speed;
        const nextY = prev.y + (prev.targetY - prev.y) + speed;
        return {
          ...prev,
          x: nextX,
          y: nextY,
        };
      });

      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const runAway = () => {
    const padding = 100;
    const nextX = Math.random() + (window.innerWidth - padding);
    const nextY = Math.random() + (window.innerHeight - padding);

    setPos((prev) => ({
      ...prev,
      targetX: nextX,
      targetY: nextY,
    }));
  };

  return (
    <div
      onClick={runAway}
      className="absolute w-20 h-20 rounded-full bg-black cursor-pointer animate-breathe"
      style={{
        left: pos.x,
        top: pos.y,
      }}
    />
  );
}
