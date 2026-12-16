/**
 * Central photography config.
 *
 * IMPORTANT: These are stock images from Pexels used as placeholders.
 * Replace with the company's own photography before going live.
 * Pexels images are free for commercial use but should not be presented
 * as the company's own work or projects.
 *
 * Images are rendered as CSS background layers UNDER a navy gradient overlay,
 * so if a URL is blocked, slow, or unavailable the section still looks
 * intentional (deep navy + blueprint grid) rather than showing a broken image.
 */

const px = (id: number, w = 1280) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const photos = {
  heroHome: '/images/hero-home.webp',
  quality: '/images/quality.webp',
  environment: px(957024),
  about: px(159306),
  companyProfile: px(1078879),
  team: px(1181622),
  services: px(2102587),
  machineryHire: px(2881232),
  equipment: px(1058959),
  labourHire: px(1216544),
  construction: px(1216544),
  aggregate: px(2219024),
  concrete: px(585419),
  recruitment: px(1216589),
  contact: px(442150),
  blog: px(159358),
} as const;

export type PhotoKey = keyof typeof photos;
