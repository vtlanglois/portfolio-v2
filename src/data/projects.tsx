import { ProjectItem } from "@/types/projectTypes";
import { TAGS } from "@/data/skills";

export const portfolioProject: ProjectItem = {
  id: "portfolio-website",
  name: "Portfolio Website",
  slug: "portfolio",
  summary:
    "The site you're on right now! Inspired by the Windows XP wallpaper I grew up with, it has a theming system that follows your device's settings. It's also where I practice working with AI agents outside of my job.",
  tags: [TAGS.nextjs, TAGS.tailwind, TAGS.accessibility],
  externalUrl: "https://github.com/vtlanglois/portfolio-v2",
  linkAltText: "Link to Portfolio Website on GitHub",
  date: "Apr 2026 - Present",
  image: {
    src: "/images/portfolio.webp",
    alt: "Home page of this site, with Vincent's name on a card above rolling green hills and a blue sky",
  },
};

export const atlasM1Project: ProjectItem = {
  id: "atlas-m-1",
  name: "Atlas M-1",
  summary:
    "A short game about a doomed submarine operator at the bottom of the ocean. I made the whole thing in Construct 3, with a focus on art and sound.",
  tags: [TAGS.soundDesign, TAGS.gameDevelopment, TAGS.gameTesting],
  externalUrl: "https://startcmd.itch.io/atlas-m-1",
  linkAltText: "Link to Atlas M-1 on itch.io",
  date: "Mar 2022 - May 2022",
  image: {
    src: "/images/atlas.webp",
    alt: "Atlas M-1 gameplay, with a green sonar screen showing a red target next to torpedo controls",
  },
};

export const youtubeKidControllerProject: ProjectItem = {
  id: "youtube-kid-controller",
  name: "YouTube Kid Controller",
  summary:
    "A YouTube controller for kids that my team built with Arduino for a class. We used LEGO because it worked well for prototyping. Works with Windows & Chrome.",
  tags: [TAGS.c, TAGS.arduino, TAGS.educationTech],
  externalUrl: "https://github.com/vtlanglois/ArduinoKidController-I341",
  linkAltText: "Link to YouTube Kid Controller on GitHub",
  date: "Jan 2023 - Feb 2023",
  image: {
    src: "/images/controller.webp",
    alt: "Controller made of LEGO, with five large round buttons wired to an Arduino on a blue baseplate, next to a small LEGO dog",
  },
};

export const medflowProject: ProjectItem = {
  id: "medflow",
  name: "Medflow",
  summary:
    "A pill and water dispenser prototype for older adults, built with my team for an Arduino class. It senses your hand or cup, then dispenses what you need. Not for actual medical use!",
  tags: [TAGS.c, TAGS.arduino, TAGS.prototyping],
  externalUrl: "https://github.com/vtlanglois/MedicineDispenser",
  linkAltText: "Link to Medflow on GitHub",
  date: "Feb 2023 - Mar 2023",
};

export const flockOfCatsProject: ProjectItem = {
  id: "flock-of-cats",
  name: "Flock of Cats",
  slug: "flock-of-cats",
  summary:
    "An arcade game about wrangling rowdy, color-coded cats, made in Unity with two classmates. I built the accessibility settings and worked with our artist to make it colorblind friendly.",
  tags: [TAGS.unity, TAGS.csharp, TAGS.accessibility, TAGS.gameDevelopment],
  externalUrl: "https://github.com/vtlanglois/flock-of-cats",
  linkAltText: "Link to Flock of Cats on GitHub",
  date: "Feb 2022 - Apr 2022",
  image: {
    src: "/images/cats.webp",
    alt: "Flock of Cats gameplay, with white, black, yellow, teal, and purple pixel art cats wandering in front of a starry sky",
  },
};

