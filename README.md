# Stripe + Next.js Payments

A Next.js 15 app that shows two ways to take payments with Stripe side by side: a **Stripe-hosted redirect checkout** and an **embedded card form** built with Stripe Elements.

**Live demo:** https://stripe-nextjs-chi.vercel.app

## Features

- **Redirect checkout** (`/redirect-checkout`): the server creates a Stripe Checkout Session and sends the customer to Stripe's hosted payment page, which returns them to `/success` or `/cancel`.
- **Embedded checkout** (`/embedded-checkout`): the server creates a PaymentIntent and the client confirms it in-page with Stripe Elements' `CardElement`, so the customer never leaves the site.
- Secret keys stay on the server. Payments are created only in Next.js route handlers, and the browser only ever receives a session URL or a client secret.
- UI built with Tailwind CSS and shadcn/ui components.

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Stripe (`stripe`, `@stripe/stripe-js`, `@stripe/react-stripe-js`) · Tailwind CSS · shadcn/ui

## How it works

```
Redirect:  Browser ──POST /api/stripe/checkout──▶ Checkout Session ──▶ Stripe-hosted page ──▶ /success | /cancel
Embedded:  Browser ──POST /api/stripe/create-payment-intent──▶ client secret ──▶ confirmCardPayment() in-page
```

| Route | Purpose |
| --- | --- |
| `app/api/stripe/checkout/route.ts` | Creates a Checkout Session from a product's name, price and description |
| `app/api/stripe/create-payment-intent/route.ts` | Creates a PaymentIntent and returns its client secret |
| `app/components/stripe/CheckoutForm.tsx` | Card form that confirms the PaymentIntent |

## Getting started

```bash
git clone https://github.com/hrindrsmaan/nextjs-stripe-checkout.git
cd nextjs-stripe-checkout
npm install
```

Create `.env.local` with your [Stripe test keys](https://dashboard.stripe.com/test/apikeys):

```bash
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Run it:

```bash
npm run dev
```

Open http://localhost:3000 and pay with Stripe's test card `4242 4242 4242 4242`, using any future expiry date and any CVC.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | Lint with ESLint |
| `npm run type-check` | Type-check with TypeScript |
