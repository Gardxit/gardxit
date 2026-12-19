export default async function handler(req, res) {
  const { referensi } = req.query;
  const r = await fetch('https://api-pg.autogopay.site/qris/' + referensi, {
    headers: { 'Kunci-API-X': process.env.KUNCI_PEMBAYARAN_OTOMATIS }
  });
  const data = await r.json();
  return res.json({ mentah_autogopay: data });
}
