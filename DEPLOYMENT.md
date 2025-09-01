# 🚀 Deployment Guide

## GitHub Setup

### Step 1: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `sws-website`
3. Description: "Smarter with Science community website - democratizing science through visual storytelling"
4. Set to **Public** (for open source)
5. Do NOT initialize with README (we already have one)
6. Click "Create repository"

### Step 2: Connect Local Repo to GitHub

After creating the repository, run these commands:

```bash
# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/sws-website.git

# Or if using SSH
git remote add origin git@github.com:YOUR_USERNAME/sws-website.git

# Push to GitHub
git push -u origin master
```

### Step 3: Configure GitHub Secrets

Go to your repository Settings → Secrets and variables → Actions, and add:

- `OPENAI_API_KEY` - Your OpenAI API key
- `VERCEL_TOKEN` - Your Vercel token (get from vercel.com/account/tokens)
- `VERCEL_ORG_ID` - Your Vercel organization ID
- `VERCEL_PROJECT_ID` - Your Vercel project ID (after first deployment)

## Vercel Deployment

### Option A: Deploy via Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to Vercel (first time)
vercel

# Follow the prompts:
# - Set up and deploy: Yes
# - Which scope: Your account
# - Link to existing project: No
# - Project name: sws-website
# - Directory: ./
# - Override settings: No
```

After first deployment, save the project details:

```bash
# Get project info
vercel project ls

# Save the IDs for GitHub Actions
# Add these to GitHub Secrets:
# VERCEL_ORG_ID = [your-org-id]
# VERCEL_PROJECT_ID = [your-project-id]
```

### Option B: Deploy via Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import Git Repository
3. Select your GitHub repo: `sws-website`
4. Configure project:
   - Framework Preset: Astro
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add Environment Variables:
   - `OPENAI_API_KEY`
   - `OPENAI_ORGANIZATION` = org-07BiNaHjJt3OGQ9NMraO2e3X
   - `IMAGE_MODEL` = gpt-image-1
6. Click Deploy

## Post-Deployment Setup

### 1. Custom Domain (Optional)

In Vercel Dashboard:
1. Go to project Settings → Domains
2. Add domain: `smarterwithscience.com`
3. Follow DNS configuration instructions

### 2. Enable Analytics (Optional)

```bash
# Install Vercel Analytics
npm i @vercel/analytics

# Add to your main layout
import { Analytics } from '@vercel/analytics/react';
```

### 3. Set Production Environment Variables

In Vercel Dashboard → Settings → Environment Variables:

```env
# Production
NODE_ENV=production
PUBLIC_SITE_URL=https://smarterwithscience.com

# API Keys (already added)
OPENAI_API_KEY=[your-key]
OPENAI_ORGANIZATION=org-07BiNaHjJt3OGQ9NMraO2e3X
```

## Deployment Workflow

After initial setup, deployments are automatic:

1. **Production**: Push to `main` branch → Auto-deploy to production
2. **Preview**: Create PR → Auto-deploy preview with unique URL
3. **Manual**: Run `vercel --prod` to deploy manually

## Monitoring

### Check Deployment Status

```bash
# Via CLI
vercel ls
vercel inspect [deployment-url]

# Via Dashboard
# Visit: https://vercel.com/[your-username]/sws-website
```

### View Logs

```bash
# Recent logs
vercel logs

# Specific deployment
vercel logs [deployment-url]
```

## Troubleshooting

### Build Fails on Vercel

```bash
# Test build locally
npm run build

# Check for missing dependencies
npm ls

# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Environment Variables Not Working

1. Check they're set in Vercel Dashboard
2. Ensure they're in the correct environment (Production/Preview/Development)
3. Redeploy after adding variables:
   ```bash
   vercel --prod --force
   ```

### GitHub Actions Failing

1. Check GitHub Secrets are set correctly
2. Verify Vercel token is valid
3. Check workflow syntax:
   ```bash
   # Locally validate workflow
   npm install -g @actions/workflow-parser
   workflow-parser .github/workflows/deploy.yml
   ```

## Quick Commands

```bash
# Deploy to production
vercel --prod

# Deploy to preview
vercel

# List recent deployments
vercel ls

# Rollback to previous
vercel rollback

# View project settings
vercel project

# Link existing project
vercel link
```

## Success Checklist

- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project deployed to Vercel
- [ ] GitHub Secrets configured
- [ ] Automatic deployments working
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled (optional)

---

Need help? Check:
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Actions Docs](https://docs.github.com/actions)
- [SwS Discord](https://discord.gg/sws)