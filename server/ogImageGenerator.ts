import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import {
  formatReadableWeddingDate,
} from '../src/config/weddingMetadata.ts';
import type { WeddingPreviewRecord } from '../src/config/weddingMetadata.ts';

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const PHOTO_PANEL_WIDTH = 620;

interface CachedOgImage {
  version: string;
  buffer: Buffer;
}

const imageCache = new Map<string, CachedOgImage>();
const MAX_CACHE_ENTRIES = 64;

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Safely resolves a local wedding photo path strictly confined inside `public/` or `src/assets/`.
 * Prevents path traversal and arbitrary file reads.
 */
export function resolveSafeLocalImagePath(
  rootDir: string,
  imageRef: string | undefined
): string | null {
  if (!imageRef) return null;
  const trimmed = imageRef.trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed) || trimmed.includes('\0')) {
    return null;
  }

  const relativePath = trimmed.replace(/^\/+/, '');
  const allowedBases = [
    path.resolve(rootDir, 'public'),
    path.resolve(rootDir, 'src', 'assets'),
  ];

  // Try resolving under public/ first (e.g. "/assets/aistudio/..." or "/uploads/...")
  const candidates = [
    path.resolve(rootDir, 'public', relativePath),
    path.resolve(rootDir, relativePath),
  ];

  for (const candidate of candidates) {
    const insideAllowed = allowedBases.some(
      (baseDir) => candidate.startsWith(baseDir + path.sep)
    );
    if (insideAllowed && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }

  return null;
}

/**
 * Computes a deterministic cache-busting version hash derived from couple data
 * and the uploaded couple photograph's file modification timestamp.
 * Whenever a couple updates their photo or names, the version token automatically changes.
 */
export function computeOgImageVersion(
  rootDir: string,
  record: WeddingPreviewRecord
): string {
  const localPhotoPath = resolveSafeLocalImagePath(rootDir, record.coupleImage);
  let photoStamp = 'no-photo';
  if (localPhotoPath) {
    try {
      const stat = fs.statSync(localPhotoPath);
      photoStamp = `${path.basename(localPhotoPath)}:${stat.size}:${Math.floor(stat.mtimeMs)}`;
    } catch {
      photoStamp = 'stat-err';
    }
  }

  const fingerprint = JSON.stringify({
    b: record.brideName,
    g: record.groomName,
    s: record.slug,
    d: formatReadableWeddingDate(record),
    v: record.venue ?? '',
    brand: record.brandName,
    p: photoStamp,
    rev: record.imageVersion ?? 'v1',
  });

  return crypto.createHash('sha256').update(fingerprint).digest('hex').slice(0, 10);
}

