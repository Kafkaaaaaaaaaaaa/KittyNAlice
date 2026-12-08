// Returns the stored visits. Protected by the VISITS_KEY environment variable.
const { cmd } = require('./_store');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const key = process.env.VISITS_KEY;
  if (!key || req.query.key !== key) { res.status(401).json({ error: 'unauthorized' }); return; }
  try {
    const rows = await cmd(['LRANGE', 'visits', '0', '4999']);
    res.status(200).json({ count: rows.length, visits: rows.map(r => { try { return JSON.parse(r); } catch (e) { return null; } }).filter(Boolean) });
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
};
