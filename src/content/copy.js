import {
  LuAward,
  LuBrush,
  LuCalendar,
  LuCamera,
  LuCode,
  LuCompass,
  LuCpu,
  LuFilm,
  LuFlame,
  LuGlobe,
  LuHeart,
  LuLayers,
  LuLightbulb,
  LuMic,
  LuMusic,
  LuPalette,
  LuRocket,
  LuSparkles,
  LuStar,
  LuUsers,
  LuZap,
} from 'react-icons/lu'
import { EVENT_ZONES } from './games.js'

/*
 * ALL PAGE COPY FOR LUMINAFEST 2026.
 */

export const PILLARS = {
  play: { label: 'Inspire', icon: LuMic, color: 'red' },
  build: { label: 'Build', icon: LuCpu, color: 'blue' },
  create: { label: 'Exhibit', icon: LuPalette, color: 'gold' },
}

// 1. HERO
export const HERO = {
  eyebrow: 'LuminaFest 2026 · Nov 14–16 · Innovation & Cultural Summit',
  headline: ['Big ideas.', 'Bold stage.', 'A brighter'],
  headlineAccent: 'spark.',
  taglineStart: 'Every movement starts with',
  flipWords: ['a blank stage', 'a rough sketch', 'an open mic', 'a shared idea'],
  taglineAccent: 'Let’s ignite yours.',
  srTagline: 'Every movement starts with a blank stage — or a shared idea. Let’s ignite yours.',
  scrollHint: 'Scroll to explore',

  board: {
    todoTitle: 'Festival Checklist:',
    todo: [
      { text: 'Keynotes', done: true },
      { text: 'Hands-on Labs', done: true },
      { text: 'Art Pavilion', done: true },
      { text: 'Meet Creators', done: true },
      { text: 'Night Concert', done: true },
      { text: 'Aftermovie', done: false },
    ],
    stamp: ['Live Now', 'Nov 14–16'],
    note: 'Doors open at 9:30 AM sharp!',
    clock: { time: '10:00 AM', caption: 'Opening Keynote…' },
    skillIssue: ['New to the fest?', 'All tracks open.'],
    sticky: ['Bold ideas.', 'Brighter people.'],
  },
}

export const STATS = [
  { value: '4', label: 'Main festival pillars', icon: LuSparkles },
  { value: `${EVENT_ZONES.length}`, label: 'Interactive event zones', icon: LuCompass },
  { value: '72h', label: 'Continuous festival energy', icon: LuCalendar },
  { value: '∞', label: 'Stories & collaborations', icon: LuFlame },
]

export const MARQUEE = {
  pillars: ['Keynotes', 'Labs', 'Exhibits', 'Concerts', 'Films', 'Design', 'Connect'],
  tools: ['Photography', 'Robotics', 'Motion Art', 'Live Music', 'AI Studio', 'Stagecraft', 'Storytelling', 'Networking'],
}

// 2. WHAT ACTUALLY HAPPENS AT THE EVENT
export const WHAT_WE_DO = {
  kicker: 'Four stages, one summit',
  title: 'What Happens at LuminaFest',
  cards: [
    {
      title: 'Inspire',
      color: 'red',
      icon: LuMic,
      badge: LuSparkles,
      text: 'Main-stage keynotes, founder fireside chats, and live creative panels with speakers shaping tech, media, and design.',
      tag: 'Keynotes',
    },
    {
      title: 'Build',
      color: 'blue',
      icon: LuCpu,
      badge: LuCode,
      text: 'Hands-on engineering sprints, robotics demos, and interactive design labs where attendees prototype working projects live.',
      tag: 'Workshops',
    },
    {
      title: 'Exhibit',
      color: 'gold',
      icon: LuPalette,
      badge: LuCamera,
      text: 'Walk-through digital light installations, indie short-film screenings, mural walls, and photography galleries.',
      tag: 'Expo & Art',
    },
    {
      title: 'Celebrate',
      color: 'purple',
      icon: LuMusic,
      badge: LuAward,
      text: 'Open-air twilight concerts, synchronized drone light choreography, and closing awards celebrating every maker.',
      tag: 'Night Show',
    },
  ],
}

