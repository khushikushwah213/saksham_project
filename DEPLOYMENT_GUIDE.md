# 🚀 Deployment Guide: Connecting Backend to khushiteachergapevalution.lovable.app

## ✅ Current Status

Your backend is **RUNNING LOCALLY** at: `http://127.0.0.1:8000`

To connect it to your Lovable frontend at `khushiteachergapevalution.lovable.app`, you need to **deploy the backend to the internet** so it's publicly accessible.

## 🌐 Deployment Options

### Option 1: Railway (Recommended - Free & Easy)

Railway offers free hosting for small projects and is very easy to set up.

#### Steps:

1. **Install Railway CLI**:
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway**:
   ```bash
   railway login
   ```

3. **Initialize Railway Project**:
   ```bash
   cd C:\Users\DELL\.gemini\antigravity\scratch\saksham_project
   railway init
   ```

4. **Deploy**:
   ```bash
   railway up
   ```

5. **Get Your URL**:
   ```bash
   railway domain
   ```
   This will give you a URL like: `https://your-app.railway.app`

6. **Update Lovable Frontend**:
   - Go to your Lovable project settings
   - Update the API URL to: `https://your-app.railway.app`

---

### Option 2: Render (Free Tier Available)

1. **Create Account**: Go to [render.com](https://render.com)

2. **Create New Web Service**:
   - Connect your GitHub repository (you'll need to push your code to GitHub first)
   - Or use "Deploy from Git URL"

3. **Configure**:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
   - **Environment**: Python 3

4. **Deploy**: Click "Create Web Service"

5. **Get URL**: Render will provide a URL like `https://your-app.onrender.com`

---

### Option 3: ngrok (Quick Testing - Temporary URL)

**Best for quick testing, but URL changes on restart!**

1. **Download ngrok**: [ngrok.com/download](https://ngrok.com/download)

2. **Start Backend** (if not already running):
   ```bash
   python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
   ```

3. **In a new terminal, run**:
   ```bash
   ngrok http 8000
   ```

4. **Copy the URL**: ngrok will show a URL like `https://abc123.ngrok.io`

5. **Update Lovable**: Use this URL in your Lovable app

⚠️ **Note**: ngrok URLs are temporary and change every time you restart!

---

### Option 4: Vercel (Serverless)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Create `vercel.json`** (already created for you below)

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow prompts** and get your URL

---

## 📝 Files Created for Deployment

### 1. `Procfile` (for Railway/Render)
```
web: uvicorn backend.main:app --host 0.0.0.0 --port $PORT
```

### 2. `runtime.txt` (for Railway/Render)
```
python-3.11
```

### 3. `vercel.json` (for Vercel)
```json
{
  "builds": [
    {
      "src": "backend/main.py",
      "use": "@vercel/python"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "backend/main.py"
    }
  ]
}
```

---

## 🔧 Update Lovable Frontend

Once you have your deployed backend URL, update your Lovable app:

### Option A: Environment Variables (Recommended)
1. Go to Lovable project settings
2. Add environment variable:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-deployed-backend.com`

### Option B: Update Code Directly
In your Lovable app, update the API base URL in your API client:

```typescript
const API_BASE_URL = 'https://your-deployed-backend.com';
```

---

## 🧪 Test the Connection

After deployment, test your API:

1. **Test Health Endpoint**:
   ```bash
   curl https://your-deployed-backend.com/
   ```
   
   Expected response:
   ```json
   {
     "message": "Antigravity is connected and serving Saksham API.",
     "target": "khushiteachergapevalution.lovable.app",
     "status": "online",
     "docs": "/docs"
   }
   ```

2. **Test API Docs**:
   Visit: `https://your-deployed-backend.com/docs`

3. **Test from Lovable**:
   Open browser console on your Lovable app and run:
   ```javascript
   fetch('https://your-deployed-backend.com/')
     .then(r => r.json())
     .then(console.log)
   ```

---

## 🔐 Important: CORS Configuration

Your backend is already configured to accept requests from:
- ✅ `https://khushiteachergapevalution.lovable.app`
- ✅ `http://localhost:5173` (local development)
- ✅ `http://localhost:3000` (local development)

If you change your Lovable app URL, update `backend/main.py`:

```python
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://khushiteachergapevalution.lovable.app",
    "https://your-new-lovable-url.app",  # Add new URL here
]
```

---

## 📊 Current Backend Endpoints

Your API provides these endpoints:

### Public
- `GET /` - Health check
- `GET /docs` - API documentation

### Principal
- `GET /principal/teachers` - List all teachers
- `GET /principal/overview` - Dashboard overview

### Teacher
- `GET /teacher/overview` - Dashboard overview
- `GET /teacher/performance` - Performance metrics
- `GET /teacher/students` - List of students

### Student
- `GET /student/overview` - Dashboard overview
- `GET /student/progress` - Progress tracking

---

## 🎯 Quick Start (Recommended Path)

### For Quick Testing (5 minutes):
1. Download and install ngrok
2. Run: `ngrok http 8000`
3. Copy the ngrok URL
4. Update your Lovable app with this URL
5. Test immediately!

### For Production (15-30 minutes):
1. Sign up for Railway (free)
2. Install Railway CLI: `npm install -g @railway/cli`
3. Run: `railway login`
4. Run: `railway init`
5. Run: `railway up`
6. Get URL: `railway domain`
7. Update Lovable app with Railway URL
8. Done! Your backend is live 24/7

---

## 🆘 Troubleshooting

### Backend not accessible from Lovable
- ✅ Check CORS configuration includes your Lovable URL
- ✅ Verify backend is deployed and running
- ✅ Test backend URL directly in browser
- ✅ Check browser console for CORS errors

### 502 Bad Gateway
- ✅ Backend might be starting up (wait 1-2 minutes)
- ✅ Check deployment logs
- ✅ Verify `requirements.txt` is correct

### Module Not Found Errors
- ✅ Ensure `__init__.py` exists in backend folder
- ✅ Check deployment build logs
- ✅ Verify Python version (3.11 recommended)

---

## 📞 Need Help?

1. Check deployment logs on your hosting platform
2. Test backend URL directly: `https://your-url.com/docs`
3. Check browser console for errors
4. Verify CORS configuration

---

**Status**: ✅ Backend is running locally and ready to deploy!

**Next Step**: Choose a deployment option above and follow the steps.

**Estimated Time**: 5-30 minutes depending on chosen method.
