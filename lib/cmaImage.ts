// Client-side helpers for photos uploaded to the CMA pilot (camera shots of loan
// schedules, CIBIL screens, statements). Phone photos are often 4–12 MB and the
// upload limit is 5 MB, so images are downscaled to a size that stays legible.

const MAX_SIDE = 2400; // px on the long side: enough to read small print in a table
const QUALITY = 0.85;
const IMAGE_EXT = /\.(jpe?g|png|webp|heic|heif)$/i;

export function isImage(f: File): boolean {
  return f.type.startsWith("image/") || IMAGE_EXT.test(f.name);
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode"));
    };
    img.src = url;
  });
}

/**
 * Re-encode a photo as JPEG, at most MAX_SIDE px on the long side.
 * `label` names the output (camera apps often call every shot "image.jpg").
 * Returns the original file if the browser cannot decode it (e.g. HEIC outside Safari).
 */
export async function prepareImage(file: File, label: string): Promise<File> {
  let img: HTMLImageElement;
  try {
    img = await loadImage(file);
  } catch {
    return file;
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  // Small, already-compact JPEGs go through untouched.
  if (scale === 1 && file.size < 1.5 * 1048576 && /jpe?g$/i.test(file.type)) return renamed(file, label);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.naturalWidth * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return file;
  ctx.fillStyle = "#fff"; // transparent PNGs would otherwise turn black
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", QUALITY));
  if (!blob) return file;
  return new File([blob], `${label}.jpg`, { type: "image/jpeg" });
}

function renamed(file: File, label: string): File {
  return new File([file], `${label}.jpg`, { type: file.type });
}

/**
 * Prepare picked or photographed files for upload: photos are downscaled and
 * camera shots named photo-HHMMSS; names already in `taken` get a -2, -3… suffix.
 */
export async function prepareFiles(list: FileList | File[], taken: string[], fromCamera = false): Promise<File[]> {
  const seen = new Set(taken.map((n) => n.toLowerCase()));
  const out: File[] = [];
  for (const f of Array.from(list)) {
    let file = f;
    if (isImage(f)) {
      const stamp = new Date().toTimeString().slice(0, 8).replace(/:/g, "");
      file = await prepareImage(f, fromCamera ? `photo-${stamp}` : f.name.replace(/\.[^.]+$/, ""));
    }
    let name = file.name;
    for (let i = 2; seen.has(name.toLowerCase()); i++) name = file.name.replace(/(\.[^.]+)?$/, `-${i}$1`);
    if (name !== file.name) file = new File([file], name, { type: file.type });
    seen.add(name.toLowerCase());
    out.push(file);
  }
  return out;
}
