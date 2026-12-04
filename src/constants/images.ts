/**
 * Real photography (Unsplash) used across the site. Centralized so images can be
 * swapped in one place. Remote URLs are sized/cropped to avoid layout shift.
 */
function img(id: string, w = 800, h = 600): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

export const IMAGES = {
  hero: img('photo-1601584115197-04ecc0da31d7', 900, 760),
  shipment: img('photo-1586528116311-ad8dd3c8310d', 900, 600),
  team: img('photo-1522071820081-009f0129c71c', 1000, 620),
  careers: img('photo-1600880292203-757bb62b4baf', 1000, 560),
  contact: img('photo-1587293852726-70cdb56c2866', 800, 600),
  delivery: img('photo-1580674285054-bed31e145f59', 900, 1100),
  avatars: [
    img('photo-1500648767791-00dcc994a43e', 120, 120),
    img('photo-1494790108377-be9c29b29330', 120, 120),
    img('photo-1507003211169-0a1dd7228f2d', 120, 120),
    img('photo-1534528741775-53994a69daeb', 120, 120),
    img('photo-1506794778202-cad84cf45f1d', 120, 120),
    img('photo-1544005313-94ddf0286df2', 120, 120),
  ],
} as const;