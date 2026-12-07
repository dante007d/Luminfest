# Automating Emails with Brevo (LuminaFest 2026)

When a visitor submits the Contact / Registration form, the serverless handler in [api/brevo-email.js](api/brevo-email.js) automatically:
1. Sends an **automated confirmation email from `vinnv902@gmail.com` to the visitor's email** (`_autoresponse` replaced by Brevo Transactional Email API v3).
2. Sends **all submitted details to `vinnv902@gmail.com`**.
3. Adds/updates the person in your **Brevo Contacts** (and optional `BREVO_LIST_ID` to trigger Brevo Workflows).
4. Also powers the **Send Email to People** tab on the Contact page via Brevo.

> **Security Note:** Never paste your Brevo `xkeysib-...` API key inside frontend React files (`src/`) or push it to GitHub. Keep it in serverless environment variables only.

---

## Step-by-Step Setup (3 Minutes)

### 1. Verify Your Sender Email in Brevo
1. Log in to **Brevo** → go to **Senders, Domains & IPs → Senders**.
2. Click **Add a sender**, enter:
   - **From Name:** `LuminaFest 2026`
   - **From Email:** `vinnv902@gmail.com`
3. Open `vinnv902@gmail.com` and click the verification link Brevo sends you.

### 2. Generate Your Brevo API Key
1. In Brevo → top-right profile menu → **SMTP & API → API Keys**.
2. Click **Generate a new API key**, name it `luminafest-site`, and copy the `xkeysib-...` key.

### 3. Deploy with Vercel (Includes `/api/brevo-email` Automatically)
1. Go to [vercel.com/new](https://vercel.com/new) and import **`dante007d/Luminfest`**.
2. In **Project Settings → Environment Variables**, add:
   - `BREVO_API_KEY` = `xkeysib-...` (your copied Brevo API key)
   - `BREVO_SENDER_EMAIL` = `vinnv902@gmail.com`
   - `BREVO_SENDER_NAME` = `LuminaFest 2026`
   - *(Optional)* `BREVO_LIST_ID` = numeric ID of your Brevo contact list (e.g. `2`)
3. Deploy! Because `/api/brevo-email` runs on the same Vercel domain, the Contact form automatically detects Brevo and sends automated emails immediately.

### 4. Using GitHub Pages Frontend + Vercel API Together (Optional)
If you host the static site on GitHub Pages (`dante007d.github.io/Luminfest/`), set `VITE_BREVO_ENDPOINT=https://your-vercel-app.vercel.app/api/brevo-email` in GitHub Repository **Variables** (or set `brevoEndpoint` in `src/content/links.js`), and set `ALLOWED_ORIGIN=https://dante007d.github.io` in Vercel.
