export type ProjectGroup = 'AI Video' | 'Motion Graphic' | 'Cinematic & Fast Cut';

export const PROJECT_GROUPS: ProjectGroup[] = ['AI Video', 'Motion Graphic', 'Cinematic & Fast Cut'];

export interface StudioProject {
  id: string;
  title: string;
  category: string;
  group: ProjectGroup;
  year: string;
  video: string;
  summary: string;
  deliverables: string;
  runtime: string;
}

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    id: 'ai-1',
    title: 'AI Reel Concept 01',
    category: 'AI Video',
    group: 'AI Video',
    year: '2025',
    video: '/videos/07-ai-1.mp4',
    summary:
      'Vertical promo reel for Lexfino featuring a photorealistic AI spokesperson, animated service highlights, and polished editorial pacing.',
    deliverables: 'AI Visual Direction, Post-Production',
    runtime: 'Reel',
  },
  {
    id: 'sairox-ai-generated',
    title: 'AI Reel Concept 02',
    category: 'AI Video',
    group: 'AI Video',
    year: '2025',
    video: '/videos/11-sairox-ai-generated.mp4',
    summary:
      'Next-gen AI product storytelling blending synthetic cinematography with crisp brand motion.',
    deliverables: 'AI Generation, Edit, Finishing',
    runtime: 'Reel',
  },
  {
    id: 'sairox-motion-graphic',
    title: 'Motion Graphic Concept 01',
    category: 'Motion Graphic',
    group: 'Motion Graphic',
    year: '2025',
    video: '/videos/05-sairox-motion-graphic.mp4',
    summary:
      'Precision motion graphics sequence combining crisp geometric choreography and seamless camera transitions.',
    deliverables: '2D/3D Motion, Compositing, Look Dev',
    runtime: 'Reel',
  },
  {
    id: 'sairox-cooler-motion',
    title: 'Motion Graphic Concept 02',
    category: 'Motion Graphic',
    group: 'Motion Graphic',
    year: '2025',
    video: '/videos/12-sairox-cooler-motion.mp4',
    summary:
      'Product-focused motion graphic highlight emphasizing lighting sweeps, clean framing, and bold pacing.',
    deliverables: '3D Motion Graphics, Color Finishing',
    runtime: 'Spot',
  },
  {
    id: 'maan-sports-coming-soon',
    title: 'Maan Sports — Teaser',
    category: 'Teaser Campaign',
    group: 'Cinematic & Fast Cut',
    year: '2025',
    video: '/videos/08-maan-sports-coming-soon.mp4',
    summary:
      'High-impact launch teaser using punchy title reveals, dramatic pauses, and kinetic cuts.',
    deliverables: 'Teaser Edit, Kinetic Titles, Audio',
    runtime: 'Teaser',
  },
  {
    id: 'kinetic-cut-16',
    title: 'AI Reel Concept 03',
    category: 'AI Video',
    group: 'AI Video',
    year: '2025',
    video: '/videos/16-kinetic-cut.mp4',
    summary:
      'AI-generated 3D character reel combining expressive visual storytelling with smooth motion pacing.',
    deliverables: 'AI Video, Motion & Edit',
    runtime: 'Clip',
  },
  {
    id: 'nissan-gtr-r34',
    title: 'Nissan GT-R R34',
    category: 'Automotive Cut',
    group: 'Cinematic & Fast Cut',
    year: '2025',
    video: '/videos/10-nissan-gtr-r34.mp4',
    summary:
      'High-intensity automotive edit paced around engine transients, speed ramps, and aggressive night grading.',
    deliverables: 'Creative Edit, Sound Design, Color Grade',
    runtime: 'Reel',
  },
  {
    id: 'harsh-edits-reel-1',
    title: 'Motion Graphic Concept 03',
    category: 'Motion Graphic',
    group: 'Motion Graphic',
    year: '2025',
    video: '/videos/13-harsh-edits-reel-1.mp4',
    summary:
      'Fast-cut montage showcasing rhythmic transitions, kinetic typography, and dynamic visual storytelling.',
    deliverables: 'Direction, Fast-Cut Edit, Motion',
    runtime: 'Reel',
  },
  {
    id: 'bake-studio-reel-5',
    title: 'Bake Studio — Reel 05',
    category: 'Brand Reel',
    group: 'Cinematic & Fast Cut',
    year: '2025',
    video: '/videos/01-bake-studio-reel-5.mp4',
    summary:
      'Commercial brand showcase built with tactile macro cuts, clean typography overlays, and warm filmic contrast.',
    deliverables: 'Commercial Edit, Motion Titles',
    runtime: 'Reel',
  },
  {
    id: 'maan-sports-video',
    title: 'Maan Sports — Promo',
    category: 'Commercial Film',
    group: 'Cinematic & Fast Cut',
    year: '2025',
    video: '/videos/02-maan-sports-video.mp4',
    summary:
      'Energetic athletic promo cut structured around explosive action beats and impact sound design.',
    deliverables: 'Editorial Cut, Speed Ramping, Audio Mix',
    runtime: 'Promo',
  },
  {
    id: 'bake-studio-reel-1',
    title: 'Bake Studio — Cut 01',
    category: 'Social Reel',
    group: 'Cinematic & Fast Cut',
    year: '2025',
    video: '/videos/03-bake-studio-reel-1.mp4',
    summary:
      'Hook-driven short-form brand edit crafted for immediate retention and visual polish.',
    deliverables: 'Short-Form Edit, Pacing, Grade',
    runtime: 'Reel',
  },
  {
    id: 'bake-studio-reel-2',
    title: 'Bake Studio — Cut 02',
    category: 'Social Reel',
    group: 'Cinematic & Fast Cut',
    year: '2025',
    video: '/videos/04-bake-studio-reel-2.mp4',
    summary:
      'Rhythmic visual campaign cut pairing snappy frame transitions with crisp detail shots.',
    deliverables: 'Social Cut, Color, Sound Sync',
    runtime: 'Reel',
  },
  {
    id: 'alisha-feature',
    title: 'Editorial Feature',
    category: 'Creative Edit',
    group: 'Cinematic & Fast Cut',
    year: '2025',
    video: '/videos/06-alisha-feature.mp4',
    summary:
      'Portrait-driven editorial cut balancing expressive pacing, clean framing, and atmospheric grading.',
    deliverables: 'Creative Edit, DI Color',
    runtime: 'Feature',
  },
  {
    id: 'mvi-2906',
    title: 'Cinema Sequence 2906',
    category: 'Cinematic Film',
    group: 'Cinematic & Fast Cut',
    year: '2025',
    video: '/videos/09-mvi-2906.mp4',
    summary:
      'Atmospheric cinematic sequence sculpted through natural motion flow and balanced tonal grading.',
    deliverables: 'Cinema Edit, Color Grading',
    runtime: 'Sequence',
  },
  {
    id: 'kinetic-cut-14',
    title: 'Motion Graphic Concept 04',
    category: 'Motion Graphic',
    group: 'Motion Graphic',
    year: '2025',
    video: '/videos/14-kinetic-cut.mp4',
    summary:
      'Tight visual edit engineered for instant scroll-stopping motion and clean rhythmic transitions.',
    deliverables: 'Fast-Cut Edit, Finishing',
    runtime: 'Clip',
  },
  {
    id: 'kinetic-cut-15',
    title: 'Motion Graphic Concept 05',
    category: 'Motion Graphic',
    group: 'Motion Graphic',
    year: '2025',
    video: '/videos/15-kinetic-cut.mp4',
    summary:
      'Product-driven motion graphic spotlight built around dynamic transitions and visual contrast.',
    deliverables: 'Motion Graphic, Pacing',
    runtime: 'Clip',
  },
  {
    id: 'kinetic-cut-17',
    title: 'AI Reel Concept 04',
    category: 'AI Video',
    group: 'AI Video',
    year: '2025',
    video: '/videos/17-kinetic-cut.mp4',
    summary:
      'Polished motion and editing showcase focused on flow, visual rhythm, and clean framing.',
    deliverables: 'Visual Edit, Sound & Grade',
    runtime: 'Clip',
  },
];
