# Maison Sucre · Cake Studio

A responsive storefront and lightweight Node.js order API. No third-party runtime packages are required (Node.js 20 or later).

## Run locally

1. Copy `.env.example` to `.env` and set a long, unique `ADMIN_PASSWORD`.
2. Start the server with `node --env-file=.env server.mjs`. `npm start` works after exporting `ADMIN_PASSWORD` and `PORT` in your environment.
3. Visit `http://localhost:3000` and use **Studio login** in the footer to open the owner dashboard.

The server creates `data/store.json` for products, orders, and enquiries, and `uploads/` for cake and reference images. Keep both folders on persistent storage when deploying. Back them up regularly.

## Included

- Responsive cake collection with category browsing, search, sorting, product details, sizes, flavours, bag quantities, and saved cart.
- Custom cake enquiry and contact forms; reference image upload with type and size checks.
- Checkout saves customer details and orders to the server. WhatsApp opens a prefilled order message using the sample number in `app.js`.
- Password-protected owner dashboard for order status, order and sales overview, enquiries, and product create/edit/delete with image upload.
- JSON API and local data persistence, no build step.

## Before launch

- Replace **Maison Sucre**, the sample phone / WhatsApp number, email, address, and social links with the bakery's real details.
- Set `ADMIN_PASSWORD` in the deployment environment. Never commit `.env` or use a default password. Keep the app behind HTTPS and a reverse proxy in production.
- Use a persistent disk for `data/` and `uploads/`. This small JSON store suits a single server and modest order volume; use a managed database and object storage when scaling across multiple instances.
- The payment step is intentionally handled as an order request, with WhatsApp confirmation. Connect a payment provider before accepting online payments.
- Cake photos are loaded from Unsplash and web fonts from Google Fonts; replace them with licensed bakery photography if needed.

## API

- `GET /api/products`
- `POST /api/orders`
- `POST /api/enquiries`
- `POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/data`
- Authenticated product create/update/delete and order status update routes.
