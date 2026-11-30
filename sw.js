/* ============================================================
   DYCSON ECONOMICOS - SERVICE WORKER (NETWORK-ONLY ONLINE MODE)
   Purges all legacy offline caches so users always receive
   the latest deployed scripts, styles, and security fixes.
   ============================================================ */

const CACHE_NAME = 'aura-wealth-v7-online';

const OFFLINE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Internet Connection Required | Dycson EconomicOS</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: #090c10;
      color: #f5f5f7;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    .card {
      max-width: 420px;
      width: 100%;
      background: #131822;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 20px;
      padding: 32px 26px;
      text-align: center;
      box-shadow: 0 12px 32px rgba(0,0,0,0.5);
    }
    .badge {
      display: inline-block;
      padding: 6px 12px;
      border-radius: 999px;
      background: rgba(230,57,70,0.16);
      color: #fb7185;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-bottom: 14px;
    }
    h1 { font-size: 22px; font-weight: 700; margin-bottom: 10px; }
    p { font-size: 14px; color: rgba(245,245,247,0.68); line-height: 1.55; margin-bottom: 22px; }
    button {
      width: 100%;
      padding: 13px 18px;
      border-radius: 12px;
      border: none;
      background: #fbbf24;
      color: #15161c;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">Offline</div>
    <h1>Internet Connection Required</h1>
    <p>Dycson EconomicOS requires an active internet connection to keep your accounts, balances, and transactions synced securely in real time.</p>
    <button onclick="window.location.reload()">Retry Connection</button>
  </div>
</body>
</html>`;

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() =>
        new Response(OFFLINE_HTML, {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        })
      )
    );
  }
});
