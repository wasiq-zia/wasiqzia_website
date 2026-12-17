# Deploy wasiqzia.com

Static Astro site → Cloudflare Pages. Custom email is separate (Email Routing on the same Cloudflare zone).

## Build settings (Cloudflare Pages)

| Setting | Value |
| --- | --- |
| Framework preset | Astro (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `22` (or current LTS; project requires `>=22.23.4`) |
| Root directory | `/` (repo root) |

### Connect via Git (recommended)

1. Push this repo to GitHub (or GitLab / Bitbucket).
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → connect the repository.
3. Use the build settings above → **Save and Deploy**.
4. After the first deploy succeeds, open the `*.pages.dev` URL and smoke-test Home, About, Projects, Contact.

### Direct upload (no Git)

1. Locally: `npm run build`
2. Pages → **Upload assets** → upload the contents of `dist/`

## Custom domain

1. Add `wasiqzia.com` to Cloudflare as a zone (change nameservers at the registrar if not already on Cloudflare).
2. Pages project → **Custom domains** → add `wasiqzia.com` and `www.wasiqzia.com`.
3. Prefer **apex** `wasiqzia.com` as canonical; redirect `www` → apex (Pages / Cloudflare can do this when both are attached).
4. Wait for SSL to show **Active**.

## Email Routing (`hello@wasiqzia.com`)

Website hosting does not provide a mailbox. Use Cloudflare Email Routing on the same zone.

1. Cloudflare zone for `wasiqzia.com` → **Email** → **Email Routing** → enable.
2. Add destination address: `wasiqzia@gmail.com` and confirm the verification email from Cloudflare.
3. Create a custom address: `hello@wasiqzia.com` → forward to `wasiqzia@gmail.com`.
4. Leave MX / routing records as Cloudflare instructs (do not point MX at a random host).
5. Optional — send as `hello@…` from Gmail: Gmail → Settings → Accounts → **Send mail as** → add `hello@wasiqzia.com` and complete verification.

## Local commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
npm run preview  # serves dist/
```

## Post-deploy checklist

- [ ] `https://wasiqzia.com` loads the Home profile
- [ ] About, Projects (empty shelf), Contact all resolve
- [ ] `www.wasiqzia.com` redirects or resolves correctly
- [ ] HTTPS valid (no certificate warning)
- [ ] Mail to `hello@wasiqzia.com` arrives in Gmail
- [ ] LinkedIn link on Home / Contact opens the correct profile
