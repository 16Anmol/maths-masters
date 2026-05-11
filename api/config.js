// api/config.js
// Returns only the PUBLIC key to the frontend — secret never leaves server

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;

  if (!keyId) {
    return res.status(500).json({ error: 'Razorpay key not configured on server.' });
  }

  res.status(200).json({ keyId });
}
