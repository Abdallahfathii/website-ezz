# Ezz Agency — Website & Online Store

A bilingual (English/Arabic) agency website and e-commerce platform for showcasing creative services and selling medals, awards, and commemorative products. The project is built with a **Next.js storefront** and a **Laravel API/admin backend**.

> **Project status:** Source code and local development setup are documented here. Production deployment, live payment credentials, and external service configuration must be completed separately.

## Features

### Storefront
- Responsive agency website with Home, About, Contact, and Products pages.
- English and Arabic language switching.
- Light and dark themes.
- Product catalogue with category filtering, search, sorting, pagination, featured products, images, and variants.
- Shopping cart and checkout flow.
- Order tracking.
- Newsletter subscription.
- WhatsApp contact integration.

### Backend and administration
- Laravel REST API under `/api/v1`.
- Product and category endpoints, including filtering and product details.
- Guest order creation and order lookup.
- Server-side price and total calculation; the API does not trust totals submitted by the browser.
- Stock checks and stock updates during order creation.
- Paymob card-payment initiation and signed webhook verification.
- Cash-deposit payment flow.
- Filament admin panel for managing products, categories, and orders.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | Next.js 14, React 18, TypeScript |
| Styling and UI | Tailwind CSS 3, Heroicons |
| Client state | Zustand |
| Backend | PHP 8.2+, Laravel 12 |
| Admin panel | Filament 3 |
| Authentication package | Laravel Sanctum |
| Database | SQLite by default in the example environment; MySQL configuration is also documented in the backend environment template |
| Payments | Paymob (optional; requires merchant credentials) |

## Repository Structure

```text
website-ezz/
├── backend/       # Laravel API, database migrations, services, and Filament admin
└── frontend/      # Next.js storefront
```

## Getting Started

### Prerequisites

Install the following tools:

- PHP 8.2 or newer
- Composer
- Node.js (LTS recommended) and npm
- A database supported by the Laravel configuration (SQLite is the default in `backend/.env.example`; MySQL can also be configured)

### 1. Set up the Laravel backend

Open a terminal in the repository root:

```bash
cd backend
composer install
```

Create the local environment file:

**Windows PowerShell**
```powershell
Copy-Item .env.example .env
```

**macOS / Linux**
```bash
cp .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

The example environment uses SQLite. If the SQLite database file does not exist yet, create it:

**Windows PowerShell**
```powershell
New-Item -ItemType File -Force database/database.sqlite
```

**macOS / Linux**
```bash
touch database/database.sqlite
```

Run migrations and seed the sample catalogue:

```bash
php artisan migrate --seed
php artisan storage:link
```

Start the API server:

```bash
php artisan serve
```

By default, Laravel is available at `http://127.0.0.1:8000`.

### 2. Set up the Next.js frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
```

Create `frontend/.env.local` with the API base URL:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1
```

Start the frontend:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> The frontend API client falls back to `http://127.0.0.1:8000/api/v1` when `NEXT_PUBLIC_API_URL` is not set.

## Admin Panel

The Filament admin panel is configured at:

```text
http://127.0.0.1:8000/admin
```

The database seeder currently creates a local demo administrator:

| Field | Demo value |
| --- | --- |
| Email | `admin@ezzmedals.test` |
| Password | `password` |

**Local development only:** these are seeded demo credentials. Change or remove them before deploying, and never use the demo password for a public or production environment.

## API Overview

All storefront API routes use the `/api/v1` prefix.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/categories` | List categories |
| GET | `/categories/{slug}` | Get a category |
| GET | `/products` | List products |
| GET | `/products/{slug}` | Get product details |
| POST | `/orders` | Create an order |
| GET | `/orders/{id}` | Retrieve an order and payment status |
| POST | `/newsletter/subscribe` | Subscribe to the newsletter |
| POST | `/payment/paymob/initiate` | Start a Paymob card-payment session |
| POST | `/payment/paymob/webhook` | Receive Paymob payment notifications |

Product listing supports query filters including `category`, `featured`, `search`, `sort` (`price_asc`, `price_desc`, or `newest`), and `per_page`.

## Paymob Configuration

Card payments require a Paymob account and credentials. Configure these values in `backend/.env`:

```env
PAYMOB_API_KEY=
PAYMOB_INTEGRATION_ID=
PAYMOB_IFRAME_ID=
PAYMOB_HMAC_SECRET=
PAYMOB_CURRENCY=EGP
```

Set the correct public backend/webhook URL in your Paymob dashboard when deploying. Keep all payment secrets on the backend; do not expose them through `NEXT_PUBLIC_*` variables. The webhook implementation verifies the HMAC signature before processing payment status.

## Useful Commands

**Backend**
```bash
php artisan test
php artisan route:list --path=api/v1
php artisan migrate:status
```

**Frontend**
```bash
npm run build
npm run start
```

## Security Notes

- Do not commit `.env`, `.env.local`, API keys, database passwords, or payment credentials.
- Replace demo administrator credentials before deployment.
- Use HTTPS and configure trusted proxy settings correctly in production.
- Configure Paymob webhook URLs and secrets only in the backend environment.
- Review CORS, rate limits, storage permissions, backups, and production database access before going live.

## العربية

### نبذة عن المشروع

**Ezz Agency** هو موقع إلكتروني ثنائي اللغة (العربية والإنجليزية) يجمع بين موقع تعريفي للخدمات ومتجر إلكتروني لعرض وبيع الميداليات والجوائز والعملات التذكارية. يتكون المشروع من واجهة أمامية باستخدام Next.js وواجهة خلفية باستخدام Laravel، بالإضافة إلى لوحة تحكم إدارية.

### أهم المميزات

- صفحات تعريفية: الرئيسية، من نحن، تواصل معنا، والمنتجات.
- التبديل بين اللغتين العربية والإنجليزية.
- الوضع الفاتح والداكن.
- عرض المنتجات مع التصنيفات والبحث والفرز وتقسيم الصفحات والصور والخيارات.
- سلة مشتريات وإتمام الطلب وتتبع الطلبات.
- الاشتراك في النشرة البريدية والتواصل عبر WhatsApp.
- واجهة API باستخدام Laravel.
- لوحة تحكم Filament لإدارة المنتجات والتصنيفات والطلبات.
- دعم بدء الدفع بالبطاقة عن طريق Paymob، مع التحقق من توقيع Webhook.
- دعم الدفع بنظام العربون النقدي.

### تشغيل المشروع محلياً

1. ثبّت PHP 8.2 أو أحدث وComposer وNode.js وnpm.
2. من مجلد `backend` نفّذ `composer install`.
3. انسخ `.env.example` إلى `.env` ثم نفّذ `php artisan key:generate`.
4. أنشئ ملف SQLite إذا لم يكن موجوداً، ثم نفّذ `php artisan migrate --seed`.
5. شغّل الخادم باستخدام `php artisan serve`.
6. من مجلد `frontend` نفّذ `npm install`.
7. أنشئ ملف `.env.local` وضع فيه `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1`.
8. شغّل الواجهة باستخدام `npm run dev` وافتح [http://localhost:3000](http://localhost:3000).

لإعداد لوحة التحكم والدفع الإلكتروني، راجع الأقسام الإنجليزية أعلاه؛ فهي تحتوي على مسارات الإعداد ومتغيرات البيئة المطلوبة. بيانات الدخول التجريبية المذكورة في قسم لوحة التحكم مخصصة للتطوير المحلي فقط ويجب تغييرها قبل النشر.

---

## License

No separate repository-level license file was found when this README was prepared. Unless a license is added to the repository, all rights remain with the copyright holder; do not assume the code is open-source or available for reuse.