// 3. ABOUT SECTION
export const WHY = {
  titleStart: 'About',
  titleCircled: 'LuminaFest',
  intro:
    'More than a conference and brighter than a campus fair — LuminaFest brings engineers, visual artists, filmmakers, musicians, and curious minds under one roof for three days of workshops, live exhibitions, and unforgettable evening performances.',
  items: [
    {
      title: 'We learn together',
      icon: LuLightbulb,
      text: 'Practical talks and interactive AMAs that skip buzzwords and dive straight into real craft and storytelling.',
    },
    {
      title: 'We build together',
      icon: LuRocket,
      text: '24-hour civic innovation sprints, robotics sandboxes, and rapid design jams open to every background.',
    },
    {
      title: 'We celebrate together',
      icon: LuUsers,
      text: 'Sunset amphitheater sets, short film premieres, gallery walks, and a community that keeps creating year-round.',
    },
  ],
  quote: {
    icon: LuStar,
    text: 'Come for one talk — stay for the midnight light show and leave with three collaborators.',
    cite: 'Festival Producer · LuminaFest 2026',
  },
}

// 4. EVENT ZONES SELECTOR
export const TOURNAMENTS = {
  kicker: 'Zone 01 — Explore',
  title: 'Festival Zones & Experiences',
  note: 'Pick a zone',
  intro:
    'Fifteen curated zones running across the Main Auditorium, Arts Pavilion, and Open Amphitheater. Click any zone tile to inspect what awaits inside.',
  select: {
    title: 'Select an event zone',
    player: 'Z1',
    pause: 'Pause',
    play: 'Play',
    what: 'the zone showcase animation',
  },
  format: {
    title: 'Festival Flow',
    icon: LuAward,
    stages: ['Morning keynotes & hands-on labs', 'Afternoon gallery & pitch showcases', 'Evening light show & live music finale.'],
  },
}

// 5. INNOVATION & LABS TRACK
export const GAME_DEV_TRACK = {
  id: 'build',
  color: 'blue',
  kicker: 'Track 02 — Innovation Labs',
  title: 'Build & Prototype Live',
  intro:
    'Walk into a lab with an idea and walk out with a working prototype. Mentors, hardware kits, and studio spaces are open all three days.',
  steps: [
    {
      title: 'Ideate',
      icon: LuLightbulb,
      text: 'Kickoff design-thinking prompts, team matching boards, and rapid problem-framing with mentors.',
    },
    {
      title: 'Prototype',
      icon: LuLayers,
      text: 'Hands-on booths with AI tools, interactive projection sensors, web graphics, and live hardware rigs.',
    },
    {
      title: 'Showcase',
      icon: LuRocket,
      text: 'Present your finished build on the Innovation Pavilion floor to judges, guests, and live visitors.',
    },
  ],
  quote: {
    icon: LuZap,
    text: 'A working three-minute demo teaches more than thirty slides ever could.',
  },
}

