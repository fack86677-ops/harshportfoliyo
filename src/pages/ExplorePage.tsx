import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Camera,
  Film,
  Home,
  LayoutGrid,
  MessageCircle,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { InteractiveCursor } from '../components/InteractiveCursor';
import { InteractiveMarquee } from '../components/InteractiveMarquee';
import { LiquidEther } from '../components/LiquidEther';
import { MagnificationDock, type DockItemData } from '../components/MagnificationDock';
import { ShowcaseVideo } from '../components/ShowcaseVideo';
import {
  PROJECT_GROUPS,
  STUDIO_PROJECTS,
  type ProjectGroup,
  type StudioProject,
} from '../data/projects';
import { cn } from '../lib/utils';

interface ExplorePageProps {
  onNavigateHome: () => void;
}

const HERO_LINES = ['VISUAL', 'CINEMA'] as const;
const HERO_LINE_DATA = HERO_LINES.map((line, lineIndex) => ({
  line,
  offset: HERO_LINES.slice(0, lineIndex).reduce((sum, prev) => sum + prev.length, 0),
}));
const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;
const ETHER_COLORS = ['#5227FF', '#FF9FFC', '#B19EEF'];

// Paste your Instagram profile URL here when ready
const INSTAGRAM_URL = 'https://www.instagram.com/';
const WHATSAPP_URL = 'https://wa.me/919084772597';

const SKILLS = [
  { name: 'CapCut', level: null },
  { name: 'Premiere Pro', level: null },
  { name: 'After Effects', level: 'Mid Level' },
  { name: 'DaVinci Resolve', level: 'Mid Level' },
  { name: 'Photoshop', level: 'Mid Level' },
] as const;

type FilterCategory = 'All' | ProjectGroup;
const FILTER_OPTIONS: FilterCategory[] = ['All', ...PROJECT_GROUPS];

