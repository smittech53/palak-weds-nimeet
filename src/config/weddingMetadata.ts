import { WEDDING_CONFIG } from './weddingConfig.ts';

export interface WeddingPreviewRecord {
  brideName: string;
  groomName: string;
  slug: string;
  aliases?: string[];
  coupleImage?: string;
  weddingDate?: string;
  displayDate?: string;
  venue?: string;
  description?: string;
  brandName: string;
  imageVersion?: string;
}

export interface GeneratedWeddingMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImageUrl: string;
  ogImageAlt: string;
  siteName: string;
  record: WeddingPreviewRecord;
  jsonLd: Record<string, unknown>;
}

const VALID_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;

export function sanitizeSlug(raw: string | undefined | null): string {
  if (!raw) return '';
  const trimmed = raw.trim().replace(/^\/+|\/+$/g, '').replace(/\.jpe?g$/i, '');
  if (!trimmed || trimmed.length > 80 || !VALID_SLUG_RE.test(trimmed)) {
    return '';
  }
  return trimmed.toLowerCase();
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function toTitleCaseWord(word: string): string {
  if (!word) return '';
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

/**
 * Returns the primary wedding preview record derived directly from WEDDING_CONFIG
 * so names, dates, venues, photo, and branding always stay in sync with the app.
 */
export function getPrimaryWeddingPreviewRecord(): WeddingPreviewRecord {
  return {
    brideName: WEDDING_CONFIG.couple.bride,
    groomName: WEDDING_CONFIG.couple.groom,
    slug: WEDDING_CONFIG.couple.slug,
    aliases: ['palak-nimit'],
    coupleImage: WEDDING_CONFIG.assets.ogCoupleImage || WEDDING_CONFIG.assets.heroCouplePhoto,
    weddingDate: WEDDING_CONFIG.dates.weddingIsoStart.slice(0, 10),
    displayDate: WEDDING_CONFIG.dates.displayShort,
    venue: WEDDING_CONFIG.venue.fullLocation,
    brandName: WEDDING_CONFIG.branding.name,
  };
}

/**
 * Resolves a WeddingPreviewRecord for any incoming URL slug:
 * 1. Empty slug or primary slug/alias -> active wedding from WEDDING_CONFIG (or matching registry override).
 * 2. Matching record in dynamic registry (`data/weddings.json`) -> returns that client's record.
 * 3. Any valid `<bride>-<groom>` slug (e.g. `rahul-priya`, `amit-neha`) -> dynamically derives
 *    unique couple metadata so every couple link has its own title, description, URL, and preview image.
 */
export function resolveWeddingPreviewRecord(
  rawSlug: string | undefined | null,
  registryRecords: WeddingPreviewRecord[] = []
): WeddingPreviewRecord {
  const primary = getPrimaryWeddingPreviewRecord();
  const slug = sanitizeSlug(rawSlug);

  const findInRegistry = (targetSlug: string): WeddingPreviewRecord | undefined =>
    registryRecords.find(
      (entry) =>
        sanitizeSlug(entry.slug) === targetSlug ||
        (entry.aliases ?? []).some((alias) => sanitizeSlug(alias) === targetSlug)
    );

  if (!slug) {
    return findInRegistry(primary.slug) ?? primary;
  }

  const registryMatch = findInRegistry(slug);
  if (registryMatch) {
    return {
      ...registryMatch,
      brandName: registryMatch.brandName || WEDDING_CONFIG.branding.name,
    };
  }

  if (slug === primary.slug || (primary.aliases ?? []).includes(slug)) {
    return primary;
  }

  // Dynamic couple resolution from `<bride>-<groom>` or `<bride>-weds-<groom>` slug
  const cleanedParts = slug
    .split('-')
    .filter((part) => part && part !== 'weds' && part !== 'and');

  if (cleanedParts.length >= 2) {
    const mid = Math.ceil(cleanedParts.length / 2);
    const brideName = cleanedParts.slice(0, mid).map(toTitleCaseWord).join(' ');
    const groomName = cleanedParts.slice(mid).map(toTitleCaseWord).join(' ');

    return {
      brideName,
      groomName,
      slug,
      brandName: WEDDING_CONFIG.branding.name,
    };
  }

  return primary;
}

export function formatReadableWeddingDate(record: WeddingPreviewRecord): string {
  if (record.displayDate) return record.displayDate;
  if (!record.weddingDate) return '';
  const parsed = new Date(`${record.weddingDate}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return record.weddingDate;
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).toUpperCase();
}

export function buildWeddingOpenGraphMetadata(
  record: WeddingPreviewRecord,
  originUrl: string,
  requestPath: string,
  imageVersionToken?: string
): GeneratedWeddingMetadata {
  const cleanOrigin = originUrl.replace(/\/+$/, '');
  const cleanPath =
    requestPath && requestPath !== '/' ? `/${requestPath.replace(/^\/+|\/+$/g, '')}` : '';
  const canonicalUrl = `${cleanOrigin}${cleanPath || '/'}`;

  const brandName = record.brandName || WEDDING_CONFIG.branding.name;
  const title = `${record.brideName} ❤️ ${record.groomName} | Wedding Invitation`;

  const description =
    record.description?.trim() ||
    `Together with our families, we invite you to celebrate the beautiful wedding journey of ${record.brideName} and ${record.groomName}. View our digital wedding invitation.`;

  const versionParam = imageVersionToken ? `?v=${encodeURIComponent(imageVersionToken)}` : '';
  const ogImageUrl = `${cleanOrigin}/api/og-image/${encodeURIComponent(record.slug)}.jpg${versionParam}`;
  const ogImageAlt = `${record.brideName} and ${record.groomName} — Wedding Invitation by ${brandName}`;

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${record.brideName} & ${record.groomName} Wedding Celebration`,
    description,
    url: canonicalUrl,
    image: [ogImageUrl],
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    organizer: {
      '@type': 'Organization',
      name: brandName,
      url: WEDDING_CONFIG.branding.url,
    },
  };

  if (record.weddingDate) {
    jsonLd.startDate = record.weddingDate;
  }
  if (record.venue) {
    jsonLd.location = {
      '@type': 'Place',
      name: record.venue,
    };
  }

  return {
    title,
    description,
    canonicalUrl,
    ogImageUrl,
    ogImageAlt,
    siteName: brandName,
    record,
    jsonLd,
  };
}

/**
 * Renders the complete, deduplicated Open Graph, Twitter Card, Canonical, and JSON-LD head block.
 */
export function renderOpenGraphHeadHtml(meta: GeneratedWeddingMetadata): string {
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDescription = escapeHtmlAttr(meta.description);
  const safeUrl = escapeHtmlAttr(meta.canonicalUrl);
  const safeImage = escapeHtmlAttr(meta.ogImageUrl);
  const safeImageAlt = escapeHtmlAttr(meta.ogImageAlt);
  const safeSiteName = escapeHtmlAttr(meta.siteName);
  const safeJsonLd = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');

  return [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDescription}" />`,
    `<link rel="canonical" href="${safeUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDescription}" />`,
    `<meta property="og:url" content="${safeUrl}" />`,
    `<meta property="og:image" content="${safeImage}" />`,
    `<meta property="og:image:secure_url" content="${safeImage}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${safeImageAlt}" />`,
    `<meta property="og:site_name" content="${safeSiteName}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDescription}" />`,
    `<meta name="twitter:image" content="${safeImage}" />`,
    `<script type="application/ld+json">${safeJsonLd}</script>`,
  ].join('\n    ');
}

/**
 * Generates a WhatsApp share link with the personalized wedding invitation message.
 */
export function buildWhatsAppShareUrl(invitationUrl: string, customMessage?: string): string {
  const message =
    customMessage ||
    `With love and happiness, we invite you to celebrate our special day. Please view our wedding invitation: ${invitationUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
