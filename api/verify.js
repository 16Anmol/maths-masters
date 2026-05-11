// api/verify.js
// Verifies payment signature using your SECRET key (never exposed to browser)
// Called after Razorpay payment succeeds on the frontend

import crypto from 'crypto';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, course } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: 'Missing payment fields' });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;

  if (!secret) {
    return res.status(500).json({ error: 'Server misconfiguration: secret missing' });
  }

  // Build the expected signature using HMAC-SHA256
  const body        = razorpay_order_id + '|' + razorpay_payment_id;
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex');

  const isValid = expectedSig === razorpay_signature;

  if (!isValid) {
    // Signature mismatch = tampered/fake payment
    return res.status(400).json({ success: false, error: 'Payment verification failed' });
  }

  // ✅ Payment is genuine
  // In production you could: save to DB, send email, generate token, etc.
  console.log(`✅ Verified payment ${razorpay_payment_id} for course: ${course}`);

  return res.status(200).json({
    success: true,
    paymentId: razorpay_payment_id,
    course,
    message: 'Payment verified successfully'
  });
}
