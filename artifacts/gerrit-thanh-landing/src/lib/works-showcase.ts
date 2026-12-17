// Images and short texts for the works showcase. The small images in public/works/showcase are
// cut from images that are already on the work pages; the blurbs are the opening lines of those pages.
export type ShowcaseView = { file: string; thumb: string; caption: string; w: number; h: number };
export type ShowcaseLens = { file: string; view: number; alt: string };
export type Showcase = { icon: string; blurb: string; views: ShowcaseView[]; lenses: ShowcaseLens[] };

const s = (name: string) => `showcase/${name}.webp`;

export const showcase: Record<string, Showcase> = {
  '/works/kern': {
    icon: s('kern-icon'),
    blurb: "Kern starts from one thought: you can only show an employer who you are once you know it yourself.",
    views: [
      { file: s('kern-view-1'), thumb: s('kern-sq-1'), caption: "Design brief, cover", w: 1500, h: 1062 },
      { file: s('kern-view-2'), thumb: s('kern-sq-2'), caption: "Design brief, the idea", w: 1500, h: 1062 },
      { file: s('kern-view-3'), thumb: s('kern-sq-3'), caption: "Design brief, the symbol", w: 1500, h: 1062 },
      { file: s('kern-view-4'), thumb: s('kern-sq-4'), caption: "Design brief, interface", w: 1500, h: 1062 },
    ],
    lenses: [
      { file: s('kern-lens-1'), view: 0, alt: "Kern illustration: a coral sun rising behind green hills" },
      { file: s('kern-lens-2'), view: 2, alt: "The Kern symbol in deep green on coral" },
      { file: s('kern-lens-3'), view: 1, alt: "Coral circle from the Kern design brief" },
    ],
  },
  '/works/vacature-agent': {
    icon: s('vacature-agent-icon'),
    blurb: "To help me find my first job, I designed a team of AI agents that searches for opportunities, assesses them and emails me every weekday.",
    views: [
      { file: s('vacature-agent-view-1'), thumb: s('vacature-agent-sq-1'), caption: "How the agents work together", w: 1500, h: 441 },
      { file: s('vacature-agent-view-2'), thumb: s('vacature-agent-sq-2'), caption: "Seven checking agents", w: 694, h: 768 },
      { file: s('vacature-agent-view-3'), thumb: s('vacature-agent-sq-3'), caption: "The final agent", w: 759, h: 421 },
      { file: s('vacature-agent-view-4'), thumb: s('vacature-agent-sq-4'), caption: "One email in my inbox", w: 661, h: 512 },
    ],
    lenses: [
      { file: s('vacature-agent-lens-1'), view: 2, alt: "The final agent in the flow diagram" },
      { file: s('vacature-agent-lens-2'), view: 1, alt: "Seven checking agents, each with a group of companies" },
      { file: s('vacature-agent-lens-3'), view: 3, alt: "The one email that arrives in the inbox" },
    ],
  },
  '/works/music-agent': {
    icon: s('music-agent-icon'),
    blurb: "My taste goes from jungle and garage to dub and classical. I wanted to bring it all together without constantly jumping between websites.",
    views: [
      { file: s('music-agent-view-1'), thumb: s('music-agent-sq-1'), caption: "How the four agents work together", w: 1500, h: 393 },
      { file: s('music-agent-view-2'), thumb: s('music-agent-sq-2'), caption: "The four agents", w: 689, h: 471 },
      { file: s('music-agent-view-3'), thumb: s('music-agent-sq-3'), caption: "The monthly emails", w: 661, h: 684 },
      { file: s('music-agent-view-4'), thumb: s('music-agent-sq-4'), caption: "The sources", w: 674, h: 353 },
    ],
    lenses: [
      { file: s('music-agent-lens-1'), view: 1, alt: "The four music agents with their start times" },
      { file: s('music-agent-lens-2'), view: 2, alt: "The monthly emails per scene" },
      { file: s('music-agent-lens-3'), view: 3, alt: "The sources the agents read" },
    ],
  },
  '/works/allergen-menu-checker': {
    icon: s('allergen-menu-checker-icon'),
    blurb: "This idea grew out of problems we ran into during shifts when I was working in a kitchen as a student.",
    views: [
      { file: s('allergen-menu-checker-view-1'), thumb: s('allergen-menu-checker-sq-1'), caption: "Service Mode", w: 1366, h: 946 },
      { file: s('allergen-menu-checker-view-2'), thumb: s('allergen-menu-checker-sq-2'), caption: "Allergen checker", w: 1366, h: 946 },
      { file: s('allergen-menu-checker-view-3'), thumb: s('allergen-menu-checker-sq-3'), caption: "Menu management", w: 1366, h: 946 },
      { file: s('allergen-menu-checker-view-4'), thumb: s('allergen-menu-checker-sq-4'), caption: "Dish form", w: 1366, h: 946 },
    ],
    lenses: [
      { file: s('allergen-menu-checker-lens-1'), view: 0, alt: "Allergen chips in Service Mode" },
      { file: s('allergen-menu-checker-lens-2'), view: 2, alt: "Dish rows with switches in menu management" },
      { file: s('allergen-menu-checker-lens-3'), view: 1, alt: "Dish results in the allergen checker" },
    ],
  },
  '/works/make-it-work': {
    icon: s('make-it-work-icon'),
    blurb: "These flyers were made during my internship at Make It Work. The visualisation with the colourful hands was my own idea.",
    views: [
      { file: s('make-it-work-view-1'), thumb: s('make-it-work-sq-1'), caption: "Flyer, front", w: 919, h: 1300 },
      { file: s('make-it-work-view-2'), thumb: s('make-it-work-sq-2'), caption: "Youth visualisation", w: 919, h: 1300 },
      { file: s('make-it-work-view-3'), thumb: s('make-it-work-sq-3'), caption: "Op zoek naar een toffe job? flyer", w: 944, h: 1300 },
      { file: s('make-it-work-view-4'), thumb: s('make-it-work-sq-4'), caption: "Flyer, back", w: 919, h: 1300 },
    ],
    lenses: [
      { file: s('make-it-work-lens-1'), view: 0, alt: "Two reaching hands on the Make It Work flyer" },
      { file: s('make-it-work-lens-2'), view: 1, alt: "Colourful hands with outcome figures" },
      { file: s('make-it-work-lens-3'), view: 2, alt: "Backpack photograph from the flyer" },
    ],
  },
  '/works/drone-strategie': {
    icon: s('drone-strategie-icon'),
    blurb: "My bachelor's thesis, made together with Smart Dún Laoghaire.",
    views: [
      { file: s('drone-strategie-view-1'), thumb: s('drone-strategie-sq-1'), caption: "Thesis cover", w: 919, h: 1300 },
    ],
    lenses: [
      { file: s('drone-strategie-lens-1'), view: 0, alt: "Title on the thesis cover" },
      { file: s('drone-strategie-lens-2'), view: 0, alt: "Institutional logos on the thesis cover" },
      { file: s('drone-strategie-lens-3'), view: 0, alt: "Detail of the title on the thesis cover" },
    ],
  },
  '/works/flex-delivery': {
    icon: s('flex-delivery-icon'),
    blurb: "I wrote this trend report in 2021–2022 for a Trendwatching course in Idea & Innovation Management.",
    views: [
      { file: s('flex-delivery-view-1'), thumb: s('flex-delivery-sq-1'), caption: "Trend report cover", w: 919, h: 1300 },
    ],
    lenses: [
      { file: s('flex-delivery-lens-1'), view: 0, alt: "Illustration on the trend report cover" },
      { file: s('flex-delivery-lens-2'), view: 0, alt: "Flex Delivery title on the cover" },
      { file: s('flex-delivery-lens-3'), view: 0, alt: "Leaf detail on the cover" },
    ],
  },
  '/works/mokkatoff': {
    icon: s('mokkatoff-icon'),
    blurb: "I made this first version for a friend whose parents own Mokkatoff.",
    views: [
      { file: s('mokkatoff-view-1'), thumb: s('mokkatoff-sq-1'), caption: "Website, hero", w: 1440, h: 760 },
      { file: s('mokkatoff-view-2'), thumb: s('mokkatoff-sq-2'), caption: "Website, overview", w: 1440, h: 448 },
      { file: s('mokkatoff-view-3'), thumb: s('mokkatoff-sq-3'), caption: "Flavour menu", w: 985, h: 1300 },
      { file: s('mokkatoff-view-4'), thumb: s('mokkatoff-sq-4'), caption: "Opening hours", w: 516, h: 432 },
    ],
    lenses: [
      { file: s('mokkatoff-lens-1'), view: 0, alt: "Mokkatoff wordmark in the website hero" },
      { file: s('mokkatoff-lens-2'), view: 1, alt: "White Mokkatoff wordmark on blue" },
      { file: s('mokkatoff-lens-3'), view: 2, alt: "Flavour buttons in the menu" },
    ],
  },
  '/works/growing-portfolio': {
    icon: s('growing-portfolio-icon'),
    blurb: "I designed this portfolio concept to let visitors discover my work gradually.",
    views: [
      { file: s('growing-portfolio-view-1'), thumb: s('growing-portfolio-sq-1'), caption: "Project markers", w: 900, h: 800 },
      { file: s('growing-portfolio-view-2'), thumb: s('growing-portfolio-sq-2'), caption: "Growing branches", w: 630, h: 560 },
      { file: s('growing-portfolio-view-3'), thumb: s('growing-portfolio-sq-3'), caption: "Full page with markers", w: 1440, h: 1000 },
    ],
    lenses: [
      { file: s('growing-portfolio-lens-1'), view: 0, alt: "Branches with project markers" },
      { file: s('growing-portfolio-lens-2'), view: 1, alt: "Branches growing from the trunk" },
      { file: s('growing-portfolio-lens-3'), view: 0, alt: "Detail of the project markers" },
    ],
  },
  '/works/desktop-portfolio': {
    icon: s('desktop-portfolio-icon'),
    blurb: "I made this portfolio concept, but it never became a live website.",
    views: [
      { file: s('desktop-portfolio-view-1'), thumb: s('desktop-portfolio-sq-1'), caption: "Main view", w: 1440, h: 1100 },
      { file: s('desktop-portfolio-view-2'), thumb: s('desktop-portfolio-sq-2'), caption: "Minimal view", w: 1440, h: 1100 },
    ],
    lenses: [
      { file: s('desktop-portfolio-lens-1'), view: 0, alt: "Desktop icons among the clouds" },
      { file: s('desktop-portfolio-lens-2'), view: 0, alt: "3D lettering in the corner of the desktop" },
      { file: s('desktop-portfolio-lens-3'), view: 1, alt: "Golden chain in the corner of the desktop" },
    ],
  },
  '/works/first-portfolio': {
    icon: s('first-portfolio-icon'),
    blurb: "This was my first portfolio, and a project I was proud of for a long time.",
    views: [
      { file: s('first-portfolio-view-1'), thumb: s('first-portfolio-sq-1'), caption: "Desktop", w: 1500, h: 938 },
      { file: s('first-portfolio-view-2'), thumb: s('first-portfolio-sq-2'), caption: "Workspace", w: 1500, h: 1003 },
      { file: s('first-portfolio-view-3'), thumb: s('first-portfolio-sq-3'), caption: "Image viewer", w: 1052, h: 1244 },
      { file: s('first-portfolio-view-4'), thumb: s('first-portfolio-sq-4'), caption: "Collections", w: 1252, h: 1052 },
    ],
    lenses: [
      { file: s('first-portfolio-lens-1'), view: 2, alt: "Colourful artwork opened in the image viewer" },
      { file: s('first-portfolio-lens-2'), view: 3, alt: "Covers in the art gallery window" },
      { file: s('first-portfolio-lens-3'), view: 1, alt: "Name mark in the workspace window" },
    ],
  },
};
