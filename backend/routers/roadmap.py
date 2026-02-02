from fastapi import APIRouter
from typing import List
from ..models import RoadmapItem

router = APIRouter(prefix="/roadmap", tags=["roadmap"])

@router.get("/", response_model=List[RoadmapItem])
async def get_roadmap():
    return [
        {
            "icon": "smile",
            "title": "Emotion AI",
            "description": "Advanced emotional intelligence detecting micro-expressions and teaching enthusiasm",
            "status": "In Development",
            "progress": 75,
        },
        {
            "icon": "cpu",
            "title": "On-Device AI",
            "description": "Privacy-first processing with edge computing for real-time analysis without cloud",
            "status": "Planned",
            "progress": 40,
        },
        {
            "icon": "languages",
            "title": "Multilingual Support",
            "description": "Analysis in Hindi, Tamil, Bengali, Marathi, and 15+ regional languages",
            "status": "In Development",
            "progress": 60,
        },
        {
            "icon": "graduation-cap",
            "title": "Personalized Training",
            "description": "AI-generated improvement plans tailored to each teacher's unique style",
            "status": "In Development",
            "progress": 55,
        },
        {
            "icon": "headset",
            "title": "VR Classroom Simulation",
            "description": "Practice teaching scenarios in immersive virtual environments",
            "status": "Research",
            "progress": 25,
        },
        {
            "icon": "wifi",
            "title": "Real-Time Evaluation",
            "description": "Live feedback during classes with non-intrusive notifications",
            "status": "Planned",
            "progress": 35,
        },
    ]
