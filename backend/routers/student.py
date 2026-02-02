from fastapi import APIRouter, Depends
from typing import List
from ..models import Resource, FeedbackSubmission, User, Role, ResourceType, StudentOverview, Announcement
from ..auth import require_role

router = APIRouter(prefix="/student", tags=["student"])

@router.get("/overview", response_model=StudentOverview)
async def get_student_overview(user: User = Depends(require_role(Role.STUDENT))):
    return StudentOverview(
        attendance=98,
        assignments_pending=2,
        average_grade="A",
        videos_watched=12,
        notes_downloaded=8,
        feedback_given=5,
        questions_asked=15,
        announcements=[
            Announcement(title="Science Fair Registration Open", date="Dec 20", type="event"),
            Announcement(title="Math Quiz Tomorrow", date="Dec 19", type="quiz"),
            Announcement(title="New Study Materials Available", date="Dec 18", type="resource"),
        ]
    )

@router.post("/feedback")
async def submit_feedback(feedback_data: FeedbackSubmission, user: User = Depends(require_role(Role.STUDENT))):
    return {
        "message": "Feedback received successfully", 
        "data": {
            "rating": feedback_data.rating, 
            "feedback_length": len(feedback_data.feedback) if feedback_data.feedback else 0
        }
    }

@router.get("/resources", response_model=List[Resource])
async def get_resources(user: User = Depends(require_role(Role.STUDENT))):
    return [
        Resource(
            id=1, 
            title="Chapter 5: Forces and Motion", 
            type=ResourceType.VIDEO, 
            subject="Science",
            duration="32 min",
            url="http://example.com/video1"
        ),
        Resource(
            id=2, 
            title="Algebra Fundamentals", 
            type=ResourceType.VIDEO, 
            subject="Mathematics",
            duration="28 min",
            url="http://example.com/video2"
        ),
        Resource(
            id=3, 
            title="Grammar Notes - Tenses", 
            type=ResourceType.NOTES, 
            subject="English",
            pages="12 pages",
            url="http://example.com/notes1"
        ),
        Resource(
            id=4, 
            title="Indian Freedom Movement", 
            type=ResourceType.VIDEO, 
            subject="History",
            duration="45 min",
            url="http://example.com/video3"
        ),
        Resource(
            id=5, 
            title="Science Lab Manual", 
            type=ResourceType.NOTES, 
            subject="Science",
            pages="24 pages",
            url="http://example.com/notes2"
        ),
    ]
