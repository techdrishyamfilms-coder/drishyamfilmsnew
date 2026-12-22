import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

// Keep original paths and import.meta.glob keys so gallery order and captions stay intact.
export default function optimizeImages() {
  const cache = resolve("node_modules/.cache/film-images");
  return {
    name: "optimize-film-images",
    apply: "build",
    enforce: "pre",
    async buildStart() {
      await mkdir(cache, { recursive: true });
    },
    async load(id) {
      if (!/\/src\/assets\/.*\.(?:jpe?g|jfif|png)(?:\?url)?$/i.test(id)) return;
      const file = id.split("?")[0];
      const { size, mtimeMs } = await stat(file);
      if (size < 120_000) return;

      const logo = file.endsWith("/logo/pink.png");
      const maxSide = logo ? 384 : 2160;
      const quality = 88;
      const key = createHash("sha256").update(JSON.stringify([file, size, mtimeMs, maxSide, quality])).digest("hex");
      const cached = join(cache, key + ".webp");
      let source;
      try {
        source = await readFile(cached);
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
        source = await sharp(file)
          .autoOrient()
          .resize(maxSide, maxSide, { fit: "inside", withoutEnlargement: true })
          .webp({ quality })
          .toBuffer();
        await writeFile(cached, source);
      }
      if (source.length >= size) return;
      const name = basename(file).replace(/\.[^.]+$/, ".webp");
      const ref = this.emitFile({ type: "asset", name, source });
      return `export default import.meta.ROLLUP_FILE_URL_${ref};`;
    },
  };
}
