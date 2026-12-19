import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  // 1. Cek signature, biar yang nelpon beneran Autogopay, bukan orang iseng!
  const sig = req.headers['x-signature'];
  const raw = JSON.stringify(req.body);
  const expected = crypto.createHmac('sha256', process.env.AUTOGOPAY_WEBHOOK_SECRET).update(raw).digest('hex');
  if (sig !== expected) return res.status(401).json({ ok: false, msg: 'signature salah' });

  const { reference, status, variant_id, amount } = req.body;
  // Status dari Autogopay bisa PAID / SUCCESS / COMPLETED, cek semua!
  const paid = ['PAID','SUCCESS','COMPLETED','paid','success'].includes(status);
  if (!paid) return res.json({ ok: true, msg: 'belum bayar' });

  // 2. Udah PAID, langsung order ke Thanhub pake variant_id yang dari create.js tadi!
  // variant_id ini yang 39 ID lu tadi, yang dari HTML!
  const r = await fetch('https://thanhubstore.com/api/v1/orders', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.THANHUB_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      variant_id: Number(variant_id),
      qty: 
