import { useEffect, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Shuffle, Sparkles } from 'lucide-react';
import { TubesBackground, type TubesPaletteInput } from './components/TubesBackground';
import { ExplorePage } from './pages/ExplorePage';
import {
  DEFAULT_TUBE_PALETTE,
  createRandomPalette,
  type TubePalette,
} from './lib/palettes';

const EXPLORE_PAGE_PATH = '/explore';

function isExploreRoute(): boolean {
  return window.location.pathname.toLowerCase().startsWith(EXPLORE_PAGE_PATH);
}

export default function App() {
  const [route, setRoute] = useState<'home' | 'explore'>(() =>
    isExploreRoute() ? 'explore' : 'home',
  );
  const [activePalette, setActivePalette] = useState<TubePalette>(DEFAULT_TUBE_PALETTE);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(isExploreRoute() ? 'explore' : 'home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (target: 'home' | 'explore', event?: MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault();
    const nextPath = target === 'explore' ? EXPLORE_PAGE_PATH : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (route === 'explore') {
    return <ExplorePage onNavigateHome={() => navigateTo('home')} />;
  }

  const handleRandomize = () => {
    setActivePalette(createRandomPalette());
  };

  const handleBackgroundPaletteChange = (palette: TubesPaletteInput) => {
    setActivePalette({
      id: 'custom',
      name: 'Randomized',
      colors: [
        palette.colors[0] ?? DEFAULT_TUBE_PALETTE.colors[0],
        palette.colors[1] ?? DEFAULT_TUBE_PALETTE.colors[1],
        palette.colors[2] ?? DEFAULT_TUBE_PALETTE.colors[2],
      ],
      lightsColors: [
        palette.lightsColors[0] ?? DEFAULT_TUBE_PALETTE.lightsColors[0],
        palette.lightsColors[1] ?? DEFAULT_TUBE_PALETTE.lightsColors[1],
        palette.lightsColors[2] ?? DEFAULT_TUBE_PALETTE.lightsColors[2],
        palette.lightsColors[3] ?? DEFAULT_TUBE_PALETTE.lightsColors[3],
      ],
    });
  };

  const accentPrimary = activePalette.colors[0];
  const heroButtonStyle = {
    boxShadow: `0 0 24px ${accentPrimary}26, inset 0 1px 0 rgba(255,255,255,0.12)`,
  };

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      {/* Floating glassmorphic navigation */}
      <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/12 bg-black/45 px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-white">
            <span
              className="h-2.5 w-2.5 rounded-full transition-colors duration-500"
              style={{
                backgroundColor: accentPrimary,
                boxShadow: `0 0 12px ${accentPrimary}`,
              }}
            />
            <span className="font-display tracking-tight">Harsh Portfolio</span>
          </a>

          <div className="hidden items-center gap-7 text-xs font-medium text-zinc-300 md:flex">
            <span>Video Editing</span>
            <span>Motion Graphics</span>
            <span>Visual Effects</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/20"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Shift Look</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Stage: Full-viewport interactive 3D Tubes canvas */}
      <main id="top" className="relative h-[100svh] min-h-[640px] w-full">
        <TubesBackground
          colors={activePalette.colors}
          lightsColors={activePalette.lightsColors}
          lightsIntensity={200}
          enableClickInteraction
          onPaletteChange={handleBackgroundPaletteChange}
        >
          <div className="mx-auto flex h-full max-w-6xl flex-col items-center justify-between px-4 pb-8 pt-22 text-center sm:px-6 sm:pt-24">
            <div className="pointer-events-auto flex w-full justify-start">
              <button
                type="button"
                onClick={handleRandomize}
                style={heroButtonStyle}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition duration-300 hover:scale-[1.02] hover:border-white/35 hover:bg-white/20"
              >
                <Sparkles className="h-4 w-4" />
                <span>Randomize Glow</span>
              </button>
            </div>

            {/* Central Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex max-w-3xl flex-col items-center gap-6"
            >
              <div className="space-y-3 select-none">
                <h1 className="font-display text-5xl font-bold tracking-tighter text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-7xl md:text-8xl">
                  Create. Edit.
                  <span className="block bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                    Animate.
                  </span>
                </h1>
                <p className="mx-auto max-w-xl text-sm leading-relaxed text-zinc-200/85 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base">
                  Fast-cut video edits, cinematic videos, AI creations and motion graphics designed to capture
                  attention.
                </p>
              </div>

              {/* Glassmorphic CTA */}
              <div className="pointer-events-auto flex flex-col items-center">
                <a
                  href={EXPLORE_PAGE_PATH}
                  onClick={(event) => navigateTo('explore', event)}
                  style={heroButtonStyle}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition duration-300 hover:scale-[1.02] hover:border-white/35 hover:bg-white/20"
                >
                  <span>Explore Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Bottom Interaction Cue */}
            <div className="pointer-events-none flex flex-col items-center gap-2 text-zinc-400">
              <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-300/75">
                Move cursor • Click backdrop to shift glow
              </span>
            </div>
          </div>
        </TubesBackground>
      </main>
    </div>
  );
}
