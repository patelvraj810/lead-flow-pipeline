# LeadFlow — Real Estate Lead Pipeline

> **Capture → Nurture → Scheduler** — A Next.js MVP for real estate lead management.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📋 Features

### 1. Lead Capture (Landing Page `/`)
- Beautiful landing page with hero section
- Lead capture form with: name, email, phone, property interest, budget, location
- Duplicate detection
- Auto-status: `new`

### 2. Lead Nurture (`/lib/nurture.ts`)
- 5-step email sequence (Day 0 → Day 14)
- Personalization with `{{name}}`, `{{property_interest}}`, `{{preferred_location}}`
- Ready for integration with SendGrid/Resend/any email provider

### 3. Appointment Scheduler (`/schedule`)
- Date & time picker (next 10 business days)
- 3 appointment types: Consultation ($49), Property Viewing (free), Follow-up (free)
- Stripe Checkout integration for paid consultations
- Auto lead status update to `scheduled`

### 4. Agent Dashboard (`/dashboard`)
- Pipeline overview with stats (Total, New, Nurturing, Converted)
- Filter leads by status
- Inline status update via dropdown
- Lead detail modal with all fields
- Quick actions: Schedule consultation, Mark lost

### 5. Stripe Payments
- Checkout session creation on appointment booking
- Webhook handler for `checkout.session.completed` and `checkout.session.expired`
- Payment link API for shareable payment URLs
- Auto lead status → `converted` on successful payment

## 🔌 API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/leads` | Create a new lead |
| `GET` | `/api/leads?status=new` | List leads (filter by status) |
| `PATCH` | `/api/leads/[id]` | Update a lead |
| `DELETE` | `/api/leads/[id]` | Delete a lead |
| `POST` | `/api/appointments` | Create appointment + Stripe checkout |
| `GET` | `/api/appointments?lead_id=` | List appointments |
| `POST` | `/api/stripe/webhook` | Stripe webhook handler |
| `GET` | `/api/payment-link` | Create a Stripe payment link |

## 🗄️ Database (Supabase)

Run `supabase/schema.sql` to create tables:
- `leads` — Full lead data with status pipeline
- `nurture_campaigns` — Email sequence definitions
- `nurture_logs` — Sent email tracking
- `appointments` — Scheduled consultations/viewings
- `payments` — Stripe payment records

## 🔧 Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## 🚢 Deploy to Vercel

1. Push to GitHub
2. Import repo in [Vercel Dashboard](https://vercel.com/new)
3. Add environment variables
4. Deploy!

Or via CLI:
```bash
vercel --prod
```

## 📊 Pipeline Flow

```
Landing Page (/)  →  Lead Captured (status: new)
        ↓
Dashboard (/dashboard)  →  Agent reviews, updates status
        ↓
Nurture Sequence  →  Auto emails: Day 0, 2, 5, 8, 14
        ↓
Schedule (/schedule)  →  Book appointment + Stripe payment
        ↓
Appointment  →  status: scheduled → converted (on payment)
```

## 📝 License

MIT