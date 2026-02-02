from fastapi import APIRouter, Depends, Query
from typing import List
from ..models import SchoolAnalytics, TeacherSummary, User, Role, RankingItem, BiasDetection, BiasMetric
from ..auth import require_role
from ..db import db

router = APIRouter(prefix="/principal", tags=["principal"])

@router.get("/overview", response_model=SchoolAnalytics)
async def get_overview(user: User = Depends(require_role(Role.PRINCIPAL))):
    return db.get_school_analytics()

@router.get("/teachers", response_model=List[TeacherSummary])
async def get_teachers(user: User = Depends(require_role(Role.PRINCIPAL))):
    return db.get_all_teachers_summary()

@router.get("/analytics")
async def get_analytics(user: User = Depends(require_role(Role.PRINCIPAL))):
    return {
        "monthly_performance": [85, 87, 88, 90, 89, 91],
        "attendance_trend": [95, 94, 93, 94, 95, 92]
    }

@router.get("/reports")
async def get_reports(user: User = Depends(require_role(Role.PRINCIPAL))):
    return [
        {"id": 1, "name": "Annual Performance Report 2024", "date": "2024-12-01", "type": "PDF"},
        {"id": 2, "name": "Teacher Evaluation Q3", "date": "2024-10-15", "type": "PDF"},
    ]

@router.get("/rankings", response_model=List[RankingItem])
async def get_rankings(user: User = Depends(require_role(Role.PRINCIPAL))):
    return [
        RankingItem(rank=1, teacher_name="John Smith", subject="Mathematics", score=92.5, change=1),
        RankingItem(rank=2, teacher_name="Sarah Jones", subject="Science", score=87.2, change=-1),
        RankingItem(rank=3, teacher_name="Emily Davis", subject="History", score=85.0, change=0),
        RankingItem(rank=4, teacher_name="Mike Brown", subject="English", score=79.8, change=2),
    ]

@router.get("/bias-detection", response_model=BiasDetection)
async def get_bias_detection(user: User = Depends(require_role(Role.PRINCIPAL))):
    return BiasDetection(
        overall_fairness_score=94.5,
        gender_bias=0.02,
        regional_bias=0.01,
        experience_bias=0.03,
        metrics=[
            BiasMetric(category="Gender Neutrality", score=98.0, status="Neutral"),
            BiasMetric(category="Socio-economic Equality", score=92.0, status="Neutral"),
            BiasMetric(category="Regional Dialect Inclusivity", score=95.0, status="Neutral"),
            BiasMetric(category="Age Group Fair Evaluation", score=88.0, status="Warning")
        ]
    )