function buildPhotoLayoutOverlaySvg(record: WeddingPreviewRecord): string {
  const bride = escapeXml(record.brideName);
  const groom = escapeXml(record.groomName);
  const brand = escapeXml(record.brandName.toUpperCase());
  const readableDate = formatReadableWeddingDate(record);
  const venue = record.venue ? escapeXml(record.venue.toUpperCase()) : '';
  const dateLine = escapeXml(
    [readableDate, venue].filter(Boolean).join('  ·  ')
  );

  const longestName = Math.max(record.brideName.length, record.groomName.length);
  const nameFontSize = longestName > 11 ? 54 : longestName > 8 ? 64 : 74;

  // Center of the right-hand royal burgundy invitation panel
  const panelCenterX = 895;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">
  <defs>
    <!-- Smooth royal burgundy velvet gradient fading seamlessly over the photo's right edge -->
    <linearGradient id="velvetFade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3F0715" stop-opacity="0" />
      <stop offset="38%" stop-color="#4A0918" stop-opacity="0.06" />
      <stop offset="47%" stop-color="#4D0B1A" stop-opacity="0.72" />
      <stop offset="53%" stop-color="#520D1D" stop-opacity="0.98" />
      <stop offset="100%" stop-color="#350510" stop-opacity="1" />
    </linearGradient>

    <radialGradient id="goldGlow" cx="76%" cy="46%" r="44%">
      <stop offset="0%" stop-color="#D7B26B" stop-opacity="0.16" />
      <stop offset="100%" stop-color="#350510" stop-opacity="0" />
    </radialGradient>

    <linearGradient id="photoBottomVignette" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#220309" stop-opacity="0.22" />
      <stop offset="22%" stop-color="#220309" stop-opacity="0" />
      <stop offset="78%" stop-color="#220309" stop-opacity="0" />
      <stop offset="100%" stop-color="#220309" stop-opacity="0.38" />
    </linearGradient>

    <linearGradient id="goldRule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#E6C987" stop-opacity="0" />
      <stop offset="50%" stop-color="#F0D594" stop-opacity="0.95" />
      <stop offset="100%" stop-color="#E6C987" stop-opacity="0" />
    </linearGradient>
  </defs>

  <!-- Subtle top & bottom framing vignette on couple photo -->
  <rect x="0" y="0" width="${PHOTO_PANEL_WIDTH}" height="${OG_HEIGHT}" fill="url(#photoBottomVignette)" />

  <!-- Seamless velvet burgundy fade & right invitation card panel -->
  <rect x="0" y="0" width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#velvetFade)" />
  <rect x="540" y="0" width="660" height="${OG_HEIGHT}" fill="url(#goldGlow)" />

  <!-- Outer & Inner Antique Gold Double Frame around entire 1200x630 card -->
  <rect x="18" y="18" width="${OG_WIDTH - 36}" height="${OG_HEIGHT - 36}" rx="6" fill="none" stroke="#E6C987" stroke-opacity="0.62" stroke-width="1.6" />
  <rect x="28" y="28" width="${OG_WIDTH - 56}" height="${OG_HEIGHT - 56}" rx="4" fill="none" stroke="#D7B26B" stroke-opacity="0.32" stroke-width="1" />

  <!-- Ornate Gold Corner Accents on Right Panel -->
  <path d="M 1138 38 L 1162 38 L 1162 62" fill="none" stroke="#F0D594" stroke-width="2" stroke-opacity="0.85" />
  <path d="M 1138 592 L 1162 592 L 1162 568" fill="none" stroke="#F0D594" stroke-width="2" stroke-opacity="0.85" />
  <path d="M 62 38 L 38 38 L 38 62" fill="none" stroke="#F0D594" stroke-width="2" stroke-opacity="0.75" />
  <path d="M 62 592 L 38 592 L 38 568" fill="none" stroke="#F0D594" stroke-width="2" stroke-opacity="0.75" />

  <!-- Subtle Gold Arch Crest behind Couple Names -->
  <path d="M 665 565 L 665 240 C 665 110 765 66 ${panelCenterX} 66 C 1025 66 1125 110 1125 240 L 1125 565"
        fill="none" stroke="#E6C987" stroke-opacity="0.22" stroke-width="1.4" />

  <!-- Top Kicker -->
  <text x="${panelCenterX}" y="138" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="16" font-weight="600"
        letter-spacing="6" fill="#E8CA84">WEDDING INVITATION</text>

  <!-- Delicate Gold Diamond Rule -->
  <rect x="755" y="158" width="280" height="1.2" fill="url(#goldRule)" />
  <polygon points="${panelCenterX},153 ${panelCenterX + 6},158.6 ${panelCenterX},164.2 ${panelCenterX - 6},158.6" fill="#F2D492" />

  <!-- Dynamic Bride & Groom Names -->
  <text x="${panelCenterX}" y="256" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="${nameFontSize}" font-weight="700"
        letter-spacing="2" fill="#FFF8EB">${bride}</text>

  <text x="${panelCenterX}" y="316" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="42" font-style="italic"
        fill="#F0CE84">&amp;</text>

  <text x="${panelCenterX}" y="392" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="${nameFontSize}" font-weight="700"
        letter-spacing="2" fill="#FFF8EB">${groom}</text>

  <!-- Secondary Gold Rule -->
  <rect x="775" y="424" width="240" height="1.2" fill="url(#goldRule)" />

  <!-- Dynamic Wedding Date & Location (when available) -->
  ${
    dateLine
      ? `<text x="${panelCenterX}" y="466" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="18" font-weight="600"
        letter-spacing="3.2" fill="#F3DFB5">${dateLine}</text>`
      : `<text x="${panelCenterX}" y="466" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="21" font-style="italic"
        fill="#F3DFB5">Together with our families</text>`
  }

  <text x="${panelCenterX}" y="502" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="19" font-style="italic"
        fill="#DFC085">Cordially invite you to celebrate our special day</text>

  <!-- Subtle Mangal Pixel Brand Seal -->
  <text x="${panelCenterX}" y="566" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="13" font-weight="600"
        letter-spacing="5" fill="#D7B26B" fill-opacity="0.88">${brand}</text>
</svg>`;
}

function buildCrestFallbackSvg(record: WeddingPreviewRecord): string {
  const bride = escapeXml(record.brideName);
  const groom = escapeXml(record.groomName);
  const brand = escapeXml(record.brandName.toUpperCase());
  const initials = escapeXml(
    `${record.brideName.charAt(0).toUpperCase()}${record.groomName.charAt(0).toUpperCase()}`
  );
  const readableDate = formatReadableWeddingDate(record);
  const venue = record.venue ? escapeXml(record.venue.toUpperCase()) : '';
  const dateLine = escapeXml(
    [readableDate, venue].filter(Boolean).join('  ·  ')
  );
  const cx = OG_WIDTH / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="42%" r="65%">
      <stop offset="0%" stop-color="#6A1227" />
      <stop offset="58%" stop-color="#4D0B1A" />
      <stop offset="100%" stop-color="#2C040D" />
    </radialGradient>
    <linearGradient id="goldRule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#E6C987" stop-opacity="0" />
      <stop offset="50%" stop-color="#F0D594" stop-opacity="0.95" />
      <stop offset="100%" stop-color="#E6C987" stop-opacity="0" />
    </linearGradient>
  </defs>

  <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#bgGrad)" />
  <rect x="22" y="22" width="${OG_WIDTH - 44}" height="${OG_HEIGHT - 44}" rx="8" fill="none" stroke="#E6C987" stroke-opacity="0.65" stroke-width="1.8" />
  <rect x="34" y="34" width="${OG_WIDTH - 68}" height="${OG_HEIGHT - 68}" rx="5" fill="none" stroke="#D7B26B" stroke-opacity="0.32" stroke-width="1" />

  <!-- Royal Monogram Seal -->
  <circle cx="${cx}" cy="128" r="46" fill="#3B0613" stroke="#E6C987" stroke-width="1.8" />
  <circle cx="${cx}" cy="128" r="39" fill="none" stroke="#D7B26B" stroke-opacity="0.45" stroke-width="1" />
  <text x="${cx}" y="141" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="34" font-weight="700" letter-spacing="2" fill="#F4DC9F">${initials}</text>

  <text x="${cx}" y="218" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="17" font-weight="600" letter-spacing="7" fill="#E8CA84">THE WEDDING INVITATION OF</text>

  <text x="${cx}" y="324" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="700" letter-spacing="2" fill="#FFF8EB">${bride}  <tspan font-style="italic" font-weight="400" fill="#F0CE84">&amp;</tspan>  ${groom}</text>

  <rect x="380" y="362" width="440" height="1.4" fill="url(#goldRule)" />
  <polygon points="${cx},356 ${cx + 7},362.7 ${cx},369.4 ${cx - 7},362.7" fill="#F2D492" />

  ${
    dateLine
      ? `<text x="${cx}" y="422" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="22" font-weight="600" letter-spacing="4" fill="#F3DFB5">${dateLine}</text>`
      : `<text x="${cx}" y="422" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="26" font-style="italic" fill="#F3DFB5">Together with our families, we invite you to celebrate our special day</text>`
  }

  <text x="${cx}" y="544" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="14" font-weight="600" letter-spacing="6" fill="#D7B26B">${brand}</text>
</svg>`;
}

