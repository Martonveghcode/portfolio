const RESPONSIVE_WIDTHS = {
  "dartvision": 1225,
  "ti-nspire-remap-terminal": 950,
  "macro-recorder-plus": 1440,
  "marvella-design": 1440,
  "homework-calendar-dashboard": 1440,
  "handwriting-before": 1326,
  "handwriting-after": 901,
  "chess-anki-maker": 1127,
  "habitro": 1379,
};

export const KEYBOARD_DEMO_POSTER = "/projects/responsive/ti-nspire-keyboard-demo.webp";
export const KEYBOARD_DEMO_VIDEO = "/projects/responsive/ti-nspire-keyboard-demo.mp4";
export const KEYBOARD_DEMO_PATH = "/projects/ti-nspire-keyboard-remap/demo/";

export const GALLERY_IMAGE_SIZES = "(max-width: 760px) calc(100vw - 32px), (max-width: 1140px) calc(100vw - 48px), 1080px";
export const PROJECT_CARD_IMAGE_SIZES = "(max-width: 760px) calc(100vw - 32px), (max-width: 1248px) 50vw, 600px";

export function getProjectImage(src) {
  const name = src?.match(/^\/projects\/([^/]+)\.png$/)?.[1];
  const maxWidth = RESPONSIVE_WIDTHS[name];
  if (!maxWidth) return { src };

  const widths = [480, 960].filter((width) => width < maxWidth).concat(maxWidth);
  const path = (width) => `/projects/responsive/${name}-${width}.webp`;
  return {
    src: path(maxWidth),
    srcSet: widths.map((width) => `${path(width)} ${width}w`).join(", "),
  };
}
