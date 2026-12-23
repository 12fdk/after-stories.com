import type { Locale } from "./i18n";

// The home hero's 3D iPhone: a looping video of the app's screens (plan, vote, live, the morning
// after), rendered by Blender with the render-phone skill and cropped to the phone
// (tools/hero-video.sh). The still is its first frame, so the swap from still to video is
// seamless. Only English has one yet; the other locales keep their flat morning-after screen.
export interface HeroVideo {
  video: string;
  still: string;
  width: number;
  height: number;
}

export const heroVideos: Partial<Record<Locale, HeroVideo>> = {
  en: { video: "/app/en/hero-3d.webm", still: "/app/en/hero-3d.webp", width: 780, height: 1498 },
};

// The video is VP9 WebM with an alpha channel, which only Chromium and Firefox draw. WebKit
// (Safari, and every browser on an iPhone or iPad) plays the WebM but paints the transparent
// parts black, a box over the sun, so it keeps the still. iPadOS Safari reports a Mac.
export function playsAlphaWebm(userAgent: string): boolean {
  if (/iPhone|iPad|iPod/.test(userAgent)) return false;
  return /\b(Chrome|Chromium|Firefox|Edg)\//.test(userAgent);
}
