// Tiny Upstash/Vercel-KV REST helper (no dependencies). Works with either set of env names.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function cmd(args) {
  if (!URL_ || !TOKEN) throw new Error('storage not configured');
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error('storage error ' + r.status);
  return (await r.json()).result;
}
module.exports = { cmd };
