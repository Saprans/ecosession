import React, { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { cn } from './cn';

/**
 * Aceternity/Magic UI inspired SpotlightCard:
 * Soft cursor-reactive radial light glow on pointer devices, clean tactile card on mobile.
 */
interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
  children: React.ReactNode;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  spotlightColor = 'rgba(16, 185, 129, 0.14)',
  className,
  children,
  ...props
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        'relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

/**
 * Magic UI inspired BorderBeam:
 * Pure CSS GPU-composited orbiting hairline gradient around a container.
 */
interface BorderBeamProps {
  className?: string;
  colorFrom?: string;
  colorTo?: string;
  durationSec?: number;
}

export const BorderBeam: React.FC<BorderBeamProps> = ({
  className,
  colorFrom = '#10b981',
  colorTo = '#f59e0b',
  durationSec = 7,
}) => {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] p-[1.5px] eco-border-beam-mask',
        className,
      )}
    >
      <div
        className="h-full w-full rounded-[inherit] eco-border-beam-spin"
        style={{
          animationDuration: `${durationSec}s`,
          background: `conic-gradient(from 0deg, transparent 0%, transparent 65%, ${colorFrom} 80%, ${colorTo} 92%, transparent 100%)`,
        }}
      />
    </div>
  );
};

/**
 * Magic UI inspired NumberTicker:
 * Smooth spring-interpolated numeric metric counter.
 */
export const NumberTicker: React.FC<{
  value: number;
  suffix?: string;
  className?: string;
}> = ({ value, suffix = '', className }) => {
  const spring = useSpring(0, { stiffness: 120, damping: 24, mass: 0.6 });
  const rounded = useTransform(spring, (latest) => `${Math.round(latest)}${suffix}`);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span className={cn('tabular-nums', className)}>{rounded}</motion.span>;
};

/**
 * Animate UI / Motion Primitives inspired sliding pill tabs with layoutId spring.
 */
export interface PillTabItem<T extends string> {
  id: T;
  label: string;
  icon?: React.ReactNode;
  badge?: number | string;
}

interface AnimatedPillTabsProps<T extends string> {
  items: PillTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  layoutId: string;
  className?: string;
  pillClassName?: string;
  dark?: boolean;
}

export function AnimatedPillTabs<T extends string>({
  items,
  activeId,
  onChange,
  layoutId,
  className,
  pillClassName,
  dark = false,
}: AnimatedPillTabsProps<T>) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-xl p-1 border',
        dark
          ? 'bg-slate-900/80 border-slate-700/80'
          : 'bg-slate-100/90 border-slate-200/80',
        className,
      )}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={cn(
              'relative z-10 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap select-none',
              isActive
                ? dark
                  ? 'text-white'
                  : 'text-emerald-950'
                : dark
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900',
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className={cn(
                  'absolute inset-0 -z-10 rounded-lg shadow-sm',
                  dark ? 'bg-emerald-600' : 'bg-white border border-slate-200/80',
                  pillClassName,
                )}
              />
            )}
            {item.icon}
            <span>{item.label}</span>
            {item.badge !== undefined && item.badge !== 0 && (
              <span
                className={cn(
                  'ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] font-extrabold',
                  isActive
                    ? dark
                      ? 'bg-white/20 text-white'
                      : 'bg-emerald-100 text-emerald-800'
                    : dark
                      ? 'bg-slate-800 text-slate-300'
                      : 'bg-slate-200 text-slate-700',
                )}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/**
 * ShinyButton — tactile spring-press CTA with soft diagonal sheen sweep.
 */
interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'emerald' | 'dark' | 'amber';
  children: React.ReactNode;
}

export const ShinyButton: React.FC<ShinyButtonProps> = ({
  variant = 'emerald',
  className,
  children,
  disabled,
  ...props
}) => {
  const styles = {
    emerald:
      'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-[0_8px_24px_-6px_rgba(16,185,129,0.55)] hover:from-emerald-400 hover:to-emerald-600 border border-emerald-400/40',
    dark:
      'bg-gradient-to-b from-slate-800 to-slate-900 text-white shadow-[0_8px_24px_-8px_rgba(15,23,42,0.6)] hover:from-slate-700 hover:to-slate-900 border border-slate-700',
    amber:
      'bg-gradient-to-b from-amber-400 to-amber-500 text-slate-950 shadow-[0_8px_24px_-6px_rgba(245,158,11,0.45)] hover:from-amber-300 hover:to-amber-500 border border-amber-300/60',
  }[variant];

  return (
    <motion.button
      whileTap={disabled ? undefined : { scale: 0.975 }}
      whileHover={disabled ? undefined : { y: -1 }}
      transition={{ type: 'spring', stiffness: 450, damping: 28 }}
      disabled={disabled}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-extrabold tracking-tight transition-all disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer',
        styles,
        className,
      )}
      {...(props as any)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </motion.button>
  );
};
