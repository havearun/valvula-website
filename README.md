# Valvula Energy Technical Services — Static Website (v2)

Plain HTML + Tailwind CSS (via CDN) + vanilla JS. No build step. No Node.js. No React/Supabase.

This version was rebuilt directly from the original React source code (`AmrishS14/valvula`)
and cross-checked against full-page screenshots of the live site, so all text, numbers,
job listings, and section structure match the original exactly — not paraphrased or invented.

## File Structure

```
valvula/
├── index.html              ← Home
├── about.html
├── services.html            ← 6 services, each with Capabilities + Key Strengths
├── projects.html            ← Delivered Projects / Workshops
├── quality-safety.html      ← HSE Policy, HSE Commitments, Safety Practices, ISO certs
├── careers.html             ← 7 job listings + recruitment portal link
├── contact.html              ← Form (Web3Forms), info cards, LinkedIn, office hours, map
├── js/
│   └── main.js               ← mobile menu, image modal, smooth scroll
└── images/
    ├── logo.png               ← Site logo, used in navbar + footer on every page
    ├── hero-main.jpg           ← Home hero background
    ├── fabrication.jpg         ← Services hero background
    ├── vision-mission.jpg      ← About page modal image
    ├── quality-policy.jpg      ← About + Quality&Safety modal image
    ├── hse-policy.jpg          ← About + Quality&Safety modal image
    ├── iso-certificates.jpg    ← About + Quality&Safety modal image
    ├── projects/
    │   └── p1.jpg – p6.jpg        ← Delivered Projects grid (6 images)
    └── workshop/
        └── workshop-1.jpg – workshop-3.jpg  ← Workshops grid (3 images)
```

## Clean URLs (no .html in links)

All internal navigation links (nav bar, mobile menu, footer) now point to extensionless
paths — e.g. `href="about"` instead of `href="about.html"`. The actual files on disk are
unchanged (`about.html` still exists as a real file). This means:

- **On your Nginx server**: add the rewrite rule below so `/about` resolves to `about.html`.
  Once that's in place, clicking any nav link shows a clean URL like `yourdomain.com/about`
  with no `.html` visible.
- **Opening files directly by double-click**: this will now break, since `href="about"`
  has no extension for the browser to resolve from a local `file://` path. Use the local
  server method below instead for testing — it takes one command and behaves identically
  to production.

### Nginx config

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    root /var/www/valvula;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }
}
```

The `try_files $uri $uri.html $uri/ =404;` line is the key part — it tells Nginx: if
someone requests `/about`, look for a literal file named `about` first, then try
`about.html`, then try it as a directory, and only 404 if none of those exist.

## How to Run

### Option A — Local testing server (recommended, matches production behavior)
```bash
cd valvula-folder
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser. Clean URLs and all nav links work
exactly as they will on your live server.

### Option B — Double-click index.html (limited)
Opening `index.html` directly still works for viewing the home page, but clicking any
nav link will fail to load the next page (since there's no server to resolve the
extensionless paths). Use Option A for full navigation testing.

### Option C — Deploy to Ubuntu server + Nginx
```bash
scp -r valvula/ user@your-server:/var/www/valvula
```
Save the Nginx config from the "Clean URLs" section above to `/etc/nginx/sites-available/valvula`, then:
```bash
sudo ln -s /etc/nginx/sites-available/valvula /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com   # free HTTPS
```

## What Changed From the First Draft

The first draft used hand-written CSS and got some content sections wrong (Services,
Projects, Quality & Safety, Careers, Contact had invented copy). This version:

1. Uses **Tailwind CDN** with the exact color tokens, spacing, and component classes
   pulled directly from the original `tailwind.config.ts` / `index.css` / page source —
   so layout, icon sizes, and spacing match pixel-for-pixel.
2. Replaces all placeholder/invented copy with the **exact text** from the live site,
   verified against full-page screenshots of all 7 pages.
3. Services page now correctly shows **6 services** (EPC Works; Piping, Skids, Tanks &
   Spools; Maintenance, Turnaround & Shutdown Works; Electrical & Instrumentation;
   Industrial Works; Project Execution & EPC Support), each with a Capabilities list
   and a "Key Strengths" numbered box.
4. Projects page shows the **Delivered Projects** photo grid (6 images) and
   **Workshops** (3 images) sections.
4. Quality & Safety page now includes the full **HSE Policy Statement**, **5 HSE
   Commitments cards**, **Safety Practices** (10 items) / **Quality Standards** (10
   items) checklists, and the correct **Safety Performance** stats (0 / 100% / 15+ / 5M+).
5. Careers page now lists the correct **7 open positions** (HSE Officer, QC Engineer,
   6G TIG & ARC Welder, E&I Supervisor, Construction Manager, Fabricator, Rigger) and
   links to the real external recruitment portal: `https://navula.lovable.app/`.
6. Contact page now matches the real form fields (no service dropdown), includes the
   **LinkedIn card**, correct **Office Hours**, and the original Google Maps embed URL.
7. Contact form now submits via **Web3Forms** (AJAX, with honeypot spam protection)
   instead of `mailto:` — see the Contact Form section below for setup.
8. Projects page's "Relevant Experience" section was removed; it now shows only
   **Delivered Projects** and **Workshops**.

## Image Modal (Vision/Mission, Policies, ISO Certificates, Projects)

Clicking these buttons/cards opens a lightbox modal (`#image-modal` in each page) showing
the full-size image. Wire up your actual image files in `images/` and the `onclick`
handlers will work as-is — no code changes needed.

## Contact Form (Web3Forms)

The contact form submits directly to **Web3Forms** via AJAX (`fetch`) — no page reload,
no mail client required on the visitor's end. Visitors see an inline "Thank you" message
on success, or an inline error message (with a fallback mailto link) if the submission fails.

### Required setup before going live

1. Go to **https://web3forms.com** and sign up free using `suresh.kumar@valvulaenergy.com`.
2. They'll email you a unique **Access Key**.
3. Open `contact.html`, find this line near the top of the form:
   ```html
   <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY" />
   ```
4. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with the real key from your Web3Forms dashboard.
5. Submissions will then be emailed to `suresh.kumar@valvulaenergy.com` automatically.
6. **Restrict the key to your domain**: in the Web3Forms dashboard, open the form's
   settings and enable domain restriction, entering your live domain (e.g.
   `valvulaenergy.com`). This stops anyone who copies the key out of your page source
   from submitting forms through it from a different site.

### Is it safe to expose the access key in the HTML?

Yes — unlike a secret API key, the Web3Forms access key is designed to sit in public,
client-side HTML. It can only submit a form to your registered email; it can't read
data, access your account, or send mail anywhere else. The only real risk is spam (not
a security breach): someone could copy the key from your page source and submit junk
through it. The honeypot field below blocks casual bots, and the domain restriction in
step 6 blocks the key from being used on any site other than yours, which covers the
realistic risk for a low-traffic site like this one.

### Spam protection

A hidden honeypot field (`name="_gotcha"`) is included — it's invisible to real visitors
(`style="display:none"`, `tabindex="-1"`, no label) but bots that auto-fill every field on
a page will fill it in. The submit handler checks this field and silently aborts the
request if it's non-empty, so spam never reaches your inbox or counts against your quota.

### Free tier

Web3Forms doesn't cap monthly submissions on the free tier (only a generous per-IP rate
limit to stop abuse), so this comfortably covers expected volume of well under 50
submissions/year with no plan to upgrade.

## Recruitment Portal

The "Visit Recruitment Portal" button on Careers links to the real external recruitment
site used by the original: `https://navula.lovable.app/`. No changes needed.
