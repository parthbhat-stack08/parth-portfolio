# Email Delivery Setup (EmailJS)

This portfolio is a **frontend-only React + Vite app** (no backend server, no MongoDB required). Contact form delivery is integrated directly with **EmailJS** (`@emailjs/browser`).

## Step 1: Create a Free EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/) and sign up / log in.
2. In the dashboard, open **Email Services** → **Add New Service**.
3. Connect **Gmail** (or your preferred inbox provider) and copy your **Service ID** (e.g. `service_xxxxxxx`).

## Step 2: Create an Email Template
1. Open **Email Templates** → **Create New Template**.
2. Set the recipient (`To Email`) to **your inbox email address**.
3. Use these exact variable names inside your template (the contact form sends them):
   - `{{from_name}}` — Sender's name
   - `{{from_email}}` — Sender's email (set **Reply To** to `{{from_email}}`)
   - `{{message}}` — Message body
   - `{{to_name}}` — `Parth`
   - `{{subject}}` — `Portfolio message from {{from_name}}`
4. Example body:
   ```text
   New message from {{from_name}} ({{from_email}}):

   {{message}}
   ```
5. Save the template and copy its **Template ID** (e.g. `template_xxxxxxx`).

## Step 3: Get Your Public Key
1. Open **Account** → **General**.
2. Copy your **Public Key** (e.g. `AbCdEfGhIjKlMnOp`).

## Step 4: Configure Local Environment Variables
1. Copy `.env.example` to `.env` in the project root:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Replace the placeholders with your real IDs:
   ```env
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=AbCdEfGhIjKlMnOp
   ```
3. Restart `npm run dev` (or run `npm run build` again for production).

## Deploying to Vercel / Netlify
Add the same three `VITE_EMAILJS_*` environment variables in your host's **Environment Variables** settings, then redeploy.

## Security & Spam Protection Included
- Uses only EmailJS's **Public Key** (safe for frontend; never add private secrets).
- Hidden honeypot field (`company`) silently drops basic bots.
- Submit lock while sending prevents duplicate submissions.
- Short client-side cooldown (30s) after a successful send reduces accidental spam.
- Strict client-side validation for Name, Email, and Message.
- Form clears **only** after EmailJS confirms delivery (`200 OK`).
- If environment variables are missing or still placeholders, the form honestly reports that email delivery is not configured yet instead of faking success.

## Resume File Location
Place your actual resume PDF at:
```text
public/resume/Parth_Resume.pdf
```
The portfolio's Resume buttons point to `/resume/Parth_Resume.pdf`.
