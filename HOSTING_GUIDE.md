# Institution Grading Dashboard - Hosting Guide

## Overview
This is a shared team dashboard where all team members can view institution compliance status and update their institution's metrics.

## Local Development

### Prerequisites
- Node.js (v16 or higher)
- npm

### Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Access the app:**
   Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Hosting on the Internet

### Option 1: Netlify (Recommended - Free & Easy)

1. **Create a Netlify account:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub, GitLab, or email

2. **Connect your repository:**
   - Click "New site from Git"
   - Connect your GitHub/GitLab account
   - Select this repository
   - Use these build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

3. **Deploy:**
   - Netlify will automatically deploy your site and provide a shareable URL
   - Every time you push to your repository, it will auto-deploy

4. **Share with team:**
   - Copy the Netlify URL and share with your team members
   - Anyone with the URL can access the dashboard

### Option 2: Vercel (Free & Easy)

1. **Create a Vercel account:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import and deploy:**
   - Click "Add New"
   - Select "Project"
   - Import your repository
   - Vercel will auto-detect the settings
   - Click "Deploy"

3. **Share with team:**
   - Copy the Vercel URL and share with your team members

### Option 3: GitHub Pages (Free)

1. **Update vite.config.ts:**
   ```typescript
   export default {
     base: '/your-repo-name/',
     // ... rest of config
   }
   ```

2. **Add GitHub Actions workflow:**
   Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy
   on:
     push:
       branches: [main]
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
         - run: npm install
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. **Enable GitHub Pages:**
   - Go to repository Settings
   - Navigate to Pages
   - Select "Deploy from a branch"
   - Select `gh-pages` branch

4. **Share the URL:**
   - Your site will be available at `https://your-username.github.io/your-repo-name/`

## Using the Dashboard

### For Team Members
- **Add Institution:** Click "Add Institution" button and enter your institution name
- **Update Status:** Click on metrics to mark them as completed
- **View Summary:** Switch to Summary tab to see all institutions and percentages
- **Export Data:** Download CSV or JSON reports from the Summary page

### For Admins
- **Manage Metrics:** Use "Manage Metrics" button to edit metric names and percentages
- **Add/Edit Metrics:** Modify the compliance criteria as needed
- **Delete Institutions:** Remove institutions from the dashboard

## Database

This app uses Supabase (PostgreSQL) for data storage. All data is stored in the cloud and syncs in real-time across all users.

### Database Tables
- **institutions** - List of all institutions
- **metrics** - Compliance metrics and their percentage values
- **institution_metrics** - Tracks which metrics each institution has completed

## Security Notes

- The dashboard is designed for internal team use
- No authentication required - anyone with the URL can access and edit data
- Data is stored in Supabase's secure infrastructure
- Metrics management is intended for authorized admins (control through UI access)

## Troubleshooting

**Issue: Changes don't sync across users**
- Refresh the page to reload data from the database

**Issue: Netlify/Vercel deployment fails**
- Check that `package.json` dependencies are installed
- Verify the build command runs locally: `npm run build`

**Issue: Database connection error**
- Verify `.env` file contains valid Supabase credentials
- Check Supabase project status at dashboard.supabase.com

## Support

For technical issues, check:
1. Browser console (F12) for error messages
2. Supabase dashboard for database status
3. Deployment platform logs (Netlify/Vercel)
