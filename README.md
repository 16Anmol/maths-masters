# MathMaster — Course Selling Site

Sell your Probability & Logarithm courses with Razorpay payments and server-side verification.

---

## Project Structure

```
mathmaster/
├── api/
│   ├── config.js      ← Returns public Razorpay key to frontend
│   ├── verify.js      ← Verifies payment signature (uses secret key)
│   └── course.js      ← Serves PDF only after verified payment
├── public/
│   ├── index.html     ← Main website
│   ├── prob.pdf       ← Probability course material
│   └── log.pdf        ← Logarithm course material
├── .env               ← YOUR SECRET KEYS (never share/commit this)
├── .env.example       ← Template showing which keys are needed
├── .gitignore         ← Prevents .env from going to GitHub
├── vercel.json        ← Vercel routing config
└── package.json       ← Dependencies
```

---

## Step 1 — Add Your Razorpay Keys to .env

Open the `.env` file and replace the placeholders:

```
RAZORPAY_KEY_ID=rzp_live_YOUR_ACTUAL_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_ACTUAL_SECRET_KEY
```

Get your keys from: https://dashboard.razorpay.com → Settings → API Keys

---

## Step 2 — Deploy to Vercel

### Option A: Vercel CLI (recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Install dependencies
npm install

# Deploy
vercel
```

Follow the prompts. Your site will be live at a `.vercel.app` URL.

### Option B: GitHub + Vercel Dashboard

1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project → Import from GitHub
3. Select your repo → click Deploy

---

## Step 3 — Add Environment Variables on Vercel

**IMPORTANT:** The `.env` file works locally only. For production on Vercel:

1. Go to your project on https://vercel.com
2. Click **Settings** → **Environment Variables**
3. Add two variables:
   - `RAZORPAY_KEY_ID`  → your Key ID value
   - `RAZORPAY_KEY_SECRET` → your Key Secret value
4. Click **Save** and **Redeploy**

---

## How Payment Flow Works

```
Student clicks Enroll
       ↓
Fills Name / Email / Phone
       ↓
Frontend fetches Key ID from /api/config  ← Key never hardcoded in HTML
       ↓
Razorpay popup opens → Student pays
       ↓
Frontend sends payment details to /api/verify
       ↓
Server checks HMAC-SHA256 signature using SECRET key
       ↓
If valid → PDF unlocked via /api/course?token=...
If invalid → Access denied
```

---

## Testing

Use Razorpay test keys (`rzp_test_...`) and these test card details:
- Card: `4111 1111 1111 1111`
- Expiry: Any future date
- CVV: Any 3 digits
- OTP: `1234`

Switch to `rzp_live_...` keys when ready for real payments.
