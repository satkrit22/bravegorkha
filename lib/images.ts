import fs from "node:fs";
import path from "node:path";

/**
 * Photo lookup. Drop real photographs into /public/images/... using the slugs
 * from lib/jobs.ts (jpg, jpeg, png or webp) and they appear automatically.
 *   public/images/hero.jpg
 *   public/images/jobs/<slug>.jpg
 *   public/images/gallery/<slug>.jpg
 * When no file exists the UI shows an illustrated panel instead, so there are
 * never broken or unrelated images.
 */
const EXT = ["jpg", "jpeg", "png", "webp", "avif"];

export function findImage(relative: string): string | null {
  for (const ext of EXT) {
    const file = path.join(process.cwd(), "public", "images", `${relative}.${ext}`);
    if (fs.existsSync(file)) return `/images/${relative}.${ext}`;
  }
  return null;
}
