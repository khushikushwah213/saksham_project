import sys
import os

# --- Path Setup (Fixes "Module not found") ---
# This ensures that 'backend' can be imported even if you run this file directly
current_dir = os.path.dirname(os.path.abspath(__file__))
parent_dir = os.path.dirname(current_dir)
if parent_dir not in sys.path:
    sys.path.insert(0, parent_dir)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from .routers import principal, teacher, student, auth, roadmap

app = FastAPI(title="Saksham API", description="Backend for Saksham Dashboard")

# Mount static files
static_path = os.path.join(current_dir, "static")
if os.path.exists(static_path):
    app.mount("/static", StaticFiles(directory=static_path), name="static")

# CORS is crucial for frontend communication
origins = [
    "http://localhost:3000",
    "http://localhost:5173", # Vite default
    "https://khushiteachergapevalution.lovable.app", # Lovable App
    "*" # For development ease
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(principal.router)
app.include_router(teacher.router)
app.include_router(student.router)
app.include_router(roadmap.router)

@app.get("/")
async def root():
    return {
        "message": "Antigravity is connected and serving Saksham API.",
        "target": "khushiteachergapevalution.lovable.app",
        "status": "online",
        "docs": "/docs",
        "test_page": "/test"
    }

@app.get("/test")
async def test_page():
    """Serve the connection test page"""
    html_path = os.path.join(current_dir, "static", "index.html")
    if os.path.exists(html_path):
        return FileResponse(html_path)
    return {"error": "Test page not found"}

if __name__ == "__main__":
    import uvicorn
    # Use standard uvicorn execution
    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