// 5b. LIVE STAGE AUTOMATION LAB
export const DEV_LAB = {
  id: 'dev-lab',
  kicker: 'Behind the stage',
  title: 'Live Stage & Lighting Console',
  intro: 'How our production crew synchronizes audio spectrums, projection cues, and drone patterns in real time.',
  project: 'luminafest-stage-ctrl',
  file: 'stage_cues.js',
  code: `// Synchronized Mainstage Light & Drone Cue Script
export function triggerOpeningCue(stage, clock) {
  const bpm = 124
  const pulse = Math.sin((clock * bpm) / 60 * Math.PI)

  stage.setSpotlights({
    cyanBeam: 0.65 + pulse * 0.35,
    violetWash: 0.85,
  })

  if (clock > 8.0) {
    stage.launchDroneFormation('STARBURST_ARCH')
  }
  return stage.status() // synced at 60Hz
}`,
  console: [
    { tone: 'info', text: 'Booting Mainstage DMX & Projection Controller…' },
    { tone: 'info', text: 'Syncing 48 sky-drone beacons at 60 Hz' },
    { tone: 'warn', text: 'CHECK: Sunset amphitheater audio latency 4.2ms' },
    { tone: 'ok', text: 'Ready: All 4 stage zones locked for Opening Night.' },
  ],
  logTitle: 'production cue-log --latest',
  commits: [
    { hash: 'f91a20c', msg: 'cue: finale fireworks & drone arch synced' },
    { hash: '8c4d11b', msg: 'audio: calibrated amphitheater surround array' },
    { hash: '3e7b90a', msg: 'visuals: loaded 4K generative mural shaders' },
    { hash: '2a1f44e', msg: 'stage: keynote timer & live Q&A bridge online' },
    { hash: '1b8c32d', msg: 'expo: interactive light pavilion sensors verified' },
    { hash: '0a4e19f', msg: 'init: LuminaFest 2026 production rig booted' },
  ],
}

// 6. ARTS & EXHIBITION TRACK
export const DIGITAL_ARTS_TRACK = {
  id: 'create',
  color: 'gold',
  kicker: 'Track 03 — Visual Arts & Media',
  title: 'Exhibit & Visual Storytelling',
  intro: 'From large-scale live murals to indie short films and documentary photography, the Arts Pavilion is alive from morning till midnight.',
  steps: [
    {
      title: 'Sketch & Concept',
      icon: LuBrush,
      text: 'Watch illustrators and concept artists transform blank canvases into towering stage murals live.',
    },
    {
      title: 'Film & Photo',
      icon: LuFilm,
      text: 'Curated gallery walls and hourly micro-cinema screenings spotlighting emerging student directors.',
    },
    {
      title: 'Interactive Light',
      icon: LuSparkles,
      text: 'Step inside responsive projection tunnels and sound-reactive visual installations.',
    },
  ],
  quote: {
    icon: LuPalette,
    text: 'Every brushstroke, frame, and beam of light tells a story worth sharing.',
  },
}

// 6b. LIVE ILLUSTRATION STUDIO
export const ART_PROCESS = {
  id: 'art-process',
  kicker: 'Live Studio Demo',
  title: 'From Blank Canvas to Festival Poster',
  intro: 'Scroll down to watch how our visual design team builds a LuminaFest centerpiece artwork layer by layer.',
  file: 'festival_mascot_keyart.studio',
  stages: [
    { title: 'Rough sketch', text: 'Loose gesture lines and bold silhouettes to lock the posture and energy.' },
    { title: 'Clean linework', text: 'Crisp ink contours that define every fold, accessory, and expression.' },
    { title: 'Base palette', text: 'Cool slate blues, electric crimson, and solar amber laid on clean layers.' },
    { title: 'Lighting & depth', text: 'Dramatic stage rim light and soft ambient shadows bring depth.' },
    { title: 'Final showcase', text: 'Luminous highlights and atmospheric sparks ready for mainstage banners.' },
  ],
}

// 6c. EXHIBITION CATEGORIES
export const ART_STYLES = {
  id: 'art-styles',
  kicker: 'Pavilion Highlights',
  title: 'Inside the Creative Expo',
  intro: 'Six flagship creative showcases featured on the pavilion floor — visit our full Gallery page for photos and live videos.',
  styles: [
    { art: 'character', color: 'red', title: 'Character & Mural Art', text: 'Large-format illustrations and character concept boards painted live.' },
    { art: 'concept', color: 'blue', title: 'Scenic Environments', text: 'Atmospheric stage backdrops and twilight architectural paintings.' },
    { art: 'pixel', color: 'green', title: 'Generative Grid Art', text: 'Crisp mosaic installations and LED matrix animations.' },
    { art: 'poster', color: 'gold', title: 'Event Posters & Print', text: 'Screen-printed festival posters, passes, and collector badges.' },
    { art: 'ui', color: 'purple', title: 'Interactive Interfaces', text: 'Tactile festival companion displays and stage telemetry boards.' },
    { art: 'palette', color: 'red', title: 'Color & Light Studies', text: 'Vibrant palette experiments exploring stage lighting harmonies.' },
  ],
  toolsTitle: 'Featured mediums',
  tools: ['Photography', 'Short Film', 'Projection Mapping', 'Acrylic Murals', 'Typography', 'Sound Design', '3D Motion', 'Live Sketch'],
}

