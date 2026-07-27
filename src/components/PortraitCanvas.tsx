'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface FloatingBadge {
  label: string;
  color: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
}

export const PortraitCanvas: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const floatingBadges: FloatingBadge[] = [
    { label: 'React', color: 'border-[#D9D9D2] text-[#111111] bg-white', top: '12%', left: '8%' },
    { label: 'Next.js', color: 'border-[#D9D9D2] text-[#111111] bg-white', top: '24%', right: '4%' },
    { label: 'Node.js', color: 'border-[#D9D9D2] text-[#111111] bg-white', top: '55%', left: '4%' },
    { label: 'MongoDB', color: 'border-[#D9D9D2] text-[#111111] bg-white', top: '72%', right: '10%' },
    { label: 'C++', color: 'border-[#D9D9D2] text-[#111111] bg-white', bottom: '15%', left: '15%' },
    { label: 'Problem Solving', color: 'border-[#FFD400] text-[#111111] bg-[#FAFAF7]', top: '40%', right: '2%' },
  ];

  return (
    <div className="relative w-full max-w-md lg:max-w-lg aspect-square flex items-center justify-center select-none">
      {/* Subtle warm glow */}
      <motion.div
        className="absolute inset-0 rounded-full bg-[#FFD400]/10 blur-3xl"
        animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Parallax tilt container */}
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{
          transform: `perspective(1000px) rotateY(${mousePos.x * 5}deg) rotateX(${-mousePos.y * 5}deg)`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        {/* Photo frame */}
        <div className="relative w-[82%] h-[82%] rounded-3xl p-1 bg-gradient-to-b from-[#D9D9D2] via-[#F3F3EE] to-[#D9D9D2] shadow-xl overflow-hidden border border-[#D9D9D2]">
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none z-10" />
          <Image
            src="/images/profile.jpeg"
            alt="Manoj V — Full-Stack Developer"
            fill
            priority
            className="object-cover object-top rounded-[1.25rem]"
            sizes="(max-width: 768px) 80vw, 40vw"
          />
          {/* Name tag */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-white/90 border border-[#D9D9D2] text-xs font-mono text-[#111111] shadow-md flex items-center gap-2 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Manoj V — CSE &apos;28
          </div>
        </div>

        {/* Floating badges */}
        {floatingBadges.map((badge, idx) => (
          <motion.div
            key={badge.label}
            className={`absolute px-3 py-1 rounded-full text-xs font-mono border shadow-sm pointer-events-none ${badge.color}`}
            style={{ top: badge.top, left: badge.left, right: badge.right, bottom: badge.bottom } as React.CSSProperties}
            animate={{ y: [0, idx % 2 === 0 ? -7 : 7, 0] }}
            transition={{ duration: 4 + idx, repeat: Infinity, ease: 'easeInOut' }}
          >
            {badge.label}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
