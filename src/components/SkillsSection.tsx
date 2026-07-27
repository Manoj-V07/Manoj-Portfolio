'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { skillCategories } from '@/data/portfolioData';
import {
  SiC, SiCplusplus, SiCss, SiExpress, SiGithub, SiGit,
  SiHtml5, SiOpenjdk, SiJavascript, SiMongodb, SiNodedotjs,
  SiOpenapiinitiative, SiPostgresql, SiPostman, SiReact,
  SiTailwindcss, SiVercel,
} from 'react-icons/si';
import {
  Binary, Boxes, Cloud, Database, Globe, LayoutGrid,
  ShieldCheck, Webhook, type LucideIcon,
} from 'lucide-react';

type SkillItem = { name: string; icon: React.ElementType; color: string; label: string };

const iconMap: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  C: { icon: SiC, color: '#A8B9CC', label: 'C' },
  'C++': { icon: SiCplusplus, color: '#00599C', label: 'C++' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E', label: 'JavaScript' },
  Java: { icon: SiOpenjdk, color: '#ED8B00', label: 'Java' },
  HTML: { icon: SiHtml5, color: '#E34F26', label: 'HTML' },
  CSS: { icon: SiCss, color: '#1572B6', label: 'CSS' },
  'React.js': { icon: SiReact, color: '#61DAFB', label: 'React.js' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#38BDF8', label: 'Tailwind CSS' },
  'Node.js': { icon: SiNodedotjs, color: '#339933', label: 'Node.js' },
  'Express.js': { icon: SiExpress, color: '#333333', label: 'Express.js' },
  'REST APIs': { icon: SiOpenapiinitiative, color: '#6EE7B7', label: 'REST APIs' },
  MongoDB: { icon: SiMongodb, color: '#47A248', label: 'MongoDB' },
  SQL: { icon: Database, color: '#5F5F5F', label: 'SQL' },
  PostgreSQL: { icon: SiPostgresql, color: '#336791', label: 'PostgreSQL' },
  Git: { icon: SiGit, color: '#F05032', label: 'Git' },
  GitHub: { icon: SiGithub, color: '#111111', label: 'GitHub' },
  Postman: { icon: SiPostman, color: '#FF6C37', label: 'Postman' },
  Vercel: { icon: SiVercel, color: '#111111', label: 'Vercel' },
  'AWS EC2': { icon: Cloud, color: '#FF9900', label: 'AWS EC2' },
  'AWS S3': { icon: Cloud, color: '#FF9900', label: 'AWS S3' },
  'Data Structures & Algorithms': { icon: Binary, color: '#5F5F5F', label: 'Data Structures & Algorithms' },
  'Object-Oriented Programming': { icon: Boxes, color: '#5F5F5F', label: 'Object-Oriented Programming' },
  'Database Management Systems': { icon: Database, color: '#5F5F5F', label: 'Database Management Systems' },
  'Computer Networks': { icon: Globe, color: '#5F5F5F', label: 'Computer Networks' },
  'API Development': { icon: Webhook, color: '#5F5F5F', label: 'API Development' },
  Authentication: { icon: ShieldCheck, color: '#5F5F5F', label: 'Authentication' },
};

const skillItems: SkillItem[] = skillCategories.flatMap(category =>
  category.skills.map(skill => {
    const iconInfo = iconMap[skill.name] ?? { icon: LayoutGrid, color: '#5F5F5F', label: skill.name };
    return { name: skill.name, icon: iconInfo.icon, color: iconInfo.color, label: iconInfo.label };
  }),
);

export const SkillsSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pointerRef = useRef({ active: false, x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);
  const velocityRef = useRef(skillItems.map(() => ({ x: 0, y: 0 })));

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    const animate = () => {
      const { active, x: pointerX, y: pointerY } = pointerRef.current;
      const radius = 160;
      const springStrength = 0.09;
      const damping = 0.80;

      itemRefs.current.forEach((element, index) => {
        if (!element) return;
        const velocity = velocityRef.current[index];
        const rect = element.getBoundingClientRect();
        const gridRect = grid.getBoundingClientRect();
        const cx = rect.left - gridRect.left + rect.width / 2;
        const cy = rect.top - gridRect.top + rect.height / 2;

        let forceX = 0;
        let forceY = 0;

        if (active) {
          const dx = cx - pointerX;
          const dy = cy - pointerY;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < radius) {
            const influence = 1 - dist / radius;
            const force = influence * influence * 28;
            forceX = (dx / dist) * force;
            forceY = (dy / dist) * force;
          }
        }

        velocity.x = (velocity.x + forceX - velocity.x * springStrength) * damping;
        velocity.y = (velocity.y + forceY - velocity.y * springStrength) * damping;
        const maxShift = 60;
        velocity.x = Math.max(-maxShift, Math.min(maxShift, velocity.x));
        velocity.y = Math.max(-maxShift, Math.min(maxShift, velocity.y));
        element.style.transform = `translate(${velocity.x}px, ${velocity.y}px)`;
      });

      frameRef.current = window.requestAnimationFrame(animate);
    };

    frameRef.current = window.requestAnimationFrame(animate);
    return () => { if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current); };
  }, [reducedMotion]);

  const updatePointer = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const grid = gridRef.current;
    if (!grid) return;
    const rect = grid.getBoundingClientRect();
    pointerRef.current = { active: true, x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const resetPointer = () => { pointerRef.current.active = false; };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F3F3EE] py-24"
      onPointerMove={updatePointer}
      onPointerLeave={resetPointer}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl space-y-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9D9D2] bg-white px-3 py-1 font-mono text-xs uppercase tracking-widest text-[#5F5F5F]">
            Act Two — The Builder
          </div>
          <h2 className="text-3xl font-extrabold text-[#111111] sm:text-4xl font-heading">
            Technology Universe
          </h2>
          <p className="text-base leading-relaxed text-[#5F5F5F] sm:text-lg font-light italic">
            &quot;Every product is a connected system. These are the technologies I use to turn ideas into working experiences.&quot;
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-5 gap-x-2 gap-y-6 place-items-center"
        >
          {skillItems.map((item, index) => {
            const Icon = item.icon as React.ElementType;
            return (
              <button
                key={item.name}
                ref={node => { itemRefs.current[index] = node; }}
                type="button"
                aria-label={item.label}
                title={item.label}
                className="group relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D9D9D2] bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-[#FFD400] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD400] sm:h-[4.5rem] sm:w-[4.5rem]"
                style={{ willChange: 'transform' }}
              >
                <span className="sr-only">{item.label}</span>
                <Icon aria-hidden="true" className="h-7 w-7 sm:h-8 sm:w-8" style={{ color: item.color }} />
                <span className="pointer-events-none absolute -bottom-3 left-1/2 z-20 -translate-x-1/2 translate-y-full whitespace-nowrap rounded-full border border-[#D9D9D2] bg-[#111111] px-2.5 py-1 text-[10px] font-mono text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

function _unused() {
  const Icon = ((props: { className?: string }) => <svg {...props} />) as LucideIcon;
  return <Icon />;
}
void _unused;
