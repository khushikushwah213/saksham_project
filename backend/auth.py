from fastapi import Header, HTTPException, Depends
from typing import Optional
from .models import User, Role
from .db import db

async def get_current_user(x_user_id: Optional[str] = Header(None)) -> User:
    """
    Simulates authentication by reading a custom header 'X-User-ID'.
    In a real app, this would verify a JWT token.
    """
    if not x_user_id:
        # Default to a principal for easy testing if no header provided
        user_data = db.get_user("principal_jane")
        if user_data:
            return User(**user_data)
        raise HTTPException(status_code=500, detail="Default user not found")
    
    user_data = db.get_user(x_user_id)
    if not user_data:
        raise HTTPException(status_code=401, detail="Invalid User ID")
    
    return User(**user_data)

def require_role(role: Role):
    def role_checker(user: User = Depends(get_current_user)):
        if user.role != role:
            raise HTTPException(status_code=403, detail=f"Access forbidden: Requires {role.value} role")
        return user
    return role_checker
