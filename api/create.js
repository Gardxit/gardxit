export default async function handler(req, res) {
  const { amount, produk, variant_id } = req.body;
  const reference = 'KND-' + Date.now();
  const r = await fetch('https://api-pg.autogopay.site/qris', {
    method: 'POST',
    headers: {
      'X-API-Key': process.env.AUTOGOPAY_KEY,
      'Content-Type': 'application/json'
    },
       body: JSON.stringify({ nominal: amount, reference, produk, variant_id })
  });
  const data = await r.json();
  res.json({ ...data, reference, variant_id, amount, produk });
}
