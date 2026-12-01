# Holo Vault — Next.js storefront

A responsive TCG storefront starter with:
- Homepage and collection section
- Product catalogue and individual product pages
- Search, game/category, availability and maximum-price filters
- Multi-item Quick Order
- Browser-persisted shopping bag
- Stripe Checkout route (requires your own Stripe account and keys)
- Vercel deployment support

## 1. Run locally

Install Node.js 20.9 or newer. In this folder run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Edit your catalogue

Edit `lib/products.ts`. Replace all demo/example listings with accurate products, prices, stock, conditions and descriptions. Prices are SGD.

The current product art is CSS artwork, not actual card photography. Add your own licensed product photos before launch.

## 3. Configure Stripe

1. Create/verify a Stripe account and confirm that your business and product category are permitted.
2. In Stripe, obtain your API secret key. Start with a test key.
3. Copy `.env.example` to `.env.local` and add `STRIPE_SECRET_KEY`.
4. Set `NEXT_PUBLIC_SITE_URL=http://localhost:3000` locally.
5. Test checkout using Stripe test mode. Never commit `.env.local` or expose secret keys in browser code.

The sample checkout creates a Stripe Checkout Session. It does NOT yet include order database records, inventory reservation/decrement, shipping rates, refunds, tax configuration, webhook fulfilment or an admin dashboard. Add and test these before taking live orders. Do not treat a redirect to the success page as proof of payment; verify payment server-side using Stripe webhooks.

## 4. Publish to GitHub

Create a new empty GitHub repository named `holo-vault`.
From this project folder run:

```bash
git init
git add .
git commit -m "Initial Holo Vault storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/holo-vault.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not upload `.env.local`.

## 5. Deploy with Vercel

1. Sign in at https://vercel.com using GitHub.
2. Choose **Add New → Project**.
3. Import `holo-vault`.
4. Keep the detected Next.js settings and deploy.
5. In **Project → Settings → Environment Variables**, add:
   - `STRIPE_SECRET_KEY` = your Stripe key
   - `NEXT_PUBLIC_SITE_URL` = your final website URL, e.g. `https://www.yourdomain.com`
6. Redeploy after adding/changing environment variables.

## 6. Connect your domain

1. In Vercel open **Project → Settings → Domains**.
2. Enter your domain, e.g. `yourdomain.com`, and add it. Also add `www.yourdomain.com` if you want both versions.
3. Vercel will show the exact DNS records required for your project. Keep that page open.
4. Sign in to the company where you bought the domain. Open DNS management.
5. Add the exact records Vercel displays. Commonly, the root domain uses an A record and `www` uses a CNAME, but follow the values shown in your Vercel dashboard because they can vary.
6. Remove conflicting old A/CNAME records for the same host if Vercel instructs you to. Do not delete MX records or other email records.
7. Wait for DNS verification and HTTPS certificate provisioning in Vercel. This can take minutes to up to 48 hours depending on DNS.
8. Set `NEXT_PUBLIC_SITE_URL` to your preferred canonical domain and redeploy.

You do NOT transfer your domain to Vercel. You keep paying/renewing it with your current registrar and point its DNS to Vercel.

## Before accepting real payments

- Replace example listings and confirm all stock/condition data.
- Upload original product photographs you have rights to use.
- Add privacy, terms, returns/refunds, shipping and contact pages.
- Confirm local legal requirements and Stripe/payment-provider approval for your exact products.
- Add Stripe webhooks, persistent order storage, stock management, shipping/tax settings and an admin workflow.
- Run test orders and verify payment, cancellation, refunds and fulfilment end-to-end.
