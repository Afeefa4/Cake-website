# Maison Sucre · Cake Studio

A responsive storefront and lightweight Node.js order API. No third-party runtime packages are required (Node.js 20 or later).

## Deploy to Vercel

The project includes a Vercel Node Function adapter and routing config. Import the repository or run `vercel` from this folder. In **Project Settings → Environment Variables**, add a strong `ADMIN_PASSWORD` for Preview and Production.

For persistent orders, enquiries, and product edits, install an Upstash Redis integration from the Vercel Marketplace and connect it to this project. Make sure the integration supplies `KV_REST_API_URL` and `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`) to the deployment. Redeploy after adding environment variables. Without Redis, the storefront and sample products deploy, but write actions return a clear storage setup error because Vercel function files are temporary.

## Run locally

1. Copy `.env.example` to `.env` and set a long, unique `ADMIN_PASSWORD`.
2. Start the server with `node --env-file=.env server.mjs`. `npm start` works after exporting `ADMIN_PASSWORD` and `PORT` in your environment.
3. Visit `http://localhost:3000` and use **Studio login** in the footer to open the owner dashboard.

The local server creates `data/store.json` for products, orders, and enquiries, and `uploads/` for cake and reference images. Keep both folders on persistent storage when deploying outside Vercel. Back them up regularly.

## Included

- Responsive cake collection with category browsing, search, sorting, product details, sizes, flavours, bag quantities, and saved cart.
- Custom cake enquiry and contact forms; reference image upload with type and size checks.
- Checkout saves customer details and orders to the server. WhatsApp opens a prefilled order message using the sample number in `app.js`.
- Password-protected owner dashboard for order status, order and sales overview, enquiries, and product create/edit/delete with image upload.
- JSON API with local file persistence, plus Vercel Function routing and Upstash Redis persistence, no build step.

## Before launch

- Replace **Maison Sucre**, the sample phone / WhatsApp number, email, address, and social links with the bakery's real details.
- Set `ADMIN_PASSWORD` in the deployment environment. Never commit `.env` or use a default password. Keep the app behind HTTPS in production.
- The built-in JSON store suits local development and a single server. Vercel deployments use Upstash Redis for persistence; use a relational database and object storage when scaling to higher order volume.
- The payment step is intentionally handled as an order request, with WhatsApp confirmation. Connect a payment provider before accepting online payments.
- Cake photos are loaded from Unsplash and web fonts from Google Fonts; replace them with licensed bakery photography if needed.

## API

- `GET /api/products`
- `POST /api/orders`
- `POST /api/enquiries`
- `POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/data`
- Authenticated product create/update/delete and order status update routes.