export function ExplorePage({ onNavigateHome }: ExplorePageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(null);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const dockItems = useMemo<DockItemData[]>(() => {
    const scrollToSection = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      {
        icon: <Home className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />,
        label: '3D Stage',
        onClick: onNavigateHome,
      },
      {
        icon: <Film className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />,
        label: 'Showreel',
        onClick: () => scrollToSection('marquee'),
      },
      {
        icon: <LayoutGrid className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />,
        label: 'Works',
        onClick: () => scrollToSection('projects'),
      },
      {
        icon: <Sparkles className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />,
        label: 'Skills',
        onClick: () => scrollToSection('footer'),
      },
      {
        icon: <Camera className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />,
        label: 'Instagram',
        onClick: () => window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer'),
      },
      {
        icon: <MessageCircle className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />,
        label: 'WhatsApp',
        onClick: () => window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer'),
      },
    ];
  }, [onNavigateHome]);

  const sectionsToRender = useMemo(() => {
    const groups = activeCategory === 'All' ? PROJECT_GROUPS : [activeCategory];
    return groups.map((group) => ({
      group,
      items: STUDIO_PROJECTS.filter((project) => project.group === group),
    }));
  }, [activeCategory]);

  return (
    <div className="relative min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <InteractiveCursor />

      {/* Interactive Liquid Ether Simulation over crisp white canvas */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <LiquidEther
          colors={ETHER_COLORS}
          mouseForce={25}
          cursorSize={120}
          autoDemo
          autoSpeed={0.6}
          autoIntensity={2.5}
          resolution={0.6}
          BFECC
        />
      </div>

      {/* Top Difference-Blend Navigation Header */}
      <header
        className={cn(
          'pointer-events-none inset-x-0 top-0 z-50 px-5 pb-4 pt-20 mix-blend-difference md:p-6',
          menuOpen ? 'fixed pt-6' : 'absolute',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between text-white">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="pointer-events-auto text-[20px] font-bold leading-none tracking-tighter sm:text-[24px]"
          >
            Harsh Portfolio
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110"
          >
            <Plus
              className={cn(
                'h-5 w-5 transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
                menuOpen ? 'rotate-45' : 'rotate-0',
              )}
            />
          </button>
        </div>
      </header>

      {/* Slide-Down Editorial Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0A] px-6 pb-10 pt-28 text-white transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <nav aria-label="Studio Menu" className="mx-auto flex w-full max-w-7xl flex-col">
          {[
            { label: 'Selected Reel', href: '#marquee' },
            { label: 'Philosophy', href: '#statement' },
            { label: 'Archive Grid', href: '#projects' },
            { label: 'Contact', href: '#footer' },
          ].map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-baseline justify-between border-b border-white/10 py-6 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-neutral-400"
            >
              <span className="text-4xl font-bold leading-[0.9] tracking-[-0.05em] sm:text-6xl">
                {item.label}
              </span>
              <span className="font-mono text-[14px] uppercase tracking-[0.1em] text-[#737373]">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onNavigateHome();
            }}
            className="inline-flex items-center gap-2 font-mono text-[14px] uppercase tracking-[0.1em] text-white transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-70"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to 3D Stage</span>
          </button>
          <span className="font-mono text-[14px] uppercase tracking-[0.1em] text-[#737373]">
            Creative Editing &amp; Motion Studio
          </span>
        </div>
      </div>

      {/* Fixed Top-Center macOS-Style Magnification Dock */}
      {!menuOpen && !selectedProject && (
        <div className="pointer-events-none fixed inset-x-0 top-3 z-30 flex justify-center px-3 md:top-4">
          <MagnificationDock
            items={dockItems}
            variant="light"
            position="top"
            panelHeight={isMobile ? 48 : 60}
            baseItemSize={isMobile ? 35 : 42}
            magnification={isMobile ? 50 : 66}
            dockHeight={isMobile ? 68 : 88}
            distance={isMobile ? 130 : 180}
          />
        </div>
      )}

      {/* Main Content Layer */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 pb-12 pt-36 text-center md:min-h-[80vh] md:pb-16 md:pt-28">
          <h1
            aria-label="Visual Cinema"
            className="flex flex-col items-center text-[13vw] font-bold leading-[0.9] tracking-tighter text-black md:text-[12vw]"
          >
            {HERO_LINE_DATA.map(({ line, offset }) => (
              <span key={line} aria-hidden="true" className="block">
                {line.split('').map((char, charIdx) => {
                  const index = offset + charIdx;
                  return (
                    <span key={`${line}-${index}`} className="inline-block overflow-hidden align-top">
                      <motion.span
                        className="inline-block"
                        initial={{ y: '100%' }}
                        animate={{ y: '0%' }}
                        transition={{
                          duration: 1,
                          delay: index * 0.035,
                          ease: EDITORIAL_EASE,
                        }}
                      >
                        {char}
                      </motion.span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <div className="mt-6 overflow-hidden sm:mt-8">
            <motion.p
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, delay: 0.45, ease: EDITORIAL_EASE }}
              className="max-w-2xl text-base font-normal leading-[1.5] tracking-[-0.02em] text-[#525252] sm:text-[24px]"
            >
              Fast-cut video edits, cinematic films, AI creations, and motion graphics designed to capture attention.
            </motion.p>
          </div>
        </section>

        {/* Infinite Project Marquee (auto-scroll + manual left/right controls & drag) */}
        <InteractiveMarquee projects={STUDIO_PROJECTS} onSelectProject={setSelectedProject} />

        {/* Centered Introductory Statement */}
        <motion.section
          id="statement"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto max-w-4xl px-6 py-20 text-center md:py-36"
        >
          <div className="overflow-hidden">
            <motion.p
              variants={{
                hidden: { y: '100%' },
                visible: { y: '0%', transition: { duration: 1, ease: EDITORIAL_EASE } },
              }}
              className="mb-5 font-mono text-[12px] uppercase tracking-[0.1em] text-[#525252] sm:mb-6 sm:text-[14px]"
            >
              Studio Discipline
            </motion.p>
          </div>
          <div className="overflow-hidden">
            <motion.p
              variants={{
                hidden: { y: '100%' },
                visible: { y: '0%', transition: { duration: 1, delay: 0.08, ease: EDITORIAL_EASE } },
              }}
              className="text-xl font-normal leading-[1.4] tracking-[-0.02em] text-black sm:text-4xl"
            >
              Every cut carries rhythm. We craft kinetic commercial edits, generative visual worlds, and precision motion
              systems built for modern cinema.
            </motion.p>
          </div>
        </motion.section>

        {/* Categorized 3-Column Project Grid (phone & desktop) */}
        <section id="projects" className="mx-auto max-w-7xl px-4 pb-28 sm:px-6 md:pb-32">
          <div className="mb-10 flex flex-col gap-5 border-b border-black/10 pb-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold leading-[0.9] tracking-[-0.05em] text-black sm:text-5xl">
                Selected Works
              </h2>
              <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.1em] text-[#525252] sm:text-[14px]">
                01 — {String(STUDIO_PROJECTS.length).padStart(2, '0')} • Categorized Reels
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
              {FILTER_OPTIONS.map((option) => {
                const count =
                  option === 'All'
                    ? STUDIO_PROJECTS.length
                    : STUDIO_PROJECTS.filter((p) => p.group === option).length;
                const isActive = activeCategory === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(option)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-all duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-4 sm:py-2 sm:text-[13px]',
                      isActive
                        ? 'border-black bg-black text-white'
                        : 'border-black/15 bg-white/75 text-black backdrop-blur-sm hover:border-black',
                    )}
                  >
                    {option} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-14 sm:space-y-20">
            {sectionsToRender.map(({ group, items }) => {
              const sectionNumber = PROJECT_GROUPS.indexOf(group) + 1;
              return (
              <div key={group}>
                <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white/80 px-4 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.04)] backdrop-blur-md sm:mb-8 sm:px-6 sm:py-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="inline-flex items-center justify-center rounded-full bg-black px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.08em] text-white sm:px-3 sm:text-xs">
                      0{sectionNumber}
                    </span>
                    <h3 className="font-display text-lg font-bold uppercase leading-none tracking-[-0.03em] text-black sm:text-3xl">
                      {group}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-black/15 bg-black/5 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-black sm:text-xs">
                    {String(items.length).padStart(2, '0')} Clips
                  </span>
                </div>

                {/* Always 3 videos per row on mobile and desktop */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-5 lg:gap-8">
                  {items.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group block w-full text-left"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-black/10 bg-neutral-900 sm:rounded-lg">
                        <ShowcaseVideo src={project.video} title={project.title} />
                        <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100" />
                        <span className="pointer-events-none absolute right-3 top-3 hidden h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-black/10 bg-white text-black opacity-0 transition-all duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 sm:inline-flex">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <div className="mt-2 border-t border-black/10 pt-2 sm:mt-4 sm:pt-3.5">
                        <h4 className="truncate text-[11px] font-bold leading-tight tracking-[-0.02em] text-black sm:text-lg lg:text-[22px]">
                          {project.title}
                        </h4>
                        <div className="mt-0.5 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.06em] text-[#525252] sm:mt-1.5 sm:text-[11px] lg:text-[13px]">
                          <span className="truncate">{project.category}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              );
            })}
          </div>
        </section>

        {/* High-Contrast Dark Footer */}
        <footer id="footer" className="bg-[#0A0A0A] px-6 pb-10 pt-24 text-white">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
              <div className="md:col-span-2">
                <div className="text-5xl font-bold leading-[0.9] tracking-[-0.05em] sm:text-6xl">Harsh Portfolio</div>
                <div className="mt-8 max-w-md">
                  <h4 className="mb-4 font-mono text-[14px] uppercase tracking-[0.1em] text-[#737373]">Skills</h4>
                  <ul className="divide-y divide-white/10 border-y border-white/10 text-base tracking-[-0.02em]">
                    {SKILLS.map((skill) => (
                      <li key={skill.name} className="flex items-baseline justify-between py-2.5">
                        <span className="text-white">{skill.name}</span>
                        {skill.level && (
                          <span className="font-mono text-[14px] uppercase tracking-[0.1em] text-[#737373]">
                            {skill.level}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="mb-5 font-mono text-[14px] uppercase tracking-[0.1em] text-[#737373]">Socials</h4>
                <ul className="space-y-3 text-base tracking-[-0.02em]">
                  <li>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-white transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-60"
                    >
                      <span>Instagram</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-white transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-60"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-5 font-mono text-[14px] uppercase tracking-[0.1em] text-[#737373]">Contact</h4>
                <ul className="space-y-3 text-base tracking-[-0.02em]">
                  <li>
                    <a
                      href="mailto:Harshdhiman332@gmail.com"
                      className="break-all text-white transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-60"
                    >
                      Harshdhiman332@gmail.com
                    </a>
                  </li>
                  <li className="text-[#737373]">Available Worldwide</li>
                  <li className="pt-2">
                    <button
                      type="button"
                      onClick={onNavigateHome}
                      className="inline-flex items-center gap-2 border-b border-white/20 pb-1 font-mono text-[14px] uppercase tracking-[0.1em] text-white transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-65"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>3D Stage</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[14px] text-[#737373] sm:flex-row sm:items-center">
              <p>© 2026 Harsh Portfolio. All rights reserved.</p>
              <p className="font-mono text-[14px] uppercase tracking-[0.1em]">Editorial Motion &amp; AI Cinema</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-xl border border-black/10 bg-white text-black"
          >
            <div className="aspect-[16/9] w-full overflow-hidden bg-black">
              <video
                key={selectedProject.id}
                src={selectedProject.video}
                controls
                autoPlay
                loop
                playsInline
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[14px] uppercase tracking-[0.1em] text-[#525252]">
                    {selectedProject.category} • {selectedProject.year} • {selectedProject.runtime}
                  </span>
                  <h3 className="mt-2 text-3xl font-bold leading-[0.9] tracking-[-0.05em] text-black">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-black hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-base font-normal leading-[1.5] tracking-[-0.02em] text-[#525252]">
                {selectedProject.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-4 font-mono text-[14px] uppercase tracking-[0.1em] text-[#737373]">
                <span>Deliverables</span>
                <span className="text-black">{selectedProject.deliverables}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
