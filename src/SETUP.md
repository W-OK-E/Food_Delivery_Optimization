# AI Food Delivery System - Setup Guide

## Quick Start (Testing Mode)

**No configuration needed!** Just run:

```bash
npm install
npm run dev
```

Then click one of the **Demo Account** buttons (Student, Restaurant, or Admin) to explore the app without any database setup.

---

## Understanding the Architecture

This app has THREE components that work together:

1. **Frontend** (React app) - Runs locally on your computer
2. **Supabase Auth** - Handles user login/signup (cloud-based)
3. **Supabase Edge Functions** - Backend API server (cloud-based, needs deployment)

**What's Already Set Up:**
- ✅ Frontend is ready to run locally
- ✅ Supabase project is configured
- ✅ Supabase Auth is available

**What's Missing:**
- ❌ Edge Functions need to be deployed to Supabase

---

## Full Setup (Deploy Backend to Supabase)

If you want to enable full authentication with user registration and persistent data, you'll need to deploy the Edge Functions:

### Prerequisites

1. Install [Supabase CLI](https://supabase.com/docs/guides/cli/getting-started):
   ```bash
   npm install -g supabase
   ```

2. Login to Supabase:
   ```bash
   supabase login
   ```

### Deploy Edge Functions

Your Supabase project is already configured (project ID: `podsvzbxqsbmvdbnyvqy`). Now deploy the backend:

1. **Link to your Supabase project:**
   ```bash
   supabase link --project-ref podsvzbxqsbmvdbnyvqy
   ```

2. **Deploy the Edge Function:**
   ```bash
   supabase functions deploy make-server-527817d3
   ```

3. **Set environment variables in Supabase:**
   ```bash
   supabase secrets set SUPABASE_URL=https://podsvzbxqsbmvdbnyvqy.supabase.co
   supabase secrets set SUPABASE_ANON_KEY=<your_anon_key>
   supabase secrets set SUPABASE_SERVICE_ROLE_KEY=<your_service_role_key>
   ```
   
   Get these keys from: Supabase Dashboard → Settings → API

4. **Verify deployment:**
   - Click "🔧 Test Database" in the app
   - Click "Test Edge Function" - should show ✅

### Local Development (Optional)

To run Edge Functions locally for development:

```bash
supabase functions serve make-server-527817d3
```

Then update `/utils/database.tsx` to point to `http://localhost:54321` instead of the Supabase URL.

---

## Project Structure

- `/App.tsx` - Main application component with routing
- `/components/` - All UI components
  - `LoginScreen.tsx` - Authentication screen
  - `*Dashboard.tsx` - Role-based dashboards
  - `*Screen.tsx` - Feature screens
  - `/ui/` - Shadcn UI components
  - `/wireframes/` - Wireframe versions of screens
- `/supabase/functions/server/` - Backend API endpoints
- `/utils/` - Database utilities and helpers

---

## Features

### For Customers (Students)
- Browse menu items from multiple restaurants
- Add items to cart
- Place orders with delivery details
- Track order status in real-time

### For Service Providers (Restaurants)
- View incoming orders
- Manage menu items (add, edit, toggle availability)
- Update order status (new → preparing → ready → completed)

### For Admins
- View system-wide analytics
- Monitor all orders
- Manage service providers
- Sales reports and metrics

---

## Testing

Click the **"📐 View Wireframes"** button to see wireframe versions of all screens.

Click the **"🔧 Test Database"** button to check backend connectivity.

---

## Technologies Used

- **React** - Frontend framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Shadcn UI** - Component library
- **Supabase** - Backend (Auth + Database + Edge Functions)
- **Lucide React** - Icons
- **Recharts** - Analytics charts

---

## Troubleshooting

**Q: I see "Database not configured" errors**  
A: Use the Demo account buttons to test the app without database setup, or follow the Full Setup guide above.

**Q: Demo accounts don't show real data**  
A: Demo accounts use static mock data. Set up Supabase for real database functionality.

**Q: How do I reset everything?**  
A: Delete the `.env` file and restart the dev server to go back to testing mode.

---

## Support

For issues or questions, please refer to the project documentation or create an issue in the repository.