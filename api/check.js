export default async function handler(req, res) {
  const referensi = req.query.referensi || req.query.reference || req.query.merchant_ref;
  const ada_env = !!process.env.KUNCI_PEMBAYARAN_OTOMATIS;
  const r = await fetch('https://api-pg.autogopay.site/qris/' + referensi, {
    headers: { 'Kunci-API-X': process.env.KUNCI_PEMBAYARAN_OTOMATIS }
  });
  const data = await r.json();
  return res.json({ referensi_diterima: referensi, ada_env, mentah_autogopay: data });
}
