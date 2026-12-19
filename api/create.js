module.exports = async (req, res) => {
  const { amount, produk, variant_id } = req.body;
  const reference = "KND-" + Date.now();
  const r = await fetch('https://api-pg.autogopay.site/qris', {
    method: 'POST',
    headers: {
      'X-API-Key': process.env.AUTOGOPAY_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ amount, reference, produk, variant_id })
  });
  const text = await r.text();
  let data;
  try { data = JSON.parse(text); } catch (e) {
    return res.status(500).json({ success: false, message: 'Autogopay balikin HTML, status: ' + r.status + ' - ' + text.slice(0, 200) });
  }
  res.json({ ...data, reference, variant_id, amount, produk });
};