export const towerDefenseProject: ProjectItem = {
  id: "3d-tower-defense",
  name: "3D Tower Defense",
  summary:
    "A tower defense demo I made for a game production class. I focused on placing, moving, and firing turrets, plus the player's weapon and enemy spawning.",
  tags: [TAGS.unity, TAGS.gameDevelopment],
  externalUrl: "https://startcmd.itch.io/3d-turret-project",
  linkAltText: "Link to 3D Tower Defense on itch.io",
  date: "Apr 2022",
  image: {
    src: "/images/tower.webp",
    alt: "3D Tower Defense gameplay, with green and red turrets firing across a dark field from the player's point of view",
  },
};

export const fpsMazeProject: ProjectItem = {
  id: "fps-maze",
  name: "FPS Maze",
  summary:
    "A spooky first-person maze game made in Godot for a class. The maze is different every time, and I added the enemies, flashlight, lighting, and sound.",
  tags: [TAGS.godot, TAGS.gameDevelopment],
  externalUrl: "https://github.com/vtlanglois/04-FPS-Maze",
  linkAltText: "Link to FPS Maze on GitHub",
  date: "Nov 2021",
};

export const counterattackProject: ProjectItem = {
  id: "counterattack",
  name: "Counterattack",
  summary:
    "A top-down shooter where ammo is scarce and fighting back is how you survive. Destroy enemies to earn shots, or knock their bullets right back at them.",
  tags: [TAGS.unity, TAGS.csharp, TAGS.gameDevelopment],
  externalUrl: "https://github.com/vtlanglois/counterattack",
  linkAltText: "Link to Counterattack on GitHub",
  date: "Nov 2021 - Dec 2021",
};

export const juicyMatch3Project: ProjectItem = {
  id: "juicy-match-3",
  name: "Juicy Match-3",
  summary:
    "A match-3 game I used to practice making games feel good. I started from a basic version, then added particles, animations, and foley sounds I made with LEGO.",
  tags: [TAGS.godot, TAGS.soundDesign, TAGS.gameDevelopment],
  externalUrl: "https://github.com/vtlanglois/03-Juicy-Match-3",
  linkAltText: "Link to Juicy Match-3 on GitHub",
  date: "Oct 2021 - Nov 2021",
};

export const forestSoundsProject: ProjectItem = {
  id: "forest-sounds",
  name: "Forest Sounds",
  summary:
    "A small forest to walk around and listen to, playable in your browser. I made the music and ambience, based on the forest I grew up next to. Listen for the mourning dove!",
  tags: [TAGS.soundDesign],
  externalUrl: "https://startcmd.itch.io/forest-sounds",
  linkAltText: "Link to Forest Sounds on itch.io",
  date: "Feb 2022 - Mar 2022",
};

export const oledMatrixDisplayDemoProject: ProjectItem = {
  id: "oled-matrix-display-demo",
  name: "OLED Matrix Display Demo",
  summary:
    "A showcase of the capabilities of an OLED Screen for Arduino devices. Includes complex animation demos. Used to try out how to display visuals from a device to users.",
  tags: [TAGS.c, TAGS.arduino, TAGS.educationTech],
  externalUrl: "https://github.com/vtlanglois/OLED-Demo",
  linkAltText: "Link to OLED Matrix Display Demo on GitHub",
  date: "Apr 2023",
};

export const rgbLEDDemoProject: ProjectItem = {
  id: "rgb-led-demo",
  name: "RGB LED Demo",
  summary:
    "An interactive educational experience built to demonstrate an Arduino's analog and PWM pins. I made it in between finishing college and starting work.",
  tags: [TAGS.c, TAGS.arduino, TAGS.educationTech],
  externalUrl: "https://github.com/vtlanglois/RGB_LED_Dials",
  linkAltText: "Link to RGB LED Demo on GitHub",
  date: "Jun 2023",
};

