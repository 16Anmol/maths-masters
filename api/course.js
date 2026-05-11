// api/course.js
// Serves the course PDF only after a valid verified payment token is provided

import fs   from 'fs';
import path from 'path';
import crypto from 'crypto';

// In-memory store of verified payment IDs → course type
// (For production, use a real database like Vercel KV / Supabase)
const verifiedPayments = new Map();

export function storeVerifiedPayment(paymentId, courseType) {
  verifiedPayments.set(paymentId, courseType);
}

export default function handler(req, res) {
  const { token, type } = req.query;

  if (!token || !type) {
    return res.status(400).send('Missing token or course type');
  }

  // Check token is in our verified set
  const allowedType = verifiedPayments.get(token);
  if (!allowedType || allowedType !== type) {
    return res.status(403).send('Access denied: payment not verified');
  }

  // Map course type to PDF filename
  const pdfMap = {
    prob: 'prob.pdf',
    log:  'log.pdf'
  };

  const filename = pdfMap[type];
  if (!filename) {
    return res.status(400).send('Invalid course type');
  }

  const filePath = path.join(process.cwd(), 'public', filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).send('Course file not found');
  }

  const stat = fs.statSync(filePath);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Length', stat.size);
  res.setHeader('Content-Disposition', `inline; filename="${filename}"`);

  // Stream the PDF to the browser
  const stream = fs.createReadStream(filePath);
  stream.pipe(res);
}
