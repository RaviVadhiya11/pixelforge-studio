# PixelFire Studio — Digital storefront (digital-store branch)

A standalone Node.js store with no npm dependencies. The original static GitHub Pages site remains on main. The commercial storefront must be hosted on a provider that permits ecommerce, not GitHub Pages or Vercel Hobby.

## Start locally

`npm test` and `npm start` from this directory, then open http://localhost:3000. Checkout fails closed unless properly configured. Run file authentication tests with private product keys in the environment.

## Deploy

Use a Node web service, repository RaviVadhiya11/pixelforge-studio, branch digital-store, root directory store, build command `npm run check`, start command `npm start`, health check /healthz. Configure secrets in the hosting dashboard (never in the public repository).

Initial preview: PUBLIC_STORE=0; robots excludes preview from indexing and checkout is disabled. Set all these environment variables securely before enabling sales:

- PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET — live REST API app credentials owned by PixelFire Studio. Set in private server environment, never share in chat or a public repo.
- PF_RECEIPT_SECRET — a random 32-byte base64 key that remains stable through releases.
- PF_PRODUCT_KEY_LEARN_RELAX, PF_PRODUCT_KEY_BUDGET_2027, PF_PRODUCT_KEY_CHRISTMAS — distinct 32-byte base64 keys generated for the encrypted catalog.
- SITE_URL — exact public HTTPS store origin without trailing slash (e.g. https://pixelfirestudio.in); must match external URL for order return and same-origin checks. For preview, RENDER_EXTERNAL_URL is used if SITE_URL is absent.
- PUBLIC_STORE=1 only after verifying live payment settings, domain, all products, policies, and privacy/support details.

No secret values or original ZIPs should be committed. Render free service cold starts and usage limits may affect production checkout; use a suitable reliable plan as needed. The storefront uses live PayPal endpoints only; no fake payment or bypass. Verify live seller account and end-to-end checkout with authorized real purchase before promoting the store.

## Seller uploading workflow

1. Add the public product metadata in catalog.json, including unique product ID, exact title, category, integer price in cents, descriptions, features, keywords, public cover path, and private ZIP filename.
2. Save a public optimized cover in public/media/<id>.webp. Keep previews honest; no fabricated review counts, ratings or included items.
3. Keep the actual ZIP private. Generate a new product encryption key and encrypt the payload:

   `PF_PRIVATE_ENV=/path/to/private-env node scripts/encrypt-product.mjs <id> /private/source.zip`

   This creates authenticated ciphertext chunks at vault/<id>/ and updates the part count. The key is written only to the private env file; add its PF_PRODUCT_KEY_... value to the hosting secret environment. Commit ONLY catalog metadata, public preview and ciphertext chunks to digital-store. Never upload unencrypted paid files to the public repository. Do not regenerate old product IDs or keys unnecessarily. Keep prior purchased products available or provide a support recovery process.
4. Commit change, let the web service auto-deploy, verify listing and product readiness. Update product categories and price as needed. Sitemap and product structured data are generated automatically. A connected assistant with repository and hosting access can follow this documented process at the user's request.

## Checkout and digital delivery

Orders are created server-side with server catalog prices; order ID, nonce, USD total and completed capture are verified, and a signed receipt is generated for 30-day download access. Every delivery checks the live PayPal capture again. Paid ZIPs are AES-256-GCM authenticated and decrypted only after payment validation; raw vault files are not exposed by the HTTP server. Customers should copy the receipt to a private place. Their saved downloads, cart and wishlist are device-local. The store does not have a central customer account database, email delivery, cross-device sign-in, or a graphical upload admin; use the repository workflow and PayPal merchant dashboard for management. Receipt support relies on the seller reviewing the real PayPal payment.

## SEO

Server-rendered catalog and product pages, titles, descriptions, Open Graph metadata, structured Product/Offer data, canonical URLs, sitemap.xml, descriptive image alt text and responsive layout. Preview is intentionally noindex until launch. After domain cutover and enablement, verify live crawlability, resubmit the sitemap in Search Console, and monitor indexing. No promise of ranking, ads approval, or daily sales.
