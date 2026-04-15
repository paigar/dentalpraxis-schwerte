// Read all image dimensions in src/assets/photos
// Run: deno run -A scripts/read-image-dimensions.ts

async function readJpegDimensions(path: string): Promise<{ width: number; height: number } | null> {
  const file = await Deno.open(path, { read: true });
  const buf = new Uint8Array(65536);
  await file.read(buf);
  file.close();

  // JPEG markers: scan for SOF0/SOF2 (0xFFC0 / 0xFFC2)
  for (let i = 2; i < buf.length - 8; i++) {
    if (buf[i] === 0xFF && (buf[i + 1] === 0xC0 || buf[i + 1] === 0xC2 || buf[i + 1] === 0xC1)) {
      const height = (buf[i + 5] << 8) | buf[i + 6];
      const width = (buf[i + 7] << 8) | buf[i + 8];
      return { width, height };
    }
  }
  return null;
}

const dir = "./src/assets/photos";
const results: Record<string, { width: number; height: number }> = {};

for await (const entry of Deno.readDir(dir)) {
  if (entry.isFile && entry.name.endsWith(".jpg")) {
    const dims = await readJpegDimensions(`${dir}/${entry.name}`);
    if (dims) results[entry.name] = dims;
  }
}

// Sort and print
const sorted = Object.entries(results).sort(([a], [b]) => a.localeCompare(b));
for (const [name, dims] of sorted) {
  console.log(`${name.padEnd(40)} ${dims.width} × ${dims.height}  (${(dims.width / dims.height).toFixed(3)})`);
}
