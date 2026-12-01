/**
 * Photos and workshop imagery used across the site.
 *
 * Stored locally in /public/images/photos as responsive AVIF + WebP files.
 * `workshopTv` was supplied by the client. All other photos are free-licence images from
 * Unsplash (https://unsplash.com/license) at 480/768/1080/1440 px wide. Those illustrate the
 * type of work and equipment - they are NOT photos of the Veenus Electronics workshop, so alt
 * text describes the scene only.
 *
 * To use your own workshop photo: export it as <name>-480/-768/-1080/-1440 .webp and .avif
 * into /public/images/photos and point `file` below at <name>.
 */
export type Photo = {
  file: string;
  alt: string;
  width: number;
  height: number;
  widths: number[];
  /** Show the whole 16:9 frame in the inner-page hero instead of cropping it to the default box. */
  fullFrame?: boolean;
};

const W = [480, 768, 1080, 1440];

export const photos = {
  /** Client-supplied photo: a smart TV powered on, on a workshop bench. Used as the homepage hero. */
  workshopTv: { file: "veenus-workshop-smart-tv-v2", width: 1600, height: 900, widths: [480, 768, 1156, 1600], fullFrame: true, alt: "Smart TV powered on and showing the Google TV start-up screen on a repair workshop bench" },
  /** Technician inspecting and repairing an LED / Smart TV display panel on the workshop workbench. */
  technicianPanelRepair: { file: "tv-technician-panel-repair", width: 1024, height: 576, widths: [480, 768, 1024], alt: "Technician inspecting and repairing a flat-screen television display at the workshop workbench" },
  /** Television chassis opened on repair bench showing motherboard, power supply board, and multimeters. */
  tvBoardDiagnostics: { file: "tv-board-diagnostics-bench", width: 1024, height: 576, widths: [480, 768, 1024], alt: "Television chassis opened on repair bench showing motherboard, power supply board, and test instruments" },
  /** Technician soldering and troubleshooting circuit components on a television chassis. */
  circuitSolderingBench: { file: "tv-circuit-soldering-bench", width: 1024, height: 576, widths: [480, 768, 1024], alt: "Technician soldering and troubleshooting circuit components on a television chassis" },
  /** Hands repairing a power board with capacitors, heatsink and screwdriver. */
  boardRepair: { file: "tv-power-board-repair", width: 1440, height: 960, widths: W, alt: "Technician repairing a power supply circuit board with a precision screwdriver" },
  /** Soldering on a dark circuit board. */
  soldering: { file: "circuit-board-soldering", width: 1440, height: 961, widths: W, alt: "Close-up of a technician soldering components on a circuit board" },
  /** Hands working inside an electronic device. */
  componentWork: { file: "technician-electronic-components", width: 1440, height: 960, widths: W, alt: "Technician's hands working on electronic components inside a device" },
  /** Smart TV powered on and showing Google TV interface. */
  smartTv: { file: "veenus-workshop-smart-tv-v2", width: 1600, height: 900, widths: [480, 768, 1156, 1600], fullFrame: true, alt: "Smart TV powered on with Google TV interface on workshop bench" },
  /** Flat-screen TV in a living room with shelves. */
  livingRoomTv: { file: "led-tv-living-room", width: 1440, height: 960, widths: W, alt: "Flat-screen television in a living room" },
  /** Hand with a TV remote in front of a TV. */
  remote: { file: "smart-tv-remote", width: 1440, height: 960, widths: W, alt: "Hand holding a TV remote in front of a smart television" },
  /** Modern living room, wall-mounted TV. */
  modernTv: { file: "wall-mounted-tv-modern-room", width: 1440, height: 1920, widths: W, alt: "Wall-mounted television in a modern living room" },
  /** Screen showing static/noise - a TV fault. */
  screenNoise: { file: "tv-screen-static", width: 1440, height: 1800, widths: W, alt: "Television screen showing static noise" },
  /* ---- Fault-specific photos (TV problems) ---- */
  /** Wall-mounted flat-screen TV, switched off. */
  tvOff: { file: "tv-not-turning-on", width: 1440, height: 1920, widths: W, alt: "Wall-mounted flat-screen TV switched off above a white media unit" },
  /** Flat-screen TV with a dark screen on a cabinet. */
  tvDarkScreen: { file: "tv-dark-screen-no-picture", width: 1440, height: 2160, widths: W, alt: "Flat-screen TV with a dark screen on a white cabinet" },
  /** Living room TV showing a black screen. */
  tvBlackScreen: { file: "tv-black-screen", width: 1440, height: 1055, widths: W, alt: "Living room with a wall-mounted TV showing a black screen" },
  /** Screen showing horizontal glitch lines. */
  screenLines: { file: "tv-screen-lines-fault", width: 1440, height: 782, widths: W, alt: "Screen showing distorted horizontal lines and colour bands" },
  /** Dark circuit board macro. */
  circuitDark: { file: "tv-power-supply-components", width: 1440, height: 960, widths: W, alt: "Macro view of components on a dark circuit board" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Path of one responsive size of a local photo. */
export function photoSrc(p: Photo, w: number, format: "webp" | "avif" = "webp"): string {
  return `/images/photos/${p.file}-${w}.${format}`;
}

/* Back-compat for older imports (next/image slots; local paths only). */
export const images: { hero: Photo | null; about: Photo | null } = { hero: null, about: null };

/** Page-specific photograph for each landing page. */
const PAGE_PHOTOS: Partial<Record<string, PhotoKey>> = {
  "/tv-repair/led-tv-repair": "technicianPanelRepair",
  "/tv-repair/lcd-tv-repair": "circuitSolderingBench",
  "/tv-repair/smart-tv-repair": "smartTv",
  "/tv-repair/oled-tv-repair": "modernTv",
  "/tv-repair/android-tv-repair": "workshopTv",
  "/tv-repair/4k-tv-repair": "livingRoomTv",
  "/tv-problems/tv-not-turning-on": "tvOff",
  "/tv-problems/tv-sound-but-no-picture": "tvDarkScreen",
  "/tv-problems/tv-black-screen": "tvBlackScreen",
  "/tv-problems/tv-screen-lines": "screenLines",
  "/tv-problems/tv-backlight-repair": "circuitSolderingBench",
  "/tv-problems/tv-motherboard-repair": "tvBoardDiagnostics",
  "/tv-problems/tv-power-supply-repair": "tvBoardDiagnostics",
  "/tv-problems/tv-screen-repair": "technicianPanelRepair",
};

/** Homepage problem tiles: avoid repeating the hero's photos on the same page. */
export const HOME_PROBLEM_PHOTOS: Partial<Record<string, PhotoKey>> = {
  ...PAGE_PHOTOS,
  "/tv-problems/tv-power-supply-repair": "circuitDark",
};

export function photoForPath(path: string, fallback?: PhotoKey): PhotoKey | undefined {
  return PAGE_PHOTOS[path] ?? fallback;
}