export const pybotProject: ProjectItem = {
  id: "pybot",
  name: "PyBot",
  summary:
    "A Discord chatbot using OpenAI's GPT models. It started as a hobby project, then became my LLM demo for families at Indiana Pacers STEM Fest 2023.",
  tags: [TAGS.python, TAGS.genai, TAGS.apiIntegration],
  externalUrl: "https://github.com/vtlanglois/PyBot",
  linkAltText: "Link to PyBot on GitHub",
  date: "Feb 2023 - Apr 2023",
};

export const cordiallProject: ProjectItem = {
  id: "cordiall-gg",
  slug: "cordiall",
  name: "Cordiall.gg",
  summary:
    "A prototype for a site that helps disabled gamers find games with the settings they need. I led our team of four on the Figma design and ran interviews and usability tests.",
  tags: [TAGS.figma, TAGS.ux, TAGS.accessibility, TAGS.prototyping],
  externalUrl:
    "https://www.figma.com/proto/uVlfoTeBxFI4tFz5kgeZWA/ID%26C-Prototype?node-id=18%3A17&scaling=scale-down&page-id=0%3A1&starting-point-node-id=18%3A17",
  linkAltText: "Link to Cordiall.gg prototype on Figma",
  date: "Feb 2022 - May 2022",
  image: {
    src: "/images/cordiall.webp",
    alt: "Cordiall.gg prototype, with game covers that can be filtered by accessibility tags such as voice subtitles and colorblind filters",
  },
};

export const runGZDoomProject: ProjectItem = {
  id: "run-gzdoom",
  name: "Run GZDoom S(hell)",
  summary:
    "A very simple GZDoom file manager for the terminal. Built as an experiment in writing Bash scripts.",
  tags: [TAGS.bash, TAGS.terminal],
  externalUrl: "https://github.com/vtlanglois/run-gzdoom.sh",
  linkAltText: "Link to Run GZDoom Sh(ell) on GitHub",
  date: "Apr 2026, Nov 2026",
};

export const obsidianMarkdownSpedUpProject: ProjectItem = {
  id: "obsidian-sped-up",
  name: "Obsidian Markdown Sped Up",
  summary:
    "A set of custom Markdown snippets for Obsidian to speed up your notetaking. I use Obsidian a lot, so I wanted to try making a plugin for it.",
  tags: [TAGS.typescript, TAGS.markdown, TAGS.obsidian],
  externalUrl: "https://github.com/vtlanglois/obsidian-MarkdownSpedUp",
  linkAltText: "Link to Obsidian Markdown Sped Up on GitHub",
  date: "Nov 2025 - Jan 2026",
};

export const cssSubgridDemo: ProjectItem = {
  id: "css-subgrid-demo",
  name: "CSS Subgrid Demo",
  summary:
    "A demo of CSS Subgrid using horizontal cards. I made it to show my organization what subgrid can do.",
  tags: [TAGS.html, TAGS.css],
  externalUrl: "https://codepen.io/vtlanglois/pen/LEVgdqX",
  linkAltText: "Link to CSS Subgrid Demo on CodePen",
  date: "Jun 2025",
};

export const hyperLinkHoverHighlightersDemo: ProjectItem = {
  id: "hyperlink-highlighter",
  name: "Hyperlink Hover Highlighters",
  summary:
    "A set of hover transitions meant to mimic a highlighter. Includes monochrome and rainbow versions. I wanted to see how well I could replicate a real-world effect using CSS.",
  tags: [TAGS.html, TAGS.css],
  externalUrl: "https://codepen.io/vtlanglois/pen/WbvYpNx",
  linkAltText: "Link to Hyperlink Hover Highlighters on CodePen",
  date: "Jun 2025",
};

export const stickyLegendsDemo: ProjectItem = {
  id: "sticky-legends",
  name: "Sticky Fieldset Legend",
  summary:
    "A demo of sticky fieldset legends. I made it to try out a possible UI for a component on a project.",
  tags: [TAGS.html, TAGS.css],
  externalUrl: "https://codepen.io/vtlanglois/details/YPWJymr",
  linkAltText: "Link to Sticky Fieldset Legends Demo on CodePen",
  date: "Feb 2026",
};

