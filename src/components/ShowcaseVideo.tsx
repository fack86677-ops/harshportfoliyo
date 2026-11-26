import { useEffect, useRef } from 'react';
import { cn } from '../lib/utils';

interface ShowcaseVideoProps {
  src: string;
  title: string;
  className?: string;
}

/**
 * Viewport-aware muted looping video tile.
 * Pauses off-screen so many high-bitrate showcase clips stay responsive.
 */
export function ShowcaseVideo({ src, title, className }: ShowcaseVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          video.play().catch(() => {
            // Browser autoplay policy may defer playback until interaction
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px', threshold: 0.01 },
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      aria-label={title}
      muted
      loop
      playsInline
      preload="metadata"
      className={cn(
        'h-full w-full object-cover grayscale transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0',
        className,
      )}
    />
  );
}
