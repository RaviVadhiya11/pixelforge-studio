# PixelForge Studio

A responsive, browser-based image and PDF utility platform with an original clean interface.

## Live site
After GitHub Pages is enabled:
https://pixelfirestudio.in/

## Image tools
- Compress images with adjustable output quality
- Resize by percentage, pixel width, social presets, Full HD, 4K, 8K and custom dimensions
- Crop by X/Y position and pixel width/height
- Convert to JPG/JPEG, PNG, WebP and AVIF where supported
- 2×, 3× and 4× browser-based image enlargement
- Rotate and flip
- Text watermark with opacity and position controls
- Blur a rectangular area to hide private details
- Meme captions
- Batch processing for rotate, watermark, blur and meme tools; single-file workflows are limited to one selected image at a time
- AI-assisted background removal through an optional in-browser model

## PDF tools
- Combine images into a PDF
- Merge multiple PDFs
- Render PDF pages to JPG (up to 30 pages per run)
- Re-save/optimize PDF structure

## Format support
Image decoding is controlled by the user's browser. JPG, PNG, WebP and many GIF/SVG/BMP/AVIF files are commonly supported, but HEIC/HEIF and TIFF decoding is not guaranteed. Output formats are JPG, PNG, WebP and AVIF only when the browser encoder supports it. Animated GIFs are not preserved as animation.

## Important technical limitations
- 4K/8K resize and 2×/3×/4× upscale use browser resampling, not AI super-resolution. They cannot reconstruct missing image detail.
- Background removal loads an open-source model from jsDelivr. First use downloads model files; it may be slow or fail on unsupported browsers, low-memory phones or restricted networks.
- PDF tools load pdf-lib and PDF.js from public CDNs. Large files can use substantial memory.
- PDF re-saving does not guarantee a smaller file or recompress every embedded image.
- Blur tool masks one rectangular region per image; inspect output before sharing sensitive images.
- Very large batch jobs can exceed available mobile memory.

## Privacy
Image and PDF processing is performed in the browser where supported. Selected files are not intentionally uploaded to a PixelForge-owned processing server by the tools. Optional sign-in uses Firebase Authentication, which processes account details such as email and authentication credentials. Third-party scripts, fonts, libraries and model assets are fetched from their providers. Read the Privacy Policy for details. AdSense ownership metadata and ads.txt are present; live ad placements are not enabled. See the site privacy policy for third-party services.

## Publish on GitHub Pages
1. Open repository Settings → Pages.
2. Under Build and deployment, choose Deploy from a branch.
3. Select branch `main` and folder `/(root)`.
4. Save and wait for GitHub Pages to publish.

## Monetization
No ads, subscription billing, payment gateway, or revenue tracking is configured. Monetization requires separate setup and approval (for example, an ad network), accurate legal/contact information, compliance with provider policies, and real traffic. Revenue is not guaranteed. The existing ads.txt record must match the publisher's AdSense account.

## Before public launch
- Confirm the contact email in `privacy.html`, `terms.html` and `contact.html` is monitored.
- Review legal pages against actual data practices, Firebase settings and any future ad providers.
- Restrict the Firebase web API key to the required website domains in Google Cloud and configure Firebase Authentication authorized domains and Email/Password sign-in.
- Add a custom domain only after choosing the exact domain; then update canonical URLs, Open Graph URLs, structured data, sitemap and robots.txt to that domain.
- Add the exact `ads.txt` record and AdSense script only after Google AdSense provides your publisher ID and approves/configures the site.
- Test every tool on the target browsers and phones.
- Confirm GitHub Pages is enabled and the live site loads over HTTPS.

## Technology
Static HTML, CSS and JavaScript. No build step or backend server is required for the core browser tools.

## Tool documentation and AdSense review
Each of the 70 current tools has an indexable instruction page at /tools/<tool-id>/, with a link into the unchanged processing workspace. Old paths redirect to the closest supported tool; unsupported retired tools redirect to the directory. No live ad placements were enabled. Verify public HTTPS, crawler access, actual mobile tool behavior, account setup and the exact AdSense rejection reason before requesting a review. Approval is not guaranteed. Before activating ads, configure a Google-certified CMP where required and exclude non-content screens.

## Aurora UI and search update
The homepage, browser workspace, directory and guides share the Aurora visual palette. Existing processing code remains unchanged. Two original workflow guides and improved metadata for eight existing tool pages are included. Before requesting AdSense review, verify live HTTPS and sitemap access, test the 70 tools on desktop and mobile, confirm the publisher record and exact rejection reason, and configure consent before any live advertising. Do not put ads on empty, login, error, or download-only screens. No live ad placement is enabled by this update.

## Studio OS (selected design 08)
The public home, image editor, dedicated tool workspace, tool directory, guides, policy and product pages use a native-inspired light blue/gray visual system with a window-style welcome panel, six application shortcuts, and a floating navigation dock on desktop and mobile. The dock reuses existing actions. Tool processing scripts, SEO content, sitemap, ads.txt and privacy text are unchanged. The separate DocNexa admin console is deliberately excluded. Test visual layout and all tool operations on real desktop and mobile browsers after deployment.

### Full-site Studio OS shell
All 70 individual tool information pages, the tool directory, 11 guides and guide directory, and 13 public information/product/error pages use the shared Studio OS navigation shell and responsive dock. The original tool workspace routes, content and metadata are retained. Legacy redirects and the separate DocNexa admin console are unchanged. The static navigation requires no JavaScript. Live browser testing is still required.
