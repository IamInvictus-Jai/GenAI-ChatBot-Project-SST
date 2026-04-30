# Deployment Guide

## Deploy to Vercel (Recommended)

### Option 1: Using Vercel CLI (Fastest)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from the app directory**
   ```bash
   cd app
   vercel
   ```

4. **Add Environment Variable**
   After deployment, go to your project dashboard on Vercel:
   - Settings → Environment Variables
   - Add `VITE_GEMINI_API_KEY` with your API key
   - Redeploy: `vercel --prod`

### Option 2: Using Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration

3. **Configure Environment Variables**
   - In the import screen, add environment variable:
     - Name: `VITE_GEMINI_API_KEY`
     - Value: Your Gemini API key
   - Click "Deploy"

4. **Done!**
   Your app will be live at `https://your-project-name.vercel.app`

## Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

4. **Add Environment Variable**
   - Go to Site settings → Environment variables
   - Add `VITE_GEMINI_API_KEY`

## Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add to scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Update vite.config.js**
   Add base URL:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Configure GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch `gh-pages`

**Note**: GitHub Pages doesn't support environment variables securely. For production, use Vercel or Netlify.

## Important Security Notes

⚠️ **Never commit your `.env` file**  
⚠️ **Always use environment variables for API keys**  
⚠️ **For production apps, move API calls to a backend server**

The current implementation exposes the API key in the browser (visible in network requests). This is acceptable for:
- Student projects
- Prototypes
- Personal use with API key restrictions

For production apps with real users, implement a backend API route that:
1. Receives user messages from frontend
2. Calls Gemini API with server-side key
3. Returns responses to frontend

This keeps your API key secure on the server.
