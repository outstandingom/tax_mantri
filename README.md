# Tax Mantri — Demo website

A responsive, front-end demo for a tax and business-compliance services firm. Built with **React, TypeScript and Vite**, with a modular component and data structure suitable for deployment on Vercel.

## Included
- Responsive desktop and mobile navigation
- Hero section and service discovery cards
- GST registration and return support
- Income tax, TDS, project report/CMA, business registration, bookkeeping and certificate/report service descriptions
- Audience-specific sections for individuals, startups/SMEs and professionals
- Four-step engagement process
- Pricing approach cards and FAQs
- Consultation enquiry form with client-side validation and demo-only confirmation
- Clear demo disclaimer and launch-readiness notes

## Stack
- React 18 + TypeScript
- Vite
- lucide-react icons
- CSS with responsive breakpoints

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
Import this GitHub repository into Vercel. The default Vite settings are:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

No environment variables are required for the current static demo.

## Important before launch
This repository is a front-end prototype. The enquiry form currently validates in the browser and displays a local demo confirmation; it does **not** submit data to a server, send email/WhatsApp, or take payments. Connect a secure backend (for example, an API or Supabase Edge Function), add consent and privacy handling, and test it before collecting real customer data.

Replace demo brand/contact information, confirm all service offerings and prices, and have qualified professionals review legal/tax claims and certificate wording. Do not publish invented client reviews, credentials, memberships, or performance statistics. Tax Mantri is not represented as a government portal.
