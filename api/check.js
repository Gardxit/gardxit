export default async function handler(req, res) {
  const { reference } = req.query;
  // Cek ke Autogopay, status order ini udah PAID belum?
  const r = await fetch('https://api-pg.autogopay.site/qris/' + reference, {
    headers: { 'X-API-Key': process.env.AUTOGOPAY_KEY }
  });
  const data = await r.json();
  res.json(data);
}
