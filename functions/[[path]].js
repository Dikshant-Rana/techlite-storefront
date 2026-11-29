// Cloudflare Pages Function (Worker)
// Validates requested URLs against static SPA routes and service slugs.

const staticValidRoutes = new Set([
  '/',
  '/about',
  '/products',
  '/downloads',
  '/contact',
  '/services'
]);

const validServiceSlugs = new Set([
  'laptop-desktop-printer-repair',
  'computer-hardware-upgrades',
  'router-setup-network-wiring',
  'cctv-installation-servicing',
  'custom-pc-building',
  'data-recovery-software-installation'
]);

export async function onRequest(context) {
  const { request, env } = context;
  
  const url = new URL(request.url);
  const pathname = url.pathname;

  // 1. Pass static asset requests directly to Cloudflare asset worker
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) {
    return env.ASSETS.fetch(request);
  }

  // 2. Normalize pathname: strip trailing slash except for root '/'
  const normalizedPath = pathname.length > 1 && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname;

  // Helper function to serve index.html with HTTP 200 for valid SPA routes
  const serveIndexHtml = () => {
    const indexUrl = new URL('/index.html', request.url);
    return env.ASSETS.fetch(indexUrl);
  };

  // 3. Resolve prerendered static HTML file for all known routes:
  // e.g. '/' -> '/index.html', '/about' -> '/about/index.html', '/services/:slug' -> '/services/:slug/index.html'
  let targetPrerenderPath = null;

  if (normalizedPath === '/') {
    targetPrerenderPath = '/index.html';
  } else if (staticValidRoutes.has(normalizedPath)) {
    targetPrerenderPath = `${normalizedPath}/index.html`;
  } else if (normalizedPath.startsWith('/services/')) {
    const slug = normalizedPath.slice('/services/'.length);
    if (validServiceSlugs.has(slug)) {
      targetPrerenderPath = `/services/${slug}/index.html`;
    }
  }

  // 4. Serve prerendered static HTML if route is recognized
  if (targetPrerenderPath) {
    const preRenderedUrl = new URL(targetPrerenderPath, request.url);
    const preRenderedResponse = await env.ASSETS.fetch(preRenderedUrl);
    if (preRenderedResponse && preRenderedResponse.status === 200) {
      return preRenderedResponse;
    }
    return serveIndexHtml();
  }

  // 5. Invalid Route -> Serve 404.html with HTTP 404 status
  const fourOhFourUrl = new URL('/404.html', request.url);
  const fourOhFourResponse = await env.ASSETS.fetch(fourOhFourUrl);

  return new Response(fourOhFourResponse.body, {
    status: 404,
    statusText: 'Not Found',
    headers: fourOhFourResponse.headers
  });
}