export const jitterEffectDemo: ProjectItem = {
  id: "jitter-effect",
  name: "Jitter Effect Demo",
  summary:
    "A demo of a jitter effect on letters, words, sentences, and containers. Inspired by enclose.horse. I just thought it was neat.",
  tags: [TAGS.html, TAGS.css, TAGS.javascript],
  externalUrl: "https://codepen.io/vtlanglois/pen/vEKVjNW",
  linkAltText: "Link to Jitter Effect Demo on CodePen",
  date: "Feb 2026",
};

export const colorInterpolationMethodsDemo: ProjectItem = {
  id: "color-interpolation",
  name: "Color Interpolation Methods",
  summary:
    "Demo of how different color interpolation methods change the final computed gradient. I wanted to learn more about this.",
  tags: [TAGS.html, TAGS.css],
  externalUrl: "https://codepen.io/vtlanglois/pen/bNemxrZ",
  linkAltText: "Link to Color Interpolation Methods Demo on CodePen",
  date: "Feb 2026",
};

export const contrastColorDemo: ProjectItem = {
  id: "contrast-color",
  name: (
    <>
      <code>contrast-color()</code> Demo
    </>
  ),
  summary: (
    <>
      A demo of the newly available <code>contrast-color()</code> CSS function,
      added to Baseline in April 2026. I wanted to see how well it picks
      readable text colors.
    </>
  ),
  tags: [TAGS.html, TAGS.css, TAGS.javascript],
  externalUrl:
    "https://codepen.io/editor/vtlanglois/pen/019e7f48-b284-70e0-91cc-7fdd0f27faac",
  linkAltText: "Link to contrast-color() CSS Demo on CodePen",
  date: "May 2026",
};

export const ninetyEightCss: ProjectItem = {
  id: "98css",
  name: "98.css Contributions",
  slug: "98css",
  summary:
    "An open-source design system that recreates the look of Windows 98. I started by fixing bugs, then added new features like default buttons. Five of my PRs have been merged!",
  tags: [TAGS.html, TAGS.css, TAGS.designSystems, TAGS.documentation],
  externalUrl:
    "https://github.com/jdan/98.css/pulls?q=is%3Apr+author%3Avtlanglois",
  linkAltText: "Link to Vince's 98.css PRs on GitHub",
  date: "Jan 2024, Apr 2024",
  image: {
    src: "/images/98css.webp",
    alt: "Windows 98 style title bars and an OK button made with 98.css",
  },
};

export const windows98UIDemosProject: ProjectItem = {
  id: "windows-98-ui-demos",
  name: "Windows 98 UI Demos",
  summary:
    "A set of small UI demos built with 98.css. I made it to practice Next.js and Tailwind for my job.",
  tags: [TAGS.nextjs, TAGS.react, TAGS.tailwind],
  externalUrl: "https://github.com/vtlanglois/Windows-98-UI-Demos",
  linkAltText: "Link to Windows 98 UI Demos on GitHub",
  date: "Jan 2024 - Feb 2024",
};

export const experimentProjects: Array<ProjectItem> = [
  windows98UIDemosProject,
  cssSubgridDemo,
  hyperLinkHoverHighlightersDemo,
  contrastColorDemo,
  stickyLegendsDemo,
  jitterEffectDemo,
  colorInterpolationMethodsDemo,
];

export const miscellaneousProjects: Array<ProjectItem> = [atlasM1Project];

const projects: Array<ProjectItem> = [
  // portfolioProject,
  pybotProject,
  youtubeKidControllerProject,
  oledMatrixDisplayDemoProject,
  rgbLEDDemoProject,
  obsidianMarkdownSpedUpProject,
  runGZDoomProject,
];

export default projects;
