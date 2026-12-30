# Loop website

Early-access marketing site for Loop, a local-first autonomous AI engineering team for macOS. Built with Next.js, TypeScript, Tailwind CSS, and intended for Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Production setup still required

- Create a Freemius product and Founder’s Edition plan, then copy the Production Checkout URL into `NEXT_PUBLIC_FREEMIUS_CHECKOUT_URL` in Vercel. The Founder’s Edition button stays disabled until this is present.
- Add a server-side waitlist endpoint or CRM integration. The current form confirms locally for UX testing and tracks the event in `localStorage`; it does not transmit email.
- Set `FREEMIUS_PRODUCT_ID` in Vercel. `/api/freemius/activate` calls Freemius’ license activation API without exposing server credentials or storing license keys.
- Add a privacy-friendly analytics provider and replace the small local event tracker in `app/page.tsx` with your chosen event calls.

The desktop engine is intentionally not included in this repository. The site makes the BYO AI subscription and early-access status explicit.
