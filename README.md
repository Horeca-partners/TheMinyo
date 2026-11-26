# Minyo — first edition

Mobile-first React storefront and Django catalog API for the initial Minyo
concept. The current catalog and prices are illustrative demo content only.
This build does not accept orders or payments and is not ready for production.

## Run locally

### Storefront

```sh
npm install
npm run dev
```

Vite serves the storefront at `http://localhost:5173` and proxies `/api` to
Django at `http://127.0.0.1:8000`.

### Django API

Create and activate a virtual environment, then install the backend packages:

```sh
python -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python manage.py migrate
.venv/bin/python manage.py createsuperuser
.venv/bin/python manage.py runserver
```

The API health check is at `/api/health/`; products are at `/api/products/`.
The Django admin is at `/admin/`. The project uses SQLite by default for local
development. Set `DATABASE_URL` to a PostgreSQL connection string for
PostgreSQL. Set `REDIS_URL` to enable Redis-backed catalog caching; local
development otherwise uses Django's in-memory cache. Copy `.env.example` to
`.env` and export its values in your shell before starting Django.

## First-edition scope

- Product catalog with category filtering, search, product details, availability,
  and KZT display.
- Responsive layout, English/Russian/Kazakh interface copy, persistent browser
  cart, and a checkout preview.
- Django product model, read-only catalog/health endpoints, product admin, and
  optional PostgreSQL/Redis configuration.

## Before accepting real customers

- Replace all sample listings, imagery, prices, and copy with verified supplier
  data and authorized product photos.
- Integrate a Kazakhstan-supported payment provider and delivery workflow.
- Implement server-side customer accounts, persisted carts, orders, staff
  permissions, and transactional checkout.
- Confirm product import/compliance, consumer return/refund policy, privacy,
  tax, and operational requirements with qualified local professionals.
- Configure production secrets, HTTPS, backups, monitoring, rate limits, and
  deployment-specific security settings.

The newsletter form and checkout button are presentation-only. Contact/social
links are placeholders until official accounts and support details are set.
