import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
  type SpringOptions,
} from 'framer-motion';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../lib/utils';

export type DockItemData = {
  icon: ReactNode;
  label: ReactNode;
  onClick: () => void;
  className?: string;
};

export type DockProps = {
  items: DockItemData[];
  className?: string;
  variant?: 'light' | 'dark';
  position?: 'top' | 'bottom';
  distance?: number;
  panelHeight?: number;
  baseItemSize?: number;
  dockHeight?: number;
  magnification?: number;
  spring?: SpringOptions;
};

type DockItemProps = {
  item: DockItemData;
  variant: 'light' | 'dark';
  position: 'top' | 'bottom';
  mouseX: MotionValue<number>;
  spring: SpringOptions;
  distance: number;
  baseItemSize: number;
  magnification: number;
};

function DockLabel({
  children,
  isHovered,
  variant,
  position,
}: {
  children: ReactNode;
  isHovered: MotionValue<number>;
  variant: 'light' | 'dark';
  position: 'top' | 'bottom';
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = isHovered.on('change', (latest) => {
      setIsVisible(latest === 1);
    });
    return () => unsubscribe();
  }, [isHovered]);

  const isTop = position === 'top';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: isTop ? 10 : -10 }}
          exit={{ opacity: 0, y: 0 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'pointer-events-none absolute left-1/2 w-fit whitespace-pre rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] shadow-md',
            isTop ? '-bottom-9' : '-top-9',
            variant === 'light'
              ? 'border-black/15 bg-black text-white'
              : 'border-white/15 bg-zinc-950 text-white',
          )}
          role="tooltip"
          style={{ x: '-50%' }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DockItem({
  item,
  variant,
  position,
  mouseX,
  spring,
  distance,
  magnification,
  baseItemSize,
}: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isHovered = useMotionValue(0);

  const mouseDistance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect() ?? {
      x: 0,
      width: baseItemSize,
    };
    return val - rect.x - rect.width / 2;
  });

  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseItemSize, magnification, baseItemSize],
  );
  const size = useSpring(targetSize, spring);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      item.onClick();
    }
  };

  return (
    <motion.div
      ref={ref}
      style={{ width: size, height: size }}
      onHoverStart={() => isHovered.set(1)}
      onHoverEnd={() => isHovered.set(0)}
      onFocus={() => isHovered.set(1)}
      onBlur={() => isHovered.set(0)}
      onClick={item.onClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border shadow-sm transition-colors duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none',
        variant === 'light'
          ? 'border-black/10 bg-white/95 text-black hover:border-black hover:bg-black hover:text-white'
          : 'border-white/15 bg-white/10 text-white hover:border-white/40 hover:bg-white hover:text-black',
        item.className,
      )}
      tabIndex={0}
      role="button"
      aria-label={typeof item.label === 'string' ? item.label : undefined}
    >
      <div className="flex items-center justify-center">{item.icon}</div>
      <DockLabel isHovered={isHovered} variant={variant} position={position}>
        {item.label}
      </DockLabel>
    </motion.div>
  );
}

/** macOS-inspired floating dock with Framer Motion spring magnification and tooltips. */
export function MagnificationDock({
  items,
  className = '',
  variant = 'light',
  position = 'bottom',
  spring = { mass: 0.1, stiffness: 150, damping: 12 },
  magnification = 70,
  distance = 200,
  panelHeight = 64,
  dockHeight = 92,
  baseItemSize = 50,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const isHovered = useMotionValue(0);

  const maxHeight = useMemo(
    () => Math.max(dockHeight, magnification + Math.round(magnification * 0.35)),
    [dockHeight, magnification],
  );
  const heightRow = useTransform(isHovered, [0, 1], [panelHeight, maxHeight]);
  const height = useSpring(heightRow, spring);
  const isTop = position === 'top';

  return (
    <motion.div
      style={{ height, scrollbarWidth: 'none' }}
      className={cn(
        'pointer-events-none flex max-w-full justify-center',
        isTop ? 'items-start' : 'items-end',
      )}
    >
      <motion.div
        onMouseMove={({ clientX }) => {
          isHovered.set(1);
          mouseX.set(clientX);
        }}
        onMouseLeave={() => {
          isHovered.set(0);
          mouseX.set(Infinity);
        }}
        className={cn(
          'pointer-events-auto flex w-fit gap-1.5 rounded-3xl border px-2.5 shadow-[0_14px_38px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:gap-3 sm:px-4',
          isTop ? 'items-start pt-1.5 sm:pt-2' : 'items-end pb-1.5 sm:pb-2',
          variant === 'light'
            ? 'border-black/15 bg-white/85'
            : 'border-white/15 bg-black/60',
          className,
        )}
        style={{ height: panelHeight }}
        role="toolbar"
        aria-label="Portfolio navigation dock"
      >
        {items.map((item, index) => (
          <DockItem
            key={typeof item.label === 'string' ? item.label : index}
            item={item}
            variant={variant}
            position={position}
            mouseX={mouseX}
            spring={spring}
            distance={distance}
            magnification={magnification}
            baseItemSize={baseItemSize}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

export default MagnificationDock;
