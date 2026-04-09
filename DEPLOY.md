# Deploy Guide — LeadFlow Pipeline

## Current Status
- ✅ Code built and tested (`next build` passes)
- ✅ Pushed to GitHub: https://github.com/patelvraj810/lead-flow-pipeline
- ⚠️ Vercel CLI/API deploy failed — the VERCEL_TOKEN in `.credentials` is read-only (cannot create projects)

## How to Deploy

### Option 1: Vercel Dashboard (Recommended)
1. Go to https://vercel.com/new
2. Import the GitHub repo: `patelvraj810/lead-flow-pipeline`
3. Add environment variables (see `.env.example`)
4. Click Deploy

### Option 2: New Vercel Token (for CLI deploy)
1. Go to https://vercel.com/account/tokens
2. Create a new token with **Full Account** scope
3. Update `.credentials` with the new token
4. Run: `vercel deploy --prod --yes`

## Post-Deploy Steps
1. **Supabase Setup**: Create a Supabase project and run `supabase/schema.sql`
2. **Update env vars**: Set the Supabase URL/keys in Vercel
3. **Stripe Webhook**: In Stripe Dashboard, add a webhook endpoint pointing to `https://<your-url>/api/stripe/webhook`
4. **Test**: Submit a lead on the landing page, view in dashboard, schedule appointment