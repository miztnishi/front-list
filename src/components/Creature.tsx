"use client";

import { useEffect, useState } from "react";

export default function Creature() {
  const [pos, setPos] = useState({
    x: 300,
    y: 300,
    targetX: 300,
    targetY: 300,
  });
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const centerX = pos.x + 40;
  const centerY = pos.y + 40;

  const dx = mouse.x - centerX;
  const dy = mouse.y - centerY;

  const angle = Math.atan2(dy, dx);

  const distance = 4;

  const eyeX = Math.cos(angle) * distance;
  const eyeY = Math.sin(angle) * distance;

  // ランダムに目的地を変える
  useEffect(() => {
    const interval = setInterval(() => {
      const padding = 100;
      const nextX = Math.random() * (window.innerWidth - padding);
      const nextY = Math.random() * (window.innerHeight - padding);

      setPos((prev) => ({
        ...prev,
        targetX: nextX,
        targetY: nextY,
      }));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // 毎フレーム少しずつ移動
  useEffect(() => {
    let frame: number;

    const animate = () => {
      setPos((prev) => {
        const speed = 0.005;
        // const speed = 0;

        const nextX = prev.x + (prev.targetX - prev.x) * speed;
        const nextY = prev.y + (prev.targetY - prev.y) * speed;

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

  // クリックで逃げる
  const runAway = () => {
    const padding = 100;
    const nextX = Math.random() * (window.innerWidth - padding);
    const nextY = Math.random() * (window.innerHeight - padding);

    setPos((prev) => ({
      ...prev,
      targetX: nextX,
      targetY: nextY,
    }));
  };

  return (
    <div
      onClick={runAway}
      className="face absolute w-20 h-20 rounded-full bg-black cursor-pointer animate-breathe"
      style={{
        left: pos.x,
        top: pos.y,
      }}
    >
      <div className="absolute w-5 h-5 rounded-full bg-white top-5 left-4">
        <div
          className="absolute w-2 h-2 rounded-full bg-black top-1.5 left-1.5"
          style={{ transform: `translate(${eyeX}px, ${eyeY}px)` }}
        />
      </div>

      <div className="absolute w-5 h-5 rounded-full bg-white top-5 right-4">
        <div
          className="absolute w-2 h-2 rounded-full bg-black top-1.5 left-1.5"
          style={{ transform: `translate(${eyeX}px, ${eyeY}px)` }}
        />
      </div>
    </div>
  );
}
