# 🚀 Antigravity ↔ KhushiTeacher Connection Guide

## Overview

This project connects **Antigravity** (your local development environment) to **khushiteachergapevalution.lovable.app** through a FastAPI backend and React frontend.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Lovable App Frontend                     │
│         khushiteachergapevalution.lovable.app              │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      │ HTTP/HTTPS Requests
                      │
┌─────────────────────▼───────────────────────────────────────┐
│              Antigravity Backend (FastAPI)                  │
│                  http://127.0.0.1:8000                      │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Principal   │  │   Teacher    │  │   Student    │     │
│  │   Router     │  │   Router     │  │   Router     │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└──────────────────────────────────────────────────────────────┘
```

## 🔧 Setup Instructions

### 1. Backend Setup

#### Install Dependencies
```bash
cd C:\Users\DELL\.gemini\antigravity\scratch\saksham_project
pip install -r requirements.txt
```

#### Start the Backend Server
```bash
python run.py
```

The backend will start on `http://127.0.0.1:8000`

### 2. Frontend Setup

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Configure Environment
The `.env` file is already configured with:
```env
VITE_API_URL=http://127.0.0.1:8000
VITE_APP_NAME=Saksham Dashboard
VITE_LOVABLE_APP_URL=https://khushiteachergapevalution.lovable.app
```

#### Start the Frontend
```bash
npm run dev
```

## 🧪 Testing the Connection

### Option 1: Automated Test Suite (Recommended)
```bash
python test_connection.py
```

This will run a comprehensive test suite that checks:
- ✅ Backend health
- ✅ CORS configuration
- ✅ All role-based endpoints (Principal, Teacher, Student)
- ✅ Response times
- ✅ Error handling

### Option 2: Manual Testing
```bash
python test_backend.py
```

### Option 3: Browser Testing
1. Start the backend: `python run.py`
2. Open browser: `http://127.0.0.1:8000/docs`
3. Test endpoints using the interactive Swagger UI

### Option 4: Frontend Connection Monitor
Add the `ConnectionMonitor` component to your React app:

```tsx
import { ConnectionMonitor } from '@/components/ConnectionMonitor';

function App() {
  return (
    <div>
      <ConnectionMonitor />
      {/* Your other components */}
    </div>
  );
}
```

## 📡 API Endpoints

### Public Endpoints
- `GET /` - Health check and connection status

### Principal Endpoints
- `GET /principal/teachers` - List all teachers
- `GET /principal/overview` - Principal dashboard overview

### Teacher Endpoints
- `GET /teacher/overview` - Teacher dashboard overview
- `GET /teacher/performance` - Teacher performance metrics
- `GET /teacher/students` - List of students

### Student Endpoints
- `GET /student/overview` - Student dashboard overview
- `GET /student/progress` - Student progress tracking

## 🔐 Authentication

The API uses header-based authentication:
```
X-User-ID: <user_id>
```

Test users:
- Principal: `principal_jane`
- Teacher: `teacher_john`
- Student: `student_alice`

## 🌐 CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:3000` (React default)
- `http://localhost:5173` (Vite default)
- `https://khushiteachergapevalution.lovable.app` (Lovable App)
- `*` (Development wildcard)

## 📚 Using the API Client

The frontend includes a typed API client in `src/lib/api.ts`:

```typescript
import { principalApi, teacherApi, studentApi } from '@/lib/api';

// Example: Fetch principal overview
const response = await principalApi.getOverview('principal_jane');
if (response.data) {
  console.log(response.data);
}

// Example: Fetch teacher performance
const performance = await teacherApi.getPerformance('teacher_john');
if (performance.data) {
  console.log(performance.data);
}

// Example: Check backend health
import { checkBackendHealth } from '@/lib/api';
const isHealthy = await checkBackendHealth();
console.log('Backend healthy:', isHealthy);
```

## 🚨 Troubleshooting

### Backend Not Starting
1. Check if port 8000 is already in use
2. Verify Python dependencies are installed: `pip install -r requirements.txt`
3. Check for import errors in the console

### CORS Errors
1. Ensure backend is running
2. Check that your frontend URL is in the CORS origins list in `backend/main.py`
3. Clear browser cache and try again

### Connection Refused
1. Verify backend is running: `http://127.0.0.1:8000`
2. Check firewall settings
3. Ensure `.env` file has correct `VITE_API_URL`

### Module Not Found Errors
1. Ensure you're in the project root directory
2. Check that `__init__.py` files exist in all package directories
3. Verify `sys.path` includes the project root

## 📊 Connection Status

To verify the connection is working:

1. **Backend Status**: Visit `http://127.0.0.1:8000`
   - Should return: `{"message": "Antigravity is connected and serving Saksham API."}`

2. **API Documentation**: Visit `http://127.0.0.1:8000/docs`
   - Interactive Swagger UI for testing all endpoints

3. **Frontend Connection**: Use the `ConnectionMonitor` component
   - Real-time connection status
   - Response time monitoring
   - Auto-refresh every 30 seconds

## 🎯 Next Steps

1. **Deploy Backend**: Consider deploying to a cloud service (Railway, Render, etc.)
2. **Update Frontend**: Point `VITE_API_URL` to your deployed backend
3. **Add Authentication**: Implement proper JWT or OAuth authentication
4. **Add Database**: Connect to PostgreSQL or MongoDB for persistent data
5. **Add Monitoring**: Implement logging and error tracking

## 📝 Files Created

- `frontend/.env` - Environment configuration
- `frontend/src/lib/api.ts` - API client library
- `frontend/src/components/ConnectionMonitor.tsx` - Connection status component
- `test_connection.py` - Comprehensive connection test suite
- `CONNECTION_GUIDE.md` - This documentation

## 🔗 Useful Links

- Backend API Docs: `http://127.0.0.1:8000/docs`
- Lovable App: `https://khushiteachergapevalution.lovable.app`
- FastAPI Documentation: `https://fastapi.tiangolo.com`
- React Documentation: `https://react.dev`

---

**Status**: ✅ Antigravity is connected to khushiteachergapevalution.lovable.app

Last Updated: 2025-12-20
