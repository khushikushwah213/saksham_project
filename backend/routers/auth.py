from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from ..models import Role, User
from ..db import db

router = APIRouter(prefix="/auth", tags=["Authentication"])

class LoginRequest(BaseModel):
    role: str
    username: Optional[str] = None

class LoginResponse(BaseModel):
    success: bool
    message: str
    user: Optional[User] = None
    token: Optional[str] = None

@router.post("/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    """
    Authenticate user based on role selection.
    In production, this would verify credentials and issue JWT tokens.
    For demo purposes, we auto-assign a user based on role.
    """
    try:
        # Map role to default user
        role_to_user = {
            "principal": "principal_jane",
            "teacher": "teacher_john",
            "student": "student_alice"
        }
        
        if request.role not in role_to_user:
            raise HTTPException(
                status_code=400, 
                detail=f"Invalid role: {request.role}. Must be principal, teacher, or student."
            )
        
        # Get user from fake database
        username = request.username or role_to_user[request.role]
        
        user_data = db.get_user(username)
        if not user_data:
            raise HTTPException(status_code=404, detail="User not found")
        user = User(**user_data)
        
        # In production, generate a real JWT token here
        mock_token = f"mock_token_{user.username}_{user.role.value}"
        
        return LoginResponse(
            success=True,
            message=f"Successfully logged in as {user.role.value}",
            user=user,
            token=mock_token
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/verify")
async def verify_token(token: str):
    """
    Verify authentication token.
    In production, this would validate JWT tokens.
    """
    if not token or not token.startswith("mock_token_"):
        raise HTTPException(status_code=401, detail="Invalid token")
    
    # Extract username from mock token
    parts = token.split("_")
    if len(parts) < 3:
        raise HTTPException(status_code=401, detail="Malformed token")
    
    username = parts[2]
    
    if username == "user": # catch legacy tokens if any
         username = "teacher_john"

    user_data = db.get_user(username)
    if not user_data:
        raise HTTPException(status_code=401, detail="User not found")
    return {
        "valid": True,
        "user": User(**user_data)
    }

@router.post("/logout")
async def logout():
    """
    Logout user.
    In production, this would invalidate the token.
    """
    return {
        "success": True,
        "message": "Successfully logged out"
    }