// 7. FESTIVAL GUIDELINES (NO GAMING MEMES)
export const HOUSE_RULES = {
  kicker: 'Festival Etiquette',
  callout: {
    headline: 'SHOWTIME',
    aside: '(no dull panels, no velvet ropes, zero gatekeeping.)',
    respawn: 'Your pass unlocks every hall.',
  },
  rules: [
    {
      icon: LuSparkles,
      note: 'yellow',
      text: 'Bring curiosity first. Every workshop starts from zero and welcomes newcomers across all fields.',
    },
    {
      icon: LuHeart,
      note: 'pink',
      text: 'Celebrate fellow creators. Applaud bold experiments, ask questions, and trade feedback kindly.',
    },
    {
      icon: LuCamera,
      note: 'blue',
      text: 'Capture and share moments — tag exhibitors and speakers so their work travels further.',
    },
    {
      icon: LuGlobe,
      note: 'green',
      text: 'Keep venues clean, inclusive, and energized through the midnight finale set.',
    },
  ],
}

// 8. EVENTS & ROADMAP
export const ROADMAP = {
  kicker: '3-Day Event Schedule',
  title: 'Events & Festival Roadmap',
  intro: 'Every session, workshop, exhibition, and evening concert across November 14–16, 2026.',
  youAreHere: 'Kickoff Event!',
  slogan: ['Bold ideas.', 'Brighter nights.'],
  fromThis: 'Morning ideas…',
  toThis: '…nighttime magic.',
  touchGrass: ['See you under', 'the stage lights'],
}

// 9. CREW & ORGANIZERS
export const GUILD = {
  kicker: 'Behind the Festival',
  title: 'Meet the Organizing Crew',
  intro: 'Four dedicated volunteer teams working together to make every talk, workshop, gallery wall, and concert seamless.',
  roles: [
    {
      title: 'Stage & Program Leads',
      icon: LuMic,
      color: 'red',
      text: 'Curate keynote speakers, host fireside Q&As, and keep every stage schedule running on the dot.',
    },
    {
      title: 'Innovation Lab Leads',
      icon: LuCpu,
      color: 'blue',
      text: 'Set up hardware booths, mentor 24-hour sprint teams, and run hands-on technical workshops.',
    },
    {
      title: 'Art & Media Leads',
      icon: LuPalette,
      color: 'gold',
      text: 'Design the exhibition pavilion, direct event photography/videos, and curate visual installations.',
    },
    {
      title: 'Community & Hospitality',
      icon: LuUsers,
      color: 'purple',
      text: 'Welcome guests, coordinate passes, manage inquiries, and keep the coffee & snacks flowing.',
    },
  ],
}

// 10. FINALE
export const FINALE = {
  kicker: 'Join Us Live · Nov 14–16',
  pillars: [
    { text: 'Create.', color: 'red' },
    { text: 'Connect.', color: 'blue' },
    { text: 'Celebrate.', color: 'gold' },
  ],
  tagline: 'Three days of ideas, live demonstrations, open-air art, and music that stays with you long after the lights dim.',
  sticky: ['Bold ideas.', 'Brighter people.'],
}

// 11. FOOTER
export const FOOTER = {
  disclaimer: 'All event photographs, stage loops, and creative showcases are original productions for LuminaFest 2026.',
}
