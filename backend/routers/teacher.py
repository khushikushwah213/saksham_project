from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from typing import List, Dict, Any
from datetime import datetime
import random
import logging

from ..models import (
    TeacherStats, UploadItem, User, Role, 
    PerformanceMetrics, LineChartData, BarChartData, PieChartData,
    TeacherScorecard, ScoreMetric, ScoreDetails, GapEvaluation, GapItem
)
from ..auth import require_role

router = APIRouter(prefix="/teacher", tags=["teacher"])

from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from typing import List, Dict, Any
from datetime import datetime
import random
import logging

from ..models import (
    TeacherStats, UploadItem, User, Role, 
    PerformanceMetrics, LineChartData, BarChartData, PieChartData,
    TeacherScorecard, ScoreMetric, ScoreDetails, GapEvaluation, GapItem
)
from ..auth import require_role
from ..db import db

router = APIRouter(prefix="/teacher", tags=["teacher"])

logger = logging.getLogger(__name__)

def generate_analysis_from_filename(filename: str) -> Dict[str, Any]:
    """
    Simulates AI analysis based on the filename/content.
    In a real system, this would trigger an ML pipeline.
    Here, it generates unique-looking data seeded by the filename so it's consistent.
    """
    # Use filename hash to seed random for consistency (so same file = same result)
    seed_val = sum(ord(c) for c in filename)
    rng = random.Random(seed_val)
    
    # Generate random scores based on "video quality" (simulated)
    base_score = rng.randint(60, 95)
    
    analysis = {
        "scorecard": TeacherScorecard(
            trend_val=rng.randint(-5, 10),
            metrics=[
                ScoreMetric(label='Expression Score', value=min(100, base_score + rng.randint(-5, 5)), color='bg-primary'),
                ScoreMetric(label='Posture Score', value=min(100, base_score + rng.randint(-10, 5)), color='bg-secondary'),
                ScoreMetric(label='Clarity', value=min(100, base_score + rng.randint(-2, 8)), color='bg-amber'),
                ScoreMetric(label='Engagement Rate', value=min(100, base_score + rng.randint(-15, 5)), color='bg-primary'),
                ScoreMetric(label='Vocabulary Level', value=min(100, base_score + rng.randint(-5, 10)), color='bg-secondary'),
                ScoreMetric(label='Sentiment Positivity', value=min(100, base_score + rng.randint(-8, 8)), color='bg-amber'),
            ],
            details=[
                ScoreDetails(label='Tone Quality', value=rng.choice(['Confident', 'Monotone', 'Energetic', 'Calm']), icon_type='message'),
                ScoreDetails(label='Silence Gaps', value=rng.choice(['Low', 'Medium', 'High']), icon_type='clock'),
                ScoreDetails(label='Interaction Moments', value=str(rng.randint(10, 60)), icon_type='brain'),
            ]
        ),
        "gap_evaluation": GapEvaluation(
            overall_gap_score=max(0, 100 - base_score),
            major_gaps=[
                GapItem(
                    metric="Student Engagement" if base_score < 70 else "Advanced Interaction",
                    observed=base_score - 10,
                    target=90,
                    gap=90 - (base_score - 10),
                    priority="High" if base_score < 70 else "Medium",
                    recommendation="Increase question frequency." if base_score < 70 else "Use more complex case studies."
                ),
                 GapItem(
                    metric="Pacing",
                    observed=base_score - 5,
                    target=85,
                    gap=85 - (base_score - 5),
                    priority="Medium",
                    recommendation="Adjust speaking rate."
                )
            ],
            improvement_plan=[
                f"Month 1: Focus on {rng.choice(['voice modulation', 'body language', 'visual aids'])}.",
                f"Month 2: Implement {rng.choice(['interactive quizzes', 'group discussions', 'storytelling'])}.",
                "Month 3: Review progress with peer feedback."
            ]
        ),
        "performance_metrics": PerformanceMetrics(
            line_data=[
                LineChartData(month='Jan', clarity=rng.randint(60, 80), engagement=rng.randint(50, 75), expression=rng.randint(65, 80)),
                LineChartData(month='Feb', clarity=rng.randint(65, 85), engagement=rng.randint(55, 80), expression=rng.randint(70, 85)),
                LineChartData(month='Mar', clarity=rng.randint(70, 90), engagement=rng.randint(60, 85), expression=rng.randint(75, 90)),
            ],
            bar_data=[
                BarChartData(name='Clarity', value=rng.randint(70, 95)),
                BarChartData(name='Engagement', value=rng.randint(60, 90)),
                BarChartData(name='Posture', value=rng.randint(65, 85)),
                BarChartData(name='Tone', value=rng.randint(75, 95)),
                BarChartData(name='Content', value=rng.randint(80, 98)),
            ],
            pie_data=[
                PieChartData(name='Excellent', value=rng.randint(20, 50)),
                PieChartData(name='Good', value=rng.randint(30, 40)),
                PieChartData(name='Average', value=rng.randint(10, 20)),
                PieChartData(name='Needs Work', value=rng.randint(5, 10)),
            ]
        ),
        "teacher_stats": TeacherStats(
            classes_taught=rng.randint(1, 20),
            students_impacted=rng.randint(20, 500),
            average_rating=round(rng.uniform(3.5, 5.0), 1)
        )
    }
    return analysis

