export default async function handler(req, res) {
  const { referensi, variant_id } = req.query;
  try {
    // 1. Cek ke Autogopay
    const r = await fetch('https://api-pg.autogopay.site/qris/' + referensi, {
      headers: { 'Kunci-API-X': process.env.KUNCI_PEMBAYARAN_OTOMATIS }
    });
    const data = await r.json();
    const status = (data?.data?.status || data?.status || '').toUpperCase();
    const dibayar = ['PAID','BERHASIL','SUCCESS','COMPLETED','SELESAI'].includes(status);
    if (!dibayar) return res.json({ status: status.toLowerCase(), paid: false });

    // 2. Udah PAID -> Order ke Thanhub
    const t = await fetch('https://thanhubstore.com/api/v1/orders', {
      method: 'POST',
      headers: {
        'Otorisasi': 'Bearer ' + process.env.KUNCI_API_THANHUB,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        variant_id: Number(variant_id),
        jumlah: 1
      })
    });
    const tj = await t.json();
    // Coba semua kemungkinan field key dari Thanhub
    const kunci = tj?.data?.kunci || tj?.data?.key || tj?.data?.keys?.[0] || tj?.kunci || tj?.key || tj?.data?.serial || JSON.stringify(tj);

    return res.json({ status: 'paid', paid: true, key: kunci, license: kunci, kunci, mentah_thanhub: tj });;
  } catch (e) {
    return res.status(500).json({ sukses: false, pesan: e.message });
  }
}
