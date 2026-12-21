import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { imageSources, projects } from "../src/data/projects.ts";

const directory = process.argv[2];
if (!directory) throw new Error("Provide the original PNG directory.");
await mkdir("public/images/projects", { recursive: true });

for (const { id, featured, image, mobileImage } of projects) {
  for (const preview of [image, mobileImage]) {
    if (!preview) continue;
    const mobile = preview === mobileImage;
    const file = join(directory, `${id}-${mobile ? "mobile" : "desktop"}.png`);
    const source = sharp(file);
    const { width, height, format } = await source.metadata();
    if (
      format !== "png" ||
      width !== (mobile ? 390 : 1440) ||
      height !== (mobile ? 844 : 900)
    ) {
      throw new Error(`Unexpected capture format or dimensions in ${file}`);
    }

    // Remove the right scrollbar and Bee and Hornet's bottom scrollbar.
    const cropWidth = !featured || id === "page-index" ? width - 15 : width;
    const cropHeight = id === "bee-and-hornet" ? height - 15 : height;
    const quality = id === "page-index" ? 92 : featured ? 90 : 88;
    for (const variant of imageSources(preview)) {
      if (variant.width > cropWidth) throw new Error(`Cannot upscale ${file}`);
      await source
        .clone()
        .extract({ left: 0, top: 0, width: cropWidth, height: cropHeight })
        .resize(variant.width)
        .webp({ quality, smartSubsample: true })
        .toFile(join("public", variant.src));
    }
  }
}
