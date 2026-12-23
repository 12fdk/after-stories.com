import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { heroVideos } from "./heroVideo";

describe("hero video", () => {
  it.each(Object.entries(heroVideos))("[%s] has its video and still", (_, v) => {
    expect(existsSync(`public${v!.video}`)).toBe(true);
    expect(existsSync(`public${v!.still}`)).toBe(true);
  });
});
