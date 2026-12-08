// Records one anonymous visit: time, approximate place, device type, referrer. No IP address, no cookies, no fingerprinting.
const { cmd } = require('./_store');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).end(); return; }
  try {
    let body = req.body; if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } } body = body || {};
    const ua = String(req.headers['user-agent'] || '');
    const device = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'mobile' : 'desktop';
    const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Other';
    const dec = v => { try { return decodeURIComponent(String(v || '')); } catch (e) { return String(v || ''); } };
    const rec = { t: new Date().toISOString(), country: dec(req.headers['x-vercel-ip-country']), region: dec(req.headers['x-vercel-ip-country-region']), city: dec(req.headers['x-vercel-ip-city']),
      device, browser, ref: String(body.r || '').slice(0, 200), w: Number(body.w) || 0 };
    await cmd(['LPUSH', 'visits', JSON.stringify(rec)]);
    await cmd(['LTRIM', 'visits', '0', '9999']);
    res.status(204).end();
  } catch (e) { res.status(204).end(); } // never break the game over logging
};
