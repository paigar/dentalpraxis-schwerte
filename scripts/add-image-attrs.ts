// Adds width/height to all <img> tags referencing /assets/photos/*.jpg
// Adds loading="lazy" unless already has loading="eager"
// Run: deno run -A scripts/add-image-attrs.ts

const DIMENSIONS: Record<string, { w: number; h: number }> = {
  "hero-01-praxis-exterior.jpg": { w: 928, h: 1232 },
  "hero-02-treatment-room.jpg": { w: 928, h: 1232 },
  "hero-03-implant-planning.jpg": { w: 928, h: 1232 },
  "hero-04-calm-space.jpg": { w: 928, h: 1232 },
  "team-01-turgay-turhan.jpg": { w: 928, h: 1232 },
  "team-02-dentist-female.jpg": { w: 928, h: 1232 },
  "team-03-hygienist.jpg": { w: 928, h: 1232 },
  "team-04-assistant-01.jpg": { w: 928, h: 1232 },
  "team-05-assistant-02.jpg": { w: 928, h: 1232 },
  "team-06-reception.jpg": { w: 928, h: 1232 },
  "feature-anxious-atmosphere.jpg": { w: 960, h: 1200 },
  "feature-implants.jpg": { w: 960, h: 1200 },
  "practice-reception.jpg": { w: 960, h: 1200 },
  "practice-treatment-detail.jpg": { w: 960, h: 1200 },
  "service-aesthetics.jpg": { w: 960, h: 1200 },
  "service-aligner.jpg": { w: 960, h: 1200 },
  "service-bleaching.jpg": { w: 960, h: 1200 },
  "service-prophylaxe.jpg": { w: 960, h: 1200 },
  "service-veneers.jpg": { w: 960, h: 1200 },
  "service-vollnarkose.jpg": { w: 960, h: 1200 },
  "service-zahnersatz.jpg": { w: 960, h: 1200 },
};

async function findVtoFiles(dir: string): Promise<string[]> {
  const files: string[] = [];
  for await (const entry of Deno.readDir(dir)) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory) {
      files.push(...await findVtoFiles(path));
    } else if (entry.name.endsWith(".vto")) {
      files.push(path);
    }
  }
  return files;
}

const files = await findVtoFiles("./src");
let totalReplaced = 0;

for (const file of files) {
  let content = await Deno.readTextFile(file);
  const original = content;

  content = content.replace(
    /<img\s+src="\/assets\/photos\/([^"]+)"([^>]*)>/g,
    (match, filename, rest) => {
      const dims = DIMENSIONS[filename];
      if (!dims) {
        console.warn(`  ⚠ unknown image: ${filename}`);
        return match;
      }

      // Check what's already there
      const hasWidth = /\bwidth=/.test(rest);
      const hasHeight = /\bheight=/.test(rest);
      const hasLoading = /\bloading=/.test(rest);

      let newAttrs = rest;

      // Add width/height if missing
      if (!hasWidth) newAttrs += ` width="${dims.w}"`;
      if (!hasHeight) newAttrs += ` height="${dims.h}"`;

      // Add loading="lazy" if loading not set at all
      if (!hasLoading) newAttrs += ` loading="lazy" decoding="async"`;
      else if (!/\bdecoding=/.test(rest)) newAttrs += ` decoding="async"`;

      return `<img src="/assets/photos/${filename}"${newAttrs}>`;
    },
  );

  if (content !== original) {
    await Deno.writeTextFile(file, content);
    const count = (original.match(/<img\s+src="\/assets\/photos\//g) || []).length;
    console.log(`✓ ${file.replace("./src/", "")} — ${count} img tags`);
    totalReplaced += count;
  }
}

console.log(`\nDone. ${totalReplaced} <img> tags updated.`);
