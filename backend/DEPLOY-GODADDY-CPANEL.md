# GoDaddy cPanel Deployment Guide — MASSHAW Contact Enquiry System

This package runs on standard **GoDaddy cPanel** hosting with **PHP 8.1+ (PDO MySQL, OpenSSL, mbstring)** and **MySQL 8.0+ / MariaDB 10.4+**.

> **Important (Vercel vs. GoDaddy cPanel):** Vercel static hosting serves HTML/CSS/JS only and **cannot execute PHP scripts**. Use Vercel strictly for visual frontend previewing. Database storage and SMTP notifications require a PHP/MySQL host such as GoDaddy cPanel (or local PHP + MySQL during development).

---

## Directory placement (Security critical)

Never place credentials, SQL scripts, or logs inside `public_html/`.

```
/home/<cpanel_user>/
├── masshaw-private/                   <-- OUTSIDE public_html (private)
│   ├── config.php                     <-- Copied from backend/config.example.php (chmod 600)
│   ├── schema.sql                     <-- Backup copy of SQL schema (optional)
│   └── logs/                          <-- Non-PII error logs (chmod 700)
└── public_html/                       <-- Public web root
    ├── index.html, contact.html, ...
    ├── scripts/, styles/, assets/
    └── api/
        ├── .htaccess                  <-- Blocks direct access to _*.php and dotfiles
        ├── _bootstrap.php
        ├── _smtp.php
        ├── submit-enquiry.php
        └── retry-notifications.php
```

---

## 1. Create the MySQL database & least-privilege user (cPanel)

1. Log in to **GoDaddy cPanel → Databases → MySQL® Databases**.
2. Under **Create New Database**, enter `masshaw_db` and click **Create Database**.
   - GoDaddy automatically prefixes the name, e.g. `<cpanel_user>_masshaw_db`. Copy the exact full name.
3. Under **MySQL Users → Add New User**, create a dedicated user (e.g. `masshaw_app`) with a strong generated password (24+ characters).
4. Under **Add User To Database**, select that user and `<cpanel_user>_masshaw_db`.
5. Grant **only** the privileges the API needs:
   - `SELECT`, `INSERT`, `UPDATE`, `DELETE`
   - (Do **not** grant `DROP`, `ALTER`, `GRANT`, or `ALL PRIVILEGES` in production.)

---

## 2. Import the schema via phpMyAdmin

1. Open **cPanel → Databases → phpMyAdmin**.
2. Click your new database (`<cpanel_user>_masshaw_db`) in the left sidebar.
3. Open the **Import** tab, select `backend/schema.sql`, keep format **SQL**, and click **Import / Go**.
4. Confirm three tables appear:
   - `enquiries`
   - `notification_logs`
   - `rate_limits`

---

## 3. Create private production configuration

1. In **cPanel → File Manager**, navigate **one level above `public_html`** (`/home/<cpanel_user>/`).
2. Create folder `masshaw-private` (permissions `0700`) and subfolder `masshaw-private/logs` (`0700`).
3. Upload `backend/config.example.php` into `/home/<cpanel_user>/masshaw-private/config.php` and set permissions to `0600`.
4. Edit `config.php` and fill in:
   - `app_env`: `'production'`
   - `app_secret`: generate via `php -r "echo bin2hex(random_bytes(32)), PHP_EOL;"`
   - `allowed_origins`: exact production domain(s), e.g. `['https://masshaw.com', 'https://www.masshaw.com']`
   - `db.host`: `'localhost'` (verify in cPanel if a dedicated DB host is shown)
   - `db.name`, `db.user`, `db.pass`: values from Step 1
   - `admin_retry_token`: optional random 48-hex token if triggering retries via HTTP; leave empty for CLI/cron-only retries (recommended)

---

## 4. Configure authenticated SMTP

Inside `/home/<cpanel_user>/masshaw-private/config.php` under `'mail'`:

- `transport`: `'smtp'`
- `allow_live_in_non_prod`: `false` (prevents accidental emails from staging/local!)
- `smtp.host`, `smtp.port`, `smtp.encryption`:
  - **GoDaddy Professional Email / Microsoft 365:** confirm exact SMTP host with your mailbox settings (typically `smtp.office365.com:587` with `'tls'`, or `smtpout.secureserver.net:465` with `'ssl'` for Workspace Email).
  - **cPanel Email:** typically `mail.<yourdomain>:465` with `'ssl'`.
- `smtp.username` / `smtp.password`: dedicated authenticated mailbox credentials (app password if MFA is enabled).
- `from_email`: authenticated sender mailbox (must match/authorize domain SPF & DKIM).
- `notification_to`: approved MASSHAW inbox that receives enquiry notifications.
- `verify_peer`: keep `true` in production.

*(Do not commit `config.php` to Git or share SMTP credentials in chat/tickets.)*

---

## 5. Upload website & API files

1. Upload the static site files (`*.html`, `scripts/`, `styles/`, `assets/`) to `/home/<cpanel_user>/public_html/`.
2. Upload the `api/` directory (including `api/.htaccess`) to `/home/<cpanel_user>/public_html/api/`.
   - Confirm file permissions: directories `0755`, files `0644`.
   - Do **not** upload `backend/`, `dev-server.mjs`, or `.git/` into `public_html/`.
3. Verify `https://<yourdomain>/api/_bootstrap.php` returns **HTTP 403 Forbidden** (confirms `.htaccess` hardening works).
4. Verify `https://<yourdomain>/api/submit-enquiry.php` via GET returns **HTTP 405 Method Not Allowed** JSON.
5. Check **cPanel → Software → Select PHP Version** is set to **PHP 8.1 / 8.2 / 8.3** with extensions `pdo_mysql`, `mysqli`, `openssl`, `mbstring`, `json` enabled.

---

## 6. Optional notification retry cron job

If an SMTP hiccup occurs after an enquiry is saved, `enquiries.notification_status` is recorded as `failed`. Retry automatically via **cPanel → Advanced → Cron Jobs** (every 15 minutes):

```bash
/usr/local/bin/php /home/<cpanel_user>/public_html/api/retry-notifications.php >/dev/null 2>&1
```

---

## 7. Backup & rollback

### Before deploying updates
1. **Database backup:** cPanel → phpMyAdmin → select database → **Export** → Quick / SQL → save locally with date (or `mysqldump`).
2. **Files backup:** compress existing `public_html/` and `masshaw-private/config.php` into `/home/<cpanel_user>/backups/YYYY-MM-DD/`.

### Rollback
1. Restore the previous `public_html/api/` and `public_html/scripts/` files from your backup archive.
2. **Never drop `enquiries`** during rollback — the schema is purely additive. Restore from SQL dump only if explicitly required.

---

## 8. Local / staging testing setup

Copy `backend/config.example.php` to `backend/config.local.php` (gitignored) with:
- `'app_env' => 'local'`
- `'mail' => ['transport' => 'file', 'file_sink_dir' => __DIR__ . '/local-mail-sink', ...]`
- Local test DB credentials (never production).

Start the PHP built-in API server alongside `dev-server.mjs`:
```powershell
php -S 127.0.0.1:8080 -t .
node dev-server.mjs
```
`dev-server.mjs` proxies `/api/*` requests directly to `http://127.0.0.1:8080` (configurable via `MASSHAW_PHP_API_ORIGIN`).
