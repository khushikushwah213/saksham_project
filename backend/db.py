from datetime import datetime
from typing import Dict, List, Any
import random
from .models import (
    Role, User, UploadItem, TeacherStats, GapEvaluation, 
    PerformanceMetrics, TeacherScorecard, UploadItem,
    ScoreMetric, ScoreDetails, GapItem, LineChartData, 
    BarChartData, PieChartData, Resource, ResourceType,
    StudentOverview, Announcement, SchoolAnalytics,
    TeacherSummary, RankingItem, BiasDetection, BiasMetric
)

# --- Initial Seed Data ---

FAKE_USERS_DB = {
    "principal_jane": {
        "id": 1,
        "username": "principal_jane",
        "full_name": "Jane Doe",
        "role": Role.PRINCIPAL,
    },
    "teacher_john": {
        "id": 2,
        "username": "teacher_john",
        "full_name": "John Smith",
        "role": Role.TEACHER,
    },
    "student_alice": {
        "id": 3,
        "username": "student_alice",
        "full_name": "Alice Wonderland",
        "role": Role.STUDENT,
    },
}

class Database:
    def __init__(self):
        self.users = FAKE_USERS_DB
        self.teacher_data: Dict[str, Any] = {}
        self.student_data: Dict[int, Any] = {}
        self.uploads: List[UploadItem] = []
        
        # Initialize default state for known users to avoid "empty" dashboards on first load
        self._init_teacher_data("teacher_john")
        
    def _init_teacher_data(self, username: str):
        # Initial empty state - ensuring no "pre-defined" analysis exists
        self.teacher_data[username] = {
            "uploads": [],
            "current_analysis": None
        }

    def get_user(self, username: str):
        return self.users.get(username)

    def add_upload(self, username: str, upload: UploadItem):
        if username not in self.teacher_data:
            self._init_teacher_data(username)
        self.teacher_data[username]["uploads"].append(upload)
        # Also store centrally if needed
        self.uploads.append(upload)

    def set_analysis(self, username: str, analysis: Dict[str, Any]):
        if username not in self.teacher_data:
            self._init_teacher_data(username)
        self.teacher_data[username]["current_analysis"] = analysis

    def get_teacher_analysis(self, username: str):
        return self.teacher_data.get(username, {}).get("current_analysis")

    def get_teacher_uploads(self, username: str):
        return self.teacher_data.get(username, {}).get("uploads", [])

    # --- Analytics Aggregation (Dynamic) ---
    def get_school_analytics(self) -> SchoolAnalytics:
        # Calculate dynamically based on registered teachers (mocking others for scale)
        # logic...
        return SchoolAnalytics(
            total_students=1250, # Static for now
            total_teachers=45,   # Static for now
            average_attendance=92.5,
            overall_performance=self._calculate_avg_performance()
        )
    
    def _calculate_avg_performance(self):
        scores = []
        for t_data in self.teacher_data.values():
            if t_data.get("current_analysis"):
                # Approximate overall score from one of the metrics
                metrics = t_data["current_analysis"]["performance_metrics"].pie_data
                # Just a rough heuristic
                scores.append(85) # Simplify
        return 88.3 if not scores else sum(scores) / len(scores)

    def get_all_teachers_summary(self) -> List[TeacherSummary]:
        # Return summary of teachers in DB + some filler to make the list look populated
        summaries = []
        
        # Add our real user
        real_teacher = self.users["teacher_john"]
        analysis = self.get_teacher_analysis("teacher_john")
        score = 0
        if analysis:
             # Extract a score from the analysis
             score = analysis["scorecard"].metrics[0].value # Just picking one
        
        summaries.append(TeacherSummary(
            id=real_teacher["id"],
            name=real_teacher["full_name"],
            subject="Mathematics",
            score=score if score > 0 else 0, # 0 indicates no data yet
            trend=0,
            classes="10A"
        ))
        
        # Add simulated peers so the dashboard isn't empty
        summaries.append(TeacherSummary(id=4, name="Sarah Jones", subject="Science", score=87, trend=-2, classes="9A"))
        summaries.append(TeacherSummary(id=5, name="Mike Brown", subject="English", score=79, trend=3, classes="11C"))
        
        return summaries

# Singleton instance
db = Database()
