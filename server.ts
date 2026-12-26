import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  buildWeddingOpenGraphMetadata,
  renderOpenGraphHeadHtml,
  resolveWeddingPreviewRecord,
  sanitizeSlug,
} from './src/config/weddingMetadata.ts';
import type { WeddingPreviewRecord } from './src/config/weddingMetadata.ts';
import {
  computeOgImageVersion,
  generateWeddingOgImageBuffer,
} from './server/ogImageGenerator.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = __dirname;
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const REGISTRY_PATH = path.resolve(ROOT_DIR, 'data', 'weddings.json');
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD =
  process.env.NODE_ENV === 'production' ||
  (!process.env.NODE_ENV && fs.existsSync(path.join(DIST_DIR, 'index.html')) && process.argv[1]?.endsWith('server.ts') && !process.execArgv.some((a) => a.includes('tsx')));

const SAFE_HOST_RE = /^[a-z0-9.-]+(?::\d{1,5})?$/i;
const OG_MARKER_RE =
  /<!--\s*DYNAMIC_OG_META_START\s*-->[\s\S]*?<!--\s*DYNAMIC_OG_META_END\s*-->/;

let registryCache: { mtimeMs: number; records: WeddingPreviewRecord[] } = {
  mtimeMs: -1,
  records: [],
};

/**
 * Loads dynamic client wedding records from `data/weddings.json`,
 * automatically refreshing whenever the file is modified on disk.
 */