/**
 * Generates (and caches) a lightweight 1200x630 WhatsApp-optimized JPEG preview card
 * for any wedding record. Automatically regenerates when photo or couple data changes.
 */
export async function generateWeddingOgImageBuffer(
  rootDir: string,
  record: WeddingPreviewRecord
): Promise<{ buffer: Buffer; version: string }> {
  const version = computeOgImageVersion(rootDir, record);
  const cacheKey = `${record.slug}:${version}`;
  const cached = imageCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const localPhotoPath = resolveSafeLocalImagePath(rootDir, record.coupleImage);
  let outputBuffer: Buffer;

  if (localPhotoPath) {
    // Rotate honors EXIF orientation (critical for iPhone JPEGs like IMG_5218!)
    // Focus near top-center so both bride & groom faces are framed cleanly inside 620x630
    const croppedPhoto = await sharp(localPhotoPath)
      .rotate()
      .resize(PHOTO_PANEL_WIDTH, OG_HEIGHT, {
        fit: 'cover',
        position: 'top',
      })
      .toBuffer();

    const overlaySvg = Buffer.from(buildPhotoLayoutOverlaySvg(record), 'utf-8');

    outputBuffer = await sharp({
      create: {
        width: OG_WIDTH,
        height: OG_HEIGHT,
        channels: 4,
        background: { r: 62, g: 8, b: 21, alpha: 1 },
      },
    })
      .composite([
        { input: croppedPhoto, left: 0, top: 0 },
        { input: overlaySvg, left: 0, top: 0 },
      ])
      .jpeg({
        quality: 86,
        mozjpeg: true,
        progressive: true,
      })
      .toBuffer();
  } else {
    const crestSvg = Buffer.from(buildCrestFallbackSvg(record), 'utf-8');
    outputBuffer = await sharp(crestSvg)
      .resize(OG_WIDTH, OG_HEIGHT)
      .jpeg({
        quality: 86,
        mozjpeg: true,
        progressive: true,
      })
      .toBuffer();
  }

  if (imageCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = imageCache.keys().next().value;
    if (firstKey) imageCache.delete(firstKey);
  }
  const entry = { buffer: outputBuffer, version };
  imageCache.set(cacheKey, entry);
  return entry;
}
