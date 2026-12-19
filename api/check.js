export default async function handler(req, res) {
  const referensi = req.query.referensi || req.query.reference || req.query.merchant_ref;
  const variant_id = req.query.variant_id;
  try {
    // Cari transaksi pake merchant_ref
    const r = await fetch('https://api-pg.autogopay.site/transactions?q=' + encodeURIComponent(referensi), {
      headers: { 'X-API-Key': process.env.AUTOGOPAY_KEY }
    });
    const data = await r.json();
    const trx = data?.data?.items?.[0] || data?.data?.[0] || data?.data;
    const status = (trx?.status || '').toUpperCase();
    const dibayar = ['PAID','BERHASIL','SUCCESS','COMPLETED','SELESAI'].includes(status) || trx?.settled === true;
    if (!dibayar) return res.json({ status: status.toLowerCase(), paid: false, mentah: data });

    const t = await fetch('https://thanhubstore.com/api/v1/orders', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + process.env.THANHUB_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ variant_id: Number(variant_id), jumlah: 1 })
    });
    const tj = await t.json();
    const kunci = tj?.data?.kunci || tj?.data?.key || tj?.data?.keys?.[0] || tj?.kunci || tj?.key || tj?.data?.serial || JSON.stringify(tj);
    return res.json({ status: 'paid', paid: true, key: kunci, license: kunci, kunci });
  } catch (e) {
    return res.status(500).json({ sukses: false, pesan: e.message });
  }
}
