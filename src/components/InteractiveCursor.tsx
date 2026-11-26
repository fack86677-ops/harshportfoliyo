import { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [data-cursor-hover]';

/** Smooth lerped 32px difference-blend cursor for the editorial studio page. */
export function InteractiveCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    const updatePointerType = () => {
      setIsFinePointer(finePointerQuery.matches);
    };

    updatePointerType();
    finePointerQuery.addEventListener('change', updatePointerType);

    if (!finePointerQuery.matches) {
      return () => {
        finePointerQuery.removeEventListener('change', updatePointerType);
      };
    }

    document.body.classList.add('editorial-cursor-none');

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let rafId = 0;
    let hasMoved = false;

    const animate = () => {
      const ease = 0.16;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!hasMoved) {
        current.x = event.clientX;
        current.y = event.clientY;
        hasMoved = true;
        setIsVisible(true);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      const el = event.target as HTMLElement | null;
      setIsHovering(Boolean(el?.closest(INTERACTIVE_SELECTOR)));
    };

    const handlePointerLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
    };

    const handlePointerEnter = () => {
      if (hasMoved) setIsVisible(true);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    document.documentElement.addEventListener('pointerenter', handlePointerEnter);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      document.documentElement.removeEventListener('pointerenter', handlePointerEnter);
      document.body.classList.remove('editorial-cursor-none');
    };
  }, []);

  if (!isFinePointer) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isVisible ? 'opacity-100' : 'opacity-0',
      )}
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    >
      <div
        className={cn(
          'h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black bg-white transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
          isHovering ? 'scale-[2.5]' : 'scale-100',
        )}
      />
    </div>
  );
}
