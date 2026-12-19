export default async function handler(req, res){
  const key = process.env.THANHUB_API_KEY;
  const path = req.query.path || 'products';
  const r = await fetch('https://thanhubstore.com/api/v1/' + path, {
    headers: { 'Authorization': 'Bearer ' + key }
  });
  const data = await r.json();
  res.status(200).json(data);
}