function loadWeddingRegistry(): WeddingPreviewRecord[] {
  try {
    if (!fs.existsSync(REGISTRY_PATH)) {
      return [];
    }
    const stat = fs.statSync(REGISTRY_PATH);
    if (stat.mtimeMs === registryCache.mtimeMs) {
      return registryCache.records;
    }
    const raw = fs.readFileSync(REGISTRY_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as { weddings?: WeddingPreviewRecord[] };
    const records = Array.isArray(parsed.weddings) ? parsed.weddings : [];
    registryCache = { mtimeMs: stat.mtimeMs, records };
    return records;
  } catch (err) {
    console.warn('[OG Registry] Could not read data/weddings.json:', err);
    return [];
  }
}

/**
 * Resolves the canonical public HTTPS origin URL for Open Graph `og:url` and `og:image`.
 * Prefers `process.env.APP_URL` when configured, falling back safely to forwarded request headers.
 */
function resolvePublicOrigin(req: Request): string {
  const configuredAppUrl = process.env.APP_URL?.trim();
  if (
    configuredAppUrl &&
    configuredAppUrl !== 'MY_APP_URL' &&
    /^https?:\/\//i.test(configuredAppUrl)
  ) {
    try {
      const parsed = new URL(configuredAppUrl);
      const isLocal =
        parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
      const protocol = isLocal ? parsed.protocol : 'https:';
      return `${protocol}//${parsed.host}`;
    } catch {
      // Fall through to header resolution
    }
  }

  const forwardedHost = (req.headers['x-forwarded-host'] as string | undefined)
    ?.split(',')[0]
    ?.trim();
  const rawHost = forwardedHost || req.get('host') || `localhost:${PORT}`;
  const safeHost = SAFE_HOST_RE.test(rawHost) ? rawHost : `localhost:${PORT}`;
  const isLocalHost =
    safeHost.startsWith('localhost') || safeHost.startsWith('127.0.0.1');

  const forwardedProto = (req.headers['x-forwarded-proto'] as string | undefined)
    ?.split(',')[0]
    ?.trim()
    ?.toLowerCase();
  const proto = isLocalHost
    ? forwardedProto === 'https'
      ? 'https'
      : 'http'
    : 'https';

  return `${proto}://${safeHost}`;
}

function extractSlugFromPathname(pathname: string): string {
  const trimmed = pathname.replace(/^\/+|\/+$/g, '');
  if (!trimmed) return '';
  const firstSegment = trimmed.split('/')[0] ?? '';
  return sanitizeSlug(firstSegment);
}

function injectDynamicOpenGraphHtml(
  templateHtml: string,
  metaHtml: string
): string {
  const replacement = `<!-- DYNAMIC_OG_META_START -->\n    ${metaHtml}\n    <!-- DYNAMIC_OG_META_END -->`;
  if (OG_MARKER_RE.test(templateHtml)) {
    return templateHtml.replace(OG_MARKER_RE, replacement);
  }
  return templateHtml.replace('</head>', `    ${replacement}\n  </head>`);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // 1. Crawler-friendly robots.txt (explicitly allows WhatsApp, Facebook, Twitter, Telegram)
  app.get('/robots.txt', (_req: Request, res: Response) => {
    const robotsPath = path.join(PUBLIC_DIR, 'robots.txt');
    if (fs.existsSync(robotsPath)) {
      res.type('text/plain; charset=utf-8').sendFile(robotsPath);
      return;
    }
    res
      .type('text/plain; charset=utf-8')
      .send('User-agent: *\nAllow: /\n');
  });

  // 2. Public Dynamic 1200x630 Open Graph Preview Image Endpoint (Zero Auth, WhatsApp Optimized)
  app.get(
    ['/api/og-image/:slug.jpg', '/api/og-image/:slug'],
    async (req: Request, res: Response) => {
      try {
        const rawSlug = Array.isArray(req.params.slug)
          ? req.params.slug[0]
          : req.params.slug;
        const registry = loadWeddingRegistry();
        const record = resolveWeddingPreviewRecord(rawSlug, registry);
        const { buffer, version } = await generateWeddingOgImageBuffer(
          ROOT_DIR,
          record
        );

        const etag = `"og-${record.slug}-${version}"`;
        res.setHeader('Content-Type', 'image/jpeg');
        res.setHeader('Content-Length', String(buffer.length));
        res.setHeader(
          'Cache-Control',
          'public, max-age=86400, stale-while-revalidate=604800'
        );
        res.setHeader('ETag', etag);
        res.setHeader('X-Robots-Tag', 'all');
        res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');

        if (req.headers['if-none-match'] === etag) {
          res.status(304).end();
          return;
        }

        res.status(200).send(buffer);
      } catch (err) {
        console.error('[OG Image Error]', err);
        res.status(500).json({ error: 'Unable to generate preview image' });
      }
    }
  );

  // 3. Dynamic Wedding Preview Metadata Inspection Endpoint (Public JSON)
  app.get(
    ['/api/wedding-preview', '/api/wedding-preview/:slug'],
    (req: Request, res: Response) => {
      const rawSlug = Array.isArray(req.params.slug)
        ? req.params.slug[0]
        : req.params.slug;
      const registry = loadWeddingRegistry();
      const record = resolveWeddingPreviewRecord(rawSlug, registry);
      const origin = resolvePublicOrigin(req);
      const version = computeOgImageVersion(ROOT_DIR, record);
      const requestPath = rawSlug ? `/${sanitizeSlug(rawSlug)}` : '/';
      const meta = buildWeddingOpenGraphMetadata(
        record,
        origin,
        requestPath,
        version
      );
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.status(200).json(meta);
    }
  );

  // 4. Mount Vite dev middlewares OR Production static assets
  let viteServer: Awaited<ReturnType<typeof import('vite')['createServer']>> | null =
    null;

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    viteServer = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(viteServer.middlewares);
  } else {
    // Serve static assets from dist/ (index: false so HTML routes always receive dynamic OG injection)
    app.use(
      express.static(DIST_DIR, {
        index: false,
        maxAge: '7d',
      })
    );
    app.use(
      express.static(PUBLIC_DIR, {
        index: false,
        maxAge: '7d',
      })
    );
  }

  // 5. Universal Server-Rendered HTML Route Handler with Dynamic Per-Wedding OG Injection
  // Ensures WhatsApp, Meta, X/Twitter, Telegram, and LinkedIn crawlers receive exact metadata in initial HTML
  app.use(async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    // Do not intercept API calls or explicit static file requests (e.g. .js, .css, .png, .mp3, .ico)
    if (
      req.path.startsWith('/api/') ||
      /\.[a-z0-9]{2,6}$/i.test(req.path)
    ) {
      next();
      return;
    }

    try {
      const registry = loadWeddingRegistry();
      const slug = extractSlugFromPathname(req.path);
      const record = resolveWeddingPreviewRecord(slug, registry);
      const origin = resolvePublicOrigin(req);
      const version = computeOgImageVersion(ROOT_DIR, record);
      const meta = buildWeddingOpenGraphMetadata(
        record,
        origin,
        req.path,
        version
      );
      const metaHtml = renderOpenGraphHeadHtml(meta);

      let htmlTemplate: string;
      if (viteServer) {
        const rawIndex = fs.readFileSync(
          path.resolve(ROOT_DIR, 'index.html'),
          'utf-8'
        );
        htmlTemplate = await viteServer.transformIndexHtml(
          req.originalUrl,
          rawIndex
        );
      } else {
        htmlTemplate = fs.readFileSync(
          path.resolve(DIST_DIR, 'index.html'),
          'utf-8'
        );
      }

      const finalHtml = injectDynamicOpenGraphHtml(htmlTemplate, metaHtml);
      res
        .status(200)
        .setHeader('Content-Type', 'text/html; charset=utf-8')
        .setHeader('Cache-Control', 'no-cache, max-age=0, must-revalidate')
        .send(finalHtml);
    } catch (err) {
      if (viteServer && err instanceof Error) {
        viteServer.ssrFixStacktrace(err);
      }
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `[Wedding Invite Server] Listening on http://0.0.0.0:${PORT} (${IS_PROD ? 'production' : 'development'})`
    );
  });
}

void startServer();
