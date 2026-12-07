# Automating Emails with Brevo (LuminaFest 2026)

[api/brevo-email.js](api/brevo-email.js) supports both **Brevo SMTP Relay (`smtp-relay.brevo.com:587`)** and the **Brevo REST v3 API**, automatically sending:
1. An **automated confirmation email from `vinnv902@gmail.com` to the person who submitted the form**.
2. All submitted form details to **`vinnv902@gmail.com`**.
3. Direct outreach emails from the **Send Email to People** tab on the Contact page.

> **Security Note:** Never commit `.env.local` or secret keys (`xsmtpsib-...` / `xkeysib-...`) to Git. `.env.local` is ignored by `.gitignore` (`*.local`).

---

## Local Testing (Already Configured)
`.env.local` stores your local Brevo SMTP settings and [vite.config.js](vite.config.js) exposes `/api/brevo-email` during `npm run dev`.

## Deploying Live on Vercel
1. Import `dante007d/Luminfest` on [vercel.com/new](https://vercel.com/new).
2. In **Project Settings → Environment Variables**, add:
   - `BREVO_SMTP_HOST` = `smtp-relay.brevo.com`
   - `BREVO_SMTP_PORT` = `587`
   - `BREVO_SMTP_USER` = your Brevo SMTP login (e.g. `c72d62001@smtp-brevo.com`)
   - `BREVO_SMTP_PASS` = your Brevo SMTP key (`xsmtpsib-...`)
   - `BREVO_SENDER_EMAIL` = `vinnv902@gmail.com`
   - `BREVO_SENDER_NAME` = `LuminaFest 2026`
3. Make sure **`vinnv902@gmail.com`** is verified under **Brevo → Senders, Domains & IPs → Senders**.
4. Deploy!
