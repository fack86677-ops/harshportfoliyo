import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { StudioProject } from '../data/projects';
import { ShowcaseVideo } from './ShowcaseVideo';
import { cn } from '../lib/utils';

interface InteractiveMarqueeProps {
  projects: StudioProject[];
  onSelectProject: (project: StudioProject) => void;
}

const MARQUEE_RADIUS_CLASSES = [
  'rounded-tl-[100px]',
  'rounded-tr-[100px] rounded-bl-[40px]',
  'rounded-[40px]',
] as const;

function wrapPosition(value: number, halfWidth: number): number {
  if (halfWidth <= 0) return 0;
  return ((value % halfWidth) + halfWidth) % halfWidth;
}

/**
 * Seamless infinite horizontal video marquee supporting:
 * - Continuous auto-scroll (pauses on hover)
 * - Manual Left / Right button controls
 * - Mouse click-and-drag, touch swipe, and horizontal wheel/trackpad scrolling
 */
export function InteractiveMarquee({ projects, onSelectProject }: InteractiveMarqueeProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const isWritingScrollRef = useRef(false);
  const tweenRef = useRef<{
    startPos: number;
    delta: number;
    startTime: number;
    duration: number;
  } | null>(null);

  const [isDragging, setIsDragging] = useState(false);

  const getHalfWidth = () => (trackRef.current ? trackRef.current.scrollWidth / 2 : 0);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const scroller = scrollerRef.current;
      const halfWidth = getHalfWidth();

      if (scroller && halfWidth > 0) {
        if (tweenRef.current) {
          const { startPos, delta, startTime, duration } = tweenRef.current;
          const progress = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - progress, 4);

          posRef.current = wrapPosition(startPos + delta * eased, halfWidth);
          isWritingScrollRef.current = true;
          scroller.scrollLeft = posRef.current;
          isWritingScrollRef.current = false;

          if (progress >= 1) {
            tweenRef.current = null;
          }
        } else if (!isHoveredRef.current && !isDraggingRef.current) {
          const speed = halfWidth / 30;
          posRef.current = wrapPosition(posRef.current + speed * dt, halfWidth);
          isWritingScrollRef.current = true;
          scroller.scrollLeft = posRef.current;
          isWritingScrollRef.current = false;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Handle horizontal trackpad/wheel scrolling seamlessly across the wrap seam.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      const halfWidth = getHalfWidth();
      if (halfWidth <= 0) return;

      event.preventDefault();
      tweenRef.current = null;
      posRef.current = wrapPosition(posRef.current + event.deltaX, halfWidth);
      isWritingScrollRef.current = true;
      scroller.scrollLeft = posRef.current;
      isWritingScrollRef.current = false;
    };

    scroller.addEventListener('wheel', handleWheel, { passive: false });
    return () => scroller.removeEventListener('wheel', handleWheel);
  }, []);

  const stepBy = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    const halfWidth = getHalfWidth();
    if (!scroller || halfWidth <= 0) return;

    const firstCard = trackRef.current?.querySelector('button');
    const stepSize = firstCard ? firstCard.getBoundingClientRect().width + 24 : 364;

    tweenRef.current = {
      startPos: posRef.current,
      delta: direction * stepSize,
      startTime: performance.now(),
      duration: 600,
    };
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    const scroller = scrollerRef.current;
    if (!scroller) return;

    const startX = event.clientX;
    const startPos = posRef.current;
    didDragRef.current = false;
    isDraggingRef.current = true;
    tweenRef.current = null;
    setIsDragging(true);

    const handlePointerMove = (moveEvent: globalThis.PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      if (Math.abs(dx) > 6) {
        didDragRef.current = true;
      }

      const halfWidth = getHalfWidth();
      if (halfWidth <= 0) return;

      posRef.current = wrapPosition(startPos - dx, halfWidth);
      isWritingScrollRef.current = true;
      scroller.scrollLeft = posRef.current;
      isWritingScrollRef.current = false;
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);

      // Reset drag flag right after click bubbling phase finishes
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 0);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
  };

  const handleScroll = () => {
    if (isWritingScrollRef.current || isDraggingRef.current) return;
    const scroller = scrollerRef.current;
    const halfWidth = getHalfWidth();
    if (!scroller || halfWidth <= 0) return;

    const wrapped = wrapPosition(scroller.scrollLeft, halfWidth);
    posRef.current = wrapped;
    if (Math.abs(scroller.scrollLeft - wrapped) > 1) {
      isWritingScrollRef.current = true;
      scroller.scrollLeft = wrapped;
      isWritingScrollRef.current = false;
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepBy(1);
    }
  };

  const renderTrackGroup = (isDuplicate: boolean) => (
    <div className="flex shrink-0 gap-6 pr-6" aria-hidden={isDuplicate}>
      {projects.map((project, index) => {
        const radiusClass = MARQUEE_RADIUS_CLASSES[index % MARQUEE_RADIUS_CLASSES.length];
        return (
          <button
            key={`${project.id}-${isDuplicate ? 'dup' : 'main'}-${index}`}
            type="button"
            tabIndex={isDuplicate ? -1 : 0}
            onClick={() => {
              if (didDragRef.current) return;
              onSelectProject(project);
            }}
            className={cn(
              'group relative aspect-[5/7] w-[250px] shrink-0 overflow-hidden border border-black/10 bg-neutral-900 text-left sm:w-[300px] md:w-[340px]',
              radiusClass,
            )}
          >
            <ShowcaseVideo src={project.video} title={project.title} />
            <span className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100" />
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      id="marquee"
      aria-label="Featured video reels"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="w-full py-10"
    >
      {/* Manual Left / Right Controls */}
      <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between px-6">
        <span className="font-mono text-[14px] uppercase tracking-[0.1em] text-[#525252]">
          Showreel Strip • Drag or Arrow
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Scroll reels left"
            onClick={() => stepBy(-1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/80 text-black backdrop-blur-sm transition-all duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-black hover:bg-black hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Scroll reels right"
            onClick={() => stepBy(1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/80 text-black backdrop-blur-sm transition-all duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-black hover:bg-black hover:text-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Track */}
      <div
        ref={scrollerRef}
        onPointerDown={handlePointerDown}
        onScroll={handleScroll}
        className={cn(
          'no-scrollbar w-full overflow-x-auto select-none',
          isDragging && 'cursor-grabbing',
        )}
      >
        <div ref={trackRef} className="flex w-max">
          {renderTrackGroup(false)}
          {renderTrackGroup(true)}
        </div>
      </div>
    </section>
  );
}
