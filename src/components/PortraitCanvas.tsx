'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export const PortraitCanvas: React.FC = () => {
  return (
    <div className="relative w-full max-w-md lg:max-w-lg aspect-square flex items-center justify-center select-none">
      {/* Subtle warm glow */}
      <motion.div
        className="absolute inset-0 rounded-full bg-[#FFD400]/10 blur-3xl"
        animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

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
      </div>
    </div>
  );
};
