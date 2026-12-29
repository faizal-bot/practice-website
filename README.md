# Brand Kicks: skincare launch page

Next.js, React and Tailwind CSS. The brandkicks.co site with the copy changes C1 to C19.

Requires Node.js 20.9 or newer.

```
npm install
cp .env.example .env   # then fill in your own values
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Pages
`/`, `/why-us`, `/team`, `/case-studies`, `/contact`, `/calculators`, `/services/shopify-store`,
`/services/d2c-growth-engine`, `/services/ads-creative-engine`. Case study documents and legal pages
link to https://brandkicks.co.

## Where to edit
- Shared text, links and team: `src/data/content.js`
- Case studies page: `src/data/cases.js`
- Calculator rates: `src/data/calculators.js`
- Page text: `app/<page>/page.jsx`
- Colours and fonts: `app/globals.css`
- Images and film: `public/`

## Booking pop-up
1. Name, WhatsApp and two questions are posted to `/api/enquiry`, which forwards them to the webhook
   (`source: website-launch-verdict`). Validation rules are in `lib/validation.js`.
2. The visitor picks a time in the Cal.com calendar (`NEXT_PUBLIC_CAL_URL` overrides the address).
3. ₹999 is taken with Razorpay. The server creates the order and checks the signature, then sends
   `source: website-launch-verdict-payment` to the webhook.

## Environment variables
Put these in `.env` locally, or in your host's settings, then restart or redeploy:
`WEBHOOK_URL`, `WEBHOOK_SECRET` (optional), `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`.

## Deploying on Hostinger
The `/api` routes need a running Node.js server, so uploading static files to `public_html` will not
work. Use a Hostinger plan with Node.js web app support, or a VPS.

1. Connect this GitHub repository and choose the `main` branch.
2. Framework: Next.js. Node version: 20.9 or newer (22 is tested).
3. Install: `npm install`. Build: `npm run build`. Start: `npm start`.
4. Add the environment variables above in Hostinger, then deploy.

## Before going live
- Add the Razorpay keys and make one test payment.
- The calendar is booked before payment, so check unpaid bookings, or take payment inside Cal.com.
- Duplicate enquiries are filtered per server instance only, and there is no spam protection.
