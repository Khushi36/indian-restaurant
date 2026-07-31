# 🍛 Saffron Kitchen — Indian Restaurant Website

Full-stack restaurant app built with **Next.js 14**, **Supabase**, **Tailwind CSS**, and **Razorpay** payments.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env.local
# Fill in your Supabase and Razorpay keys (see sections below)

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Settings → API (secret!) |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay Dashboard → Settings → API Keys |
| `RAZORPAY_KEY_ID` | Same as above (used server-side) |
| `RAZORPAY_KEY_SECRET` | Razorpay Dashboard → Settings → API Keys |

## Razorpay Payment Integration

### How it works

1. Customer fills out checkout form → order created in Supabase with `payment_status: "pending"`
2. Server-side API route (`/api/razorpay/create-order`) creates a Razorpay order
3. Razorpay Checkout modal opens on the client
4. On successful payment, server-side route (`/api/razorpay/verify-payment`) verifies the HMAC-SHA256 signature
5. On valid signature → order marked as `payment_status: "paid"` → redirect to confirmation page
6. On failure → order stays as `"pending"` → user sees a retry button

### Switching from Test Mode to Production

Razorpay uses separate key pairs for test and live environments:

| | Test Mode | Production |
|---|---|---|
| **Key ID prefix** | `rzp_test_` | `rzp_live_` |
| **Dashboard** | Test mode toggle ON | Test mode toggle OFF |
| **Real charges** | ❌ No | ✅ Yes |
| **KYC required** | ❌ No | ✅ Yes |

**To switch to production:**

1. Complete KYC on your [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Toggle **Test Mode OFF** in the dashboard
3. Generate new API keys under **Settings → API Keys**
4. Update your `.env.local` (or hosting env vars):

```env
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your-live-secret-here
```

5. Redeploy. No code changes needed — the app reads keys from environment variables.

> ⚠️ **Never commit `.env.local` to version control.** The `.gitignore` already excludes it.

### Test Card Numbers

When in test mode, use these [Razorpay test cards](https://razorpay.com/docs/payments/payments/test-card-details/):

| Card | Number | CVV | Expiry |
|---|---|---|---|
| Success | `4111 1111 1111 1111` | Any | Any future |
| Failure | `4000 0000 0000 0002` | Any | Any future |

## Database

SQL migrations are in `supabase/migrations/`. Seed data in `supabase/seed.sql`.

```bash
# Apply with Supabase CLI
supabase db reset
```

## Tech Stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Supabase (Postgres + Auth + Realtime)
- **Payments:** Razorpay Checkout
- **Icons:** Lucide React
