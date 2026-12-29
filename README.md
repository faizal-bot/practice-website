# Brand Kicks: skincare launch page

Next.js, React and Tailwind CSS. The brandkicks.co site with the copy changes C1 to C19.

```
npm install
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

## Before going live
- Add the Razorpay keys and make one test payment.
- The calendar is booked before payment, so check unpaid bookings, or take payment inside Cal.com.
- Duplicate enquiries are filtered per server instance only, and there is no spam protection.
