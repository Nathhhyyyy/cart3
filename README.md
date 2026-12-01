# CampusMart

A simple campus marketplace using localStorage for data persistence. No backend or database required.

## Local Development
1. Simply open `index.html` in your browser to test.
2. Data is stored in your browser's localStorage - no setup needed!
3. Register an account and start selling.

## Admin Setup
1. Go to `/admin` to access the admin panel
2. First time: Create an admin account with email and password
3. After setup: Log in with admin credentials
4. View pending businesses and approve/reject them
5. Approved businesses can add products that appear on the storefront

## Vercel Deployment
1. **Push to Git**: Push this repository to GitHub, GitLab, or Bitbucket.
2. **Import to Vercel**: Import the repository in Vercel.
3. **Deploy**: Click Deploy.

**Note**: Data is stored in each user's browser localStorage. This means:
- Each user sees their own data
- Data doesn't sync between devices
- Clearing browser data will reset the app
- For production with shared data, use a real database

## Routes
- Storefront = `/`
- Seller dashboard = `/dashboard`
- Admin panel = `/admin`
