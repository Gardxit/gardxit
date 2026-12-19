module.exports = async (req, res) => {
  try {
    const { amount, produk, variant_id } = req.body;
    const merchant_ref = "KND-" + Date.now();
    const r = await fetch('https://api-pg.autogopay.site/qris', {
      method: 'POST',
      headers: {
        'X-API-Key': process.env.AUTOGOPAY_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ amount: Number(amount), merchant_ref })
    });
    const text = await r.text();
    let j;
    try { j = JSON.parse(text); } catch(e) {
      return res.status(500).json({ success:false, message:'Autogopay HTML status '+r.status });
    }
    if (!j.success) return res.status(400).json({ success:false, message: j.message || 'Autogopay nolak' });
    const d = j.data || {};
    const qrImg = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(d.qr_string || d.pay_url);
    return res.json({ success:true, reference: merchant_ref, merchant_ref, amount, produk, variant_id, qr_string: d.qr_string, pay_url: d.pay_url, qr_image: qrImg, qr_url: qrImg, qr: qrImg, status: d.status, expires_at: d.expires_at });
  } catch(e) { return res.status(500).json({ success:false, message:e.message }); }
};
