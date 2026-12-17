/**
 * Central photography config.
 *
 * To use your own photos: place them in public/images/ and reference them
 * as '/images/your-file.webp'. Local images are always allowed.
 * Remote URLs (Pexels, Unsplash, your own CDN) also work — add the hostname
 * to next.config.mjs remotePatterns if using Next.js <Image>.
 */

const px = (id: number, w = 1280) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const photos = {
  heroHome: '/images/hero-home.webp',
  quality: '/images/quality.webp',
  environment: '/images/environment.webp',
  about: px(159306),
  companyProfile: '/images/company-profile.webp',
  team: '/images/team.webp',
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
