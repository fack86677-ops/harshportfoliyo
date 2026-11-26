import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import type { TubesCursorInstance } from 'threejs-components/build/cursors/tubes1.min.js';
import { createRandomPalette, DEFAULT_TUBE_PALETTE } from '../lib/palettes';
import { cn } from '../lib/utils';

export interface TubesPaletteInput {
  colors: string[];
  lightsColors: string[];
}

export interface TubesBackgroundProps {
  children?: ReactNode;
  className?: string;
  enableClickInteraction?: boolean;
  colors?: string[];
  lightsColors?: string[];
  lightsIntensity?: number;
  onPaletteChange?: (palette: TubesPaletteInput) => void;
}

const INTERACTIVE_TARGET_SELECTOR =
  'a, button, input, select, textarea, [role="button"], [data-no-tube-randomize]';

export function TubesBackground({
  children,
  className,
  enableClickInteraction = true,
  colors = DEFAULT_TUBE_PALETTE.colors,
  lightsColors = DEFAULT_TUBE_PALETTE.lightsColors,
  lightsIntensity = 200,
  onPaletteChange,
}: TubesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tubesRef = useRef<TubesCursorInstance | null>(null);
  const initialConfigRef = useRef({ colors, lightsColors, lightsIntensity });
  const lastAppliedRef = useRef<string>('');

  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let mounted = true;
    let instance: TubesCursorInstance | null = null;

    const initTubes = async () => {
      if (!canvasRef.current) return;

      try {
        const module = await import('threejs-components/build/cursors/tubes1.min.js');
        const TubesCursor = module.default;

        if (!mounted || !canvasRef.current) return;

        const { colors: initColors, lightsColors: initLights, lightsIntensity: initIntensity } =
          initialConfigRef.current;

        instance = TubesCursor(canvasRef.current, {
          tubes: {
            colors: [...initColors],
            lights: {
              intensity: initIntensity,
              colors: [...initLights],
            },
          },
        });

        tubesRef.current = instance;
        lastAppliedRef.current = `${initColors.join(',')}|${initLights.join(',')}|${initIntensity}`;
        setIsLoaded(true);
      } catch (error) {
        console.error('Failed to initialize TubesCursor:', error);
        if (mounted) {
          setHasError(true);
        }
      }
    };

    initTubes();

    return () => {
      mounted = false;
      if (instance) {
        instance.dispose();
        instance = null;
      }
      tubesRef.current = null;
    };
  }, []);

  // Sync palette and lighting changes without recreating the WebGL context.
  useEffect(() => {
    const app = tubesRef.current;
    if (!app || !isLoaded) return;

    const signature = `${colors.join(',')}|${lightsColors.join(',')}|${lightsIntensity}`;
    if (signature === lastAppliedRef.current) return;
    lastAppliedRef.current = signature;

    if (colors.length >= 2) {
      app.tubes.setColors(colors);
    }
    if (lightsColors.length >= 4) {
      app.tubes.setLightsColors(lightsColors);
    }
    app.tubes.setLightsIntensity(lightsIntensity);
  }, [colors, lightsColors, lightsIntensity, isLoaded]);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!enableClickInteraction || !tubesRef.current) return;

    const target = event.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_TARGET_SELECTOR)) return;

    const next = createRandomPalette();
    lastAppliedRef.current = `${next.colors.join(',')}|${next.lightsColors.join(',')}|${lightsIntensity}`;
    tubesRef.current.tubes.setColors(next.colors);
    tubesRef.current.tubes.setLightsColors(next.lightsColors);
    onPaletteChange?.({
      colors: next.colors,
      lightsColors: next.lightsColors,
    });
  };

  const glowPrimary = colors[0] ?? DEFAULT_TUBE_PALETTE.colors[0];
  const glowSecondary = colors[2] ?? colors[1] ?? DEFAULT_TUBE_PALETTE.colors[2];

  return (
    <div
      className={cn(
        'relative h-full w-full min-h-[400px] overflow-hidden bg-[#050508]',
        className,
      )}
      onClick={handleClick}
    >
      {/* Subtle ambient glow visible during load or if WebGL is unavailable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 30% 35%, ${glowPrimary}24, transparent 52%), radial-gradient(circle at 72% 65%, ${glowSecondary}24, transparent 52%)`,
        }}
      />

      {!hasError && (
        <canvas
          ref={canvasRef}
          className={cn(
            'pointer-events-none absolute inset-0 block h-full w-full transition-opacity duration-700',
            isLoaded ? 'opacity-100' : 'opacity-0',
          )}
          style={{ touchAction: 'none' }}
        />
      )}

      {/* Overlay slot: interactive elements opt back in via pointer-events-auto */}
      <div className="relative z-10 h-full w-full pointer-events-none">{children}</div>
    </div>
  );
}

export default TubesBackground;
