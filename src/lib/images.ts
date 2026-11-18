// Intrinsic sizes of the 1600 px WebP files in /public/images (the 800 px file has the same ratio).
// Always render photos through <Media>: it sets width/height, srcset and lazy loading.
export const IMAGES = {
  "zellige-fountain": [1600, 1066],
  courtyard: [1600, 1045],
  classroom: [1600, 996],
  "library-school": [1600, 1013],
  football: [1600, 1120],
  "girl-laptop": [1600, 1067],
  students: [1600, 900],
  spartel: [1600, 1067],
  "robotics-kids": [1600, 1600],
  "robotics-lego": [1600, 1067],
  "robotics-build": [1600, 1067],
  "lab-girl": [1600, 1200],
  "inclusion-library": [1600, 1305],
  "inclusion-coloring": [1600, 1067],
  "inclusion-group": [1600, 1067],
  blocks: [1600, 2400],
  "mural-classroom": [1600, 901],
  paris: [1600, 1064],
  london: [1600, 1067],
  berlin: [1600, 1067],
  chess: [1600, 1067],
  ceramics: [1600, 1067],
  piano: [1600, 1067],
  trip: [1600, 1061],
  "teacher-portrait": [1600, 1067],
  "reading-stairs": [1600, 2000],
  "parent-child": [1600, 1067],
  "hero-learning": [1600, 1600],
} as const;

export type ImageName = keyof typeof IMAGES;