@router.get("/overview", response_model=TeacherStats)
async def get_teacher_overview(user: User = Depends(require_role(Role.TEACHER))):
    analysis = db.get_teacher_analysis(user.username)
    if not analysis:
        return TeacherStats(classes_taught=0, students_impacted=0, average_rating=0.0)
    return analysis["teacher_stats"]

@router.get("/gap-evaluation", response_model=GapEvaluation)
async def get_gap_evaluation(user: User = Depends(require_role(Role.TEACHER))):
    analysis = db.get_teacher_analysis(user.username)
    if not analysis:
        # Return empty/default state if no video analyzed
        return GapEvaluation(
            overall_gap_score=0,
            major_gaps=[],
            improvement_plan=["Upload a teaching video to see your improvement plan."]
        )
    return analysis["gap_evaluation"]

@router.post("/upload", response_model=UploadItem)
async def upload_material(file: UploadFile = File(...), user: User = Depends(require_role(Role.TEACHER))):
    """
    Accepts a real file upload, "analyzes" it (generates data based on file content/name), 
    and updates the session state.
    """
    try:
        # Simulate processing time
        filename = file.filename
        
        # Determine type
        ftype = "video" if filename.endswith(('.mp4', '.mov', '.avi')) else "audio"
        
        new_upload = UploadItem(
            id=len(db.get_teacher_uploads(user.username)) + 1,
            title=filename,
            type=ftype,
            size_mb=15.5, # Placeholder size
            upload_date=datetime.now(),
            status="analyzing"
        )
        
        db.add_upload(user.username, new_upload)
        
        # Trigger "Analysis"
        analysis_result = generate_analysis_from_filename(filename)
        db.set_analysis(user.username, analysis_result)
        
        # Update status to completed
        new_upload.status = "completed"
        
        return new_upload
        
    except Exception as e:
        logger.error(f"Upload failed: {e}")
        raise HTTPException(status_code=500, detail="Upload failed")

@router.get("/uploads", response_model=List[UploadItem])
async def get_uploads(user: User = Depends(require_role(Role.TEACHER))):
    return db.get_teacher_uploads(user.username)

@router.get("/analytics/performance", response_model=PerformanceMetrics)
async def get_performance_metrics(user: User = Depends(require_role(Role.TEACHER))):
    analysis = db.get_teacher_analysis(user.username)
    if not analysis:
        # Return empty charts
        return PerformanceMetrics(line_data=[], bar_data=[], pie_data=[])
    return analysis["performance_metrics"]

@router.get("/scorecard", response_model=TeacherScorecard)
async def get_scorecard(user: User = Depends(require_role(Role.TEACHER))):
    analysis = db.get_teacher_analysis(user.username)
    if not analysis:
        return TeacherScorecard(trend_val=0, metrics=[], details=[])
    return analysis["scorecard"]

@router.get("/training")
async def get_training_modules(user: User = Depends(require_role(Role.TEACHER))):
    # This can remain static or be linked to gaps later
    return [
        {"id": 1, "title": "Modern Pedagogy", "status": "In Progress", "progress": 60},
        {"id": 2, "title": "Digital Classroom Tools", "status": "Completed", "progress": 100},
    ]
