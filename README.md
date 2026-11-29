# Aero Grill Fish & Chips — production handover

Aero Grill Fish & Chips is deployed as an installable web app with Node/Vercel API handlers. The recovered browser-only simulation remains isolated at `/demo/`.

## Production

- Live domain: https://aerogrillfishandchips.co.za
- `www` domain is also connected.
- Production API health endpoint: `/api/status`
- Version: 1.1.1
- Production project: `aero-grill-fish-and-chips`

## Verified for handover

- All 17 automated tests pass.
- Root domain, `www`, and the API health endpoint return HTTP 200.
- PWA assets and service worker are present.
- Payment and WhatsApp paths fail closed until explicitly approved.
- Private keys are not exposed to the browser bundle.
- Unpaid online orders cannot progress to preparation.
- The production domain is separate from the retired staging project.

## Current launch mode

The public website is production-deployed, but live commerce is not activated. No production environment variables are configured. The status endpoint therefore reports:

- Database: not configured
- Live ordering: disabled
- Yoco checkout: disabled
- WhatsApp sending: disabled

This is the safe handover state until the restaurant owner supplies and approves the production accounts and operating information.

## Activate live commerce

Configure the required production variables from `.env.example` in Vercel. Do not commit secrets. At minimum, activation requires:

1. A production Supabase project and approved Aero Grill tenant/menu data.
2. The restaurant's verified Yoco merchant credentials and webhook secret.
3. The restaurant's WhatsApp Business Cloud credentials and verified webhook.
4. Confirmed address, phone number, hours, delivery area, collection instructions, menu and prices.
5. Explicit live approvals: `RESTAURANT_LIVE_APPROVED`, `DATABASE_STAGING_APPROVED`, and `WA_SEND_APPROVED` only after validation.
6. A fresh production deployment followed by real-device checkout, webhook, order-status, and WhatsApp tests.

Merchant funds must settle directly to the restaurant's verified payment account.

## Local verification

```powershell
npm test
npm start
```

Open `http://localhost:3000/`. Use fictional data until live commerce activation is formally approved.
