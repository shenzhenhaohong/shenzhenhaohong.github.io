# Shenzhen Haohong — Compliance Website

A zero-dependency static website for app-store listing and compliance. Hosted for free on GitHub Pages at:

**https://shenzhenhaohong.github.io**

## What's included

| File | Purpose |
|------|---------|
| `index.html` | Home / about page |
| `privacy.html` | Privacy Policy (AdMob, GDPR, CCPA, COPPA disclosures) |
| `terms.html` | Terms of Service |
| `contact.html` | Contact page (email: jxgzmjh2017@163.com) |
| `404.html` | Custom not-found page |
| `assets/style.css` | Shared stylesheet (all inline-safe, no CDN) |
| `assets/script.js` | Vanilla JS for nav / TOC (no dependencies) |

No frameworks, no external fonts, no CDN, no build step. Just static files.

---

## Deploy to GitHub Pages (step by step)

### Step 1 — Create the repository

1. Log in to https://github.com/shenzhenhaohong
2. Click the green **New** button (or https://github.com/new).
3. Set **Repository name** to exactly:

   ```
   shenzhenhaohong.github.io
   ```

   > This name is required. A user/organization site must be named `<username>.github.io` for the URL to be `https://shenzhenhaohong.github.io`.
4. Set **Visibility** to **Public**.
5. Do **NOT** tick "Add a README file", ".gitignore", or "license" — start empty.
6. Click **Create repository**.

### Step 2 — Upload the files

**Option A — Upload via the web (easiest):**

1. On the new repository page, click **uploading an existing file**.
2. Drag in **all** files from this folder, including the `assets` folder:
   - `index.html`, `privacy.html`, `terms.html`, `contact.html`, `404.html`
   - `assets/style.css`, `assets/script.js`
3. Scroll down and click **Commit changes**.

**Option B — Upload via Git (for updates later):**

```bash
git clone https://github.com/shenzhenhaohong/shenzhenhaohong.github.io.git
cd shenzhenhaohong.github.io
# copy all files from this folder into the repo, then:
git add .
git commit -m "Add compliance website"
git push
```

### Step 3 — Turn on GitHub Pages

1. In your repository, go to **Settings** → **Pages** (left sidebar).
2. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
3. Set **Branch** to `main` and folder to `/ (root)`.
4. Click **Save**.
5. Wait 1–2 minutes, then visit **https://shenzhenhaohong.github.io**.

### Step 4 — Use these URLs for app-store listing

| Page | URL |
|------|-----|
| Privacy Policy (required by Google Play / App Store) | `https://shenzhenhaohong.github.io/privacy.html` |
| Terms of Service | `https://shenzhenhaohong.github.io/terms.html` |
| Contact / Support | `https://shenzhenhaohong.github.io/contact.html` |
| Home | `https://shenzhenhaohong.github.io/` |

Paste the **Privacy Policy URL** into your app store console's "Privacy policy" field. Google Play requires a publicly accessible privacy policy URL and a corresponding in-app link.

---

## Before you publish — things to confirm

1. **Email address** — `jxgzmjh2017@163.com` is used everywhere. Confirm this is the inbox you monitor for privacy requests.
2. **Legal review** — These are compliance-oriented templates, not legal advice. Have qualified counsel review them against your actual data practices.
3. **Ad partners** — The policy names Google AdMob. If you also use other networks (Meta, Pangle, Unity, etc.), list them in `privacy.html` section 4.
4. **Children** — If your apps are, or could be, used by children, revisit the COPPA section and Google Play's Families policy carefully.
5. **Company details** — If the store requires a registered company name/address, add it to the Contact section of `privacy.html` and `terms.html`.

## Notes

- The whole site works offline as plain files — open `index.html` locally to preview.
- To update content later, edit the file and re-commit; GitHub Pages refreshes within a minute or two.
