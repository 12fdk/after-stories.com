import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { heroVideos, playsAlphaWebm } from "./heroVideo";

const ua = {
  chromeMac:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  edge: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0",
  firefox: "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0",
  chromeAndroid:
    "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
  safariMac:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15",
  safariIphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1",
  chromeIphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1",
  firefoxIpad:
    "Mozilla/5.0 (iPad; CPU OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/133.0 Mobile/15E148 Safari/605.1.15",
};

describe("hero video", () => {
  it.each(["chromeMac", "edge", "firefox", "chromeAndroid"] as const)("plays in %s", (b) => {
    expect(playsAlphaWebm(ua[b])).toBe(true);
  });

  it.each(["safariMac", "safariIphone", "chromeIphone", "firefoxIpad"] as const)("keeps the still in %s", (b) => {
    expect(playsAlphaWebm(ua[b])).toBe(false);
  });

  it.each(Object.entries(heroVideos))("[%s] has its video and still", (_, v) => {
    expect(existsSync(`public${v!.video}`)).toBe(true);
    expect(existsSync(`public${v!.still}`)).toBe(true);
  });
});
