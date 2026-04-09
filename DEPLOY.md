# Deploy Guide — LeadFlow Pipeline

## Current Status
- ✅ Code built and tested (`next build` passes)
- ✅ Pushed to GitHub: https://github.com/patelvraj810/lead-flow-pipeline
- ⚠️ Vercel CLI/API deploy failed — the VERCEL_TOKEN in `.credentials` lacks deploy permissions

## How to Deploy Manually

### Option 1: Vercel Dashboard (Easiest)
1. Go to https://vercel.com/new
2. Import the GitHub repo: `patelvraj810/lead-flow-pipeline`
3. Add these environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
   SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
   STRIPE_SECRET_KEY=<your-stripe-secret-key>
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=<your-stripe-publishable-key>
   STRIPE_WEBHOOK_SECRET=<your-stripe-webhook-secret>
   NEXT_PUBLIC_BASE_URL=<your-vercel-url>
   ```
4. Click Deploy

### Option 2: New Vercel Token
1. Go to https://vercel.com/account/tokens
2. Create a new token with **Full Account** scope
3. Update `.credentials` with the new token
4. Run: `vercel deploy --prod --yes`

## Post-Deploy Steps
1. **Supabase Setup**: Create a Supabase project and run `supabase/schema.sql`
2. **Update env vars**: Set the Supabase URL/keys in Vercel
3. **Stripe Webhook**: In Stripe Dashboard, add a webhook endpoint pointing to `https://<your-url>/api/stripe/webhook`
4. **Test**: Submit a lead on the landing page, view in dashboard, schedule appointment