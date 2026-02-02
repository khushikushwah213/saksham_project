from typing import List, Optional, Any
from pydantic import BaseModel
from datetime import datetime
from enum import Enum

class Role(str, Enum):
    PRINCIPAL = "principal"
    TEACHER = "teacher"
    STUDENT = "student"

class User(BaseModel):
    id: int
    username: str
    full_name: str
    role: Role

# --- Common / Charts Models ---

class LineChartData(BaseModel):
    month: str
    clarity: int
    engagement: int
    expression: int

class BarChartData(BaseModel):
    name: str
    value: int

class PieChartData(BaseModel):
    name: str
    value: int

class PerformanceMetrics(BaseModel):
    line_data: List[LineChartData]
    bar_data: List[BarChartData]
    pie_data: List[PieChartData]

# --- Principal Models ---

class TeacherSummary(BaseModel):
    id: int
    name: str
    subject: str
    score: int
    trend: int
    classes: str

class SchoolAnalytics(BaseModel):
    total_students: int
    total_teachers: int
    average_attendance: float
    overall_performance: float

class RankingItem(BaseModel):
    rank: int
    teacher_name: str
    subject: str
    score: float
    change: int # +1, -1, 0

class BiasMetric(BaseModel):
    category: str
    score: float
    status: str # 'Neutral', 'Warning', 'Skewed'

class BiasDetection(BaseModel):
    overall_fairness_score: float
    gender_bias: float
    regional_bias: float
    experience_bias: float
    metrics: List[BiasMetric]

# --- Teacher Models ---

class TeacherStats(BaseModel):
    classes_taught: int
    students_impacted: int
    average_rating: float

class ScoreMetric(BaseModel):
    label: str
    value: int
    max: int = 100
    color: str  # e.g., 'bg-primary'

class ScoreDetails(BaseModel):
    label: str
    value: str
    icon_type: str # 'clock', 'message', 'brain' - simple string identifier for frontend mapping

class TeacherScorecard(BaseModel):
    metrics: List[ScoreMetric]
    details: List[ScoreDetails]
    trend_val: int # +8 etc

class UploadItem(BaseModel):
    id: int
    title: str
    type: str  # 'video', 'audio', 'transcript'
    size_mb: Optional[float] = 0.0
    upload_date: datetime
    status: str # 'analyzing', 'completed', 'failed'

# --- Student Models ---

class ResourceType(str, Enum):
    VIDEO = "video"
    NOTES = "notes"

class Resource(BaseModel):
    id: int
    title: str
    type: ResourceType
    subject: str
    duration: Optional[str] = None
    pages: Optional[str] = None
    url: str

class FeedbackSubmission(BaseModel):
    rating: int
    feedback: Optional[str] = None
    teacher_id: Optional[int] = None

class Announcement(BaseModel):
    title: str
    date: str
    type: str # 'event', 'quiz', 'resource'

class StudentOverview(BaseModel):
    attendance: int
    assignments_pending: int
    average_grade: str
    videos_watched: int
    notes_downloaded: int
    feedback_given: int
    questions_asked: int
    announcements: List[Announcement]

# --- Gap Evaluation Models ---

class GapItem(BaseModel):
    metric: str
    observed: int
    target: int
    gap: int
    priority: str # 'High', 'Medium', 'Low'
    recommendation: str

class GapEvaluation(BaseModel):
    overall_gap_score: int
    major_gaps: List[GapItem]
    improvement_plan: List[str]

class RoadmapItem(BaseModel):
    icon: str
    title: str
    description: str
    status: str
    progress: int
