"""
FastAPI application entry-point for the
Academic Management System + Student Performance Prediction.
"""

import csv
import logging
import os
import uuid
from contextlib import asynccontextmanager
from datetime import datetime
from typing import Optional

from fastapi import FastAPI, HTTPException, Header, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.schemas import StudentInput, PredictionResponse, HealthResponse
from app.model_loader import load_model
from app.predictor import predict

# ---------------------------------------------------------------------------
# Logging
# ---------------------------------------------------------------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
)
logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# In-memory data stores
# ---------------------------------------------------------------------------
students_db: list[dict] = []
events_db: list[dict] = []
clubs_db: list[dict] = []
announcements_db: list[dict] = []
study_materials_db: list[dict] = []
library_db: dict = {"borrowed": [], "digital": [], "history": []}

FIRST_NAMES_M = ["Arun", "Bharath", "Deepak", "Ganesh", "Hari", "Karthik", "Mohan", "Naveen", "Pranav", "Ravi",
                  "Sanjay", "Vijay", "Ajay", "Dinesh", "Gopal", "Suresh", "Varun", "Rahul", "Arjun", "Dev"]
FIRST_NAMES_F = ["Ananya", "Divya", "Priya", "Kavitha", "Meena", "Nithya", "Swathi", "Lakshmi", "Pooja", "Ramya",
                 "Sneha", "Tanvi", "Uma", "Vani", "Keerthi", "Ishwarya", "Jaya", "Madhavi", "Revathi", "Saranya"]
LAST_NAMES = ["Kumar", "Sharma", "Patel", "Reddy", "Iyer", "Nair", "Gupta", "Singh", "Raj", "Menon",
              "Verma", "Das", "Pillai", "Rao", "Joshi", "Bhat", "Choudhary", "Pandey", "Mishra", "Agarwal"]
PROGRAMS = ["B.Tech Computer Science", "B.Tech Electronics", "B.Tech Mechanical",
            "B.Tech Civil", "B.Tech IT", "B.Sc Mathematics", "B.Sc Physics",
            "BBA", "B.Com", "B.Tech AI & ML"]


def load_students_from_csv():
    """Load student data from CSV and create structured student records."""
    csv_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "merged_students.csv")
    if not os.path.exists(csv_path):
        logger.warning("CSV file not found at %s", csv_path)
        return

    with open(csv_path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        rows = list(reader)

    logger.info("Loaded %d rows from CSV", len(rows))

    for i, row in enumerate(rows):
        sid = f"STU{i + 1:04d}"
        sex = row.get("sex", "M").strip()
        age = int(row.get("age", 18))
        school = row.get("school", "GP").strip()

        # Generate a name from our name pools
        if sex == "F":
            first = FIRST_NAMES_F[i % len(FIRST_NAMES_F)]
        else:
            first = FIRST_NAMES_M[i % len(FIRST_NAMES_M)]
        last = LAST_NAMES[i % len(LAST_NAMES)]
        name = f"{first} {last}"

        program = PROGRAMS[i % len(PROGRAMS)]
        reg_no = f"AX2026{i + 1:04d}"

        # Extract grades
        g1_math = int(row.get("G1_math", 0))
        g2_math = int(row.get("G2_math", 0))
        g3_math = int(row.get("G3_math", 0))
        g1_por = int(row.get("G1_por", 0))
        g2_por = int(row.get("G2_por", 0))
        g3_por = int(row.get("G3_por", 0))

        student = {
            "id": sid,
            "name": name,
            "reg_no": reg_no,
            "age": age,
            "sex": sex,
            "school": school,
            "program": program,
            "address": row.get("address", "U").strip(),
            "g1_math": g1_math,
            "g2_math": g2_math,
            "g3_math": g3_math,
            "g1_por": g1_por,
            "g2_por": g2_por,
            "g3_por": g3_por,
            "absences_math": int(row.get("absences_math", 0)),
            "absences_por": int(row.get("absences_por", 0)),
            "health": int(row.get("health_math", 3)),
            "activities": row.get("activities_math", "no").strip(),
            "hall": f"Block {'A' if i % 3 == 0 else 'B' if i % 3 == 1 else 'C'}, Desk {(i % 50) + 1}",
        }
        students_db.append(student)

    logger.info("✅ Loaded %d students into memory", len(students_db))


def seed_events():
    """Seed some initial calendar events."""
    now = datetime.now()
    events_db.extend([
        {"id": str(uuid.uuid4()), "title": "End Semester Examination", "date": 15, "month": now.month, "year": now.year, "type": "exam", "created_by": "admin"},
        {"id": str(uuid.uuid4()), "title": "Tech Symposium 2026", "date": 20, "month": now.month, "year": now.year, "type": "event", "created_by": "admin"},
        {"id": str(uuid.uuid4()), "title": "Mid-Term Results Declaration", "date": 8, "month": now.month, "year": now.year, "type": "exam", "created_by": "admin"},
        {"id": str(uuid.uuid4()), "title": "Cultural Fest - AcademX", "date": 25, "month": now.month, "year": now.year, "type": "event", "created_by": "admin"},
        {"id": str(uuid.uuid4()), "title": "Sports Day", "date": 12, "month": now.month + 1 if now.month < 12 else 1, "year": now.year if now.month < 12 else now.year + 1, "type": "event", "created_by": "admin"},
        {"id": str(uuid.uuid4()), "title": "Final Exam Begins", "date": 5, "month": now.month + 1 if now.month < 12 else 1, "year": now.year if now.month < 12 else now.year + 1, "type": "exam", "created_by": "admin"},
    ])


# ---------------------------------------------------------------------------
# Lifespan – load model + CSV at startup
# ---------------------------------------------------------------------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load the ML model and CSV data at startup."""
    logger.info("🚀 Starting up – loading model …")
    try:
        load_model()
        logger.info("✅ Model loaded successfully")
    except FileNotFoundError as exc:
        logger.error("❌ %s", exc)

    load_students_from_csv()
    seed_events()
    seed_announcements()
    seed_study_materials()
    seed_library()
    yield
    logger.info("🛑 Shutting down …")


# ---------------------------------------------------------------------------
# FastAPI app
# ---------------------------------------------------------------------------
app = FastAPI(
    title="Academic Management System API",
    description="Full academic management system with student CRUD, calendar events, club management, and ML-based grade prediction.",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Pydantic Models
# ---------------------------------------------------------------------------
class EventCreate(BaseModel):
    title: str
    date: int
    month: int
    year: int
    type: str = "event"


class StudentCreate(BaseModel):
    name: str
    reg_no: str
    age: int = 18
    sex: str = "M"
    program: str = "B.Tech Computer Science"
    school: str = "GP"
    address: str = "U"
    g1_math: int = 0
    g2_math: int = 0
    g3_math: int = 0
    g1_por: int = 0
    g2_por: int = 0
    g3_por: int = 0
    hall: str = "Block A, Desk 1"


class StudentUpdate(BaseModel):
    name: Optional[str] = None
    reg_no: Optional[str] = None
    age: Optional[int] = None
    sex: Optional[str] = None
    program: Optional[str] = None
    school: Optional[str] = None
    address: Optional[str] = None
    g1_math: Optional[int] = None
    g2_math: Optional[int] = None
    g3_math: Optional[int] = None
    g1_por: Optional[int] = None
    g2_por: Optional[int] = None
    g3_por: Optional[int] = None
    hall: Optional[str] = None


class ClubApply(BaseModel):
    student_id: str
    student_name: str
    club_name: str


# ---------------------------------------------------------------------------
# Health
# ---------------------------------------------------------------------------
@app.get("/health", response_model=HealthResponse, tags=["Health"])
async def health_check():
    """Returns the current status of the API."""
    return HealthResponse(status="running")


# ---------------------------------------------------------------------------
# ML Prediction (preserved from original)
# ---------------------------------------------------------------------------
@app.post("/predict", response_model=PredictionResponse, tags=["Prediction"])
async def predict_grades(student: StudentInput):
    """Predict student grades using ML model."""
    try:
        result = predict(student)
        return result
    except FileNotFoundError as exc:
        logger.error("Model not loaded: %s", exc)
        raise HTTPException(status_code=503, detail="Model is not available.")
    except Exception as exc:
        logger.exception("Unexpected error during prediction")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(exc)}")


# ---------------------------------------------------------------------------
# Student APIs
# ---------------------------------------------------------------------------
@app.get("/students", tags=["Students"])
async def get_students():
    """Return all students."""
    return students_db


@app.get("/students/{student_id}", tags=["Students"])
async def get_student(student_id: str):
    """Return a single student by ID."""
    for s in students_db:
        if s["id"] == student_id:
            return s
    raise HTTPException(status_code=404, detail="Student not found")


# ---------------------------------------------------------------------------
# Attendance APIs
# ---------------------------------------------------------------------------
@app.get("/attendance", tags=["Attendance"])
async def get_attendance():
    """Return attendance summary and records.
    
    total_present / total_absent count the NUMBER OF STUDENTS
    whose attendance percentage is >= 75% or < 75% respectively.
    """
    total_students = len(students_db)
    records = []
    total_present = 0   # students with >= 75% attendance
    total_absent = 0    # students with < 75% attendance
    
    for s in students_db:
        absences = s.get("absences_math", 0)
        total_classes = 40
        present = total_classes - absences
        percentage = (present / total_classes) * 100 if total_classes > 0 else 0
        
        if percentage >= 75:
            total_present += 1
        else:
            total_absent += 1
        
        records.append({
            "id": s["id"],
            "name": s["name"],
            "department": s["program"],
            "present_count": present,
            "absent_count": absences,
            "total_classes": total_classes,
            "percentage": round(percentage, 1)
        })
        
    return {
        "total_students": total_students,
        "total_present": total_present,
        "total_absent": total_absent,
        "records": records
    }


class AttendanceUpdate(BaseModel):
    status: str  # "present" or "absent"


@app.put("/attendance/{student_id}", tags=["Attendance"])
async def update_attendance(student_id: str, update: AttendanceUpdate, role: str = Header(default="student")):
    """Mark a student present or absent. Faculty/Admin only.
    
    - absent  → increment absences_math by 1
    - present → decrement absences_math by 1 (min 0)
    """
    if role not in ("faculty", "admin"):
        raise HTTPException(status_code=403, detail="Only faculty or admin can update attendance")
    
    if update.status not in ("present", "absent"):
        raise HTTPException(status_code=400, detail="Status must be 'present' or 'absent'")
    
    for i, s in enumerate(students_db):
        if s["id"] == student_id:
            if update.status == "absent":
                students_db[i]["absences_math"] = s.get("absences_math", 0) + 1
            else:
                # Mark present → undo one absence if any
                students_db[i]["absences_math"] = max(0, s.get("absences_math", 0) - 1)
            
            total_classes = 40
            absences = students_db[i]["absences_math"]
            present_count = total_classes - absences
            percentage = round((present_count / total_classes) * 100, 1) if total_classes > 0 else 0
            
            return {
                "id": students_db[i]["id"],
                "name": students_db[i]["name"],
                "department": students_db[i]["program"],
                "absences": absences,
                "present_count": present_count,
                "total_classes": total_classes,
                "percentage": percentage,
                "message": f"Attendance updated: {update.status}"
            }
    
    raise HTTPException(status_code=404, detail="Student not found")


# ---------------------------------------------------------------------------
# Hall Ticket
# ---------------------------------------------------------------------------
@app.get("/hallticket/{student_id}", tags=["Hall Ticket"])
async def get_hallticket(student_id: str):
    """Return hall ticket data for a student."""
    for s in students_db:
        if s["id"] == student_id:
            return {
                "name": s["name"],
                "regNo": s["reg_no"],
                "program": s["program"],
                "issueDate": datetime.now().strftime("%b %d, %Y"),
                "hall": s["hall"],
                "studentId": s["id"],
            }
    raise HTTPException(status_code=404, detail="Student not found")


# ---------------------------------------------------------------------------
# Calendar Events
# ---------------------------------------------------------------------------
@app.get("/events", tags=["Events"])
async def get_events(month: Optional[int] = None, year: Optional[int] = None):
    """Return events, optionally filtered by month and year."""
    if month is not None and year is not None:
        return [e for e in events_db if e["month"] == month and e["year"] == year]
    return events_db


@app.post("/events", tags=["Events"])
async def create_event(event: EventCreate, role: str = Header(default="student")):
    """Create a new calendar event (admin only)."""
    if role != "admin":
        raise HTTPException(status_code=403, detail="Only admin can create events")

    new_event = {
        "id": str(uuid.uuid4()),
        "title": event.title,
        "date": event.date,
        "month": event.month,
        "year": event.year,
        "type": event.type,
        "created_by": "admin",
    }
    events_db.append(new_event)
    return new_event


# ---------------------------------------------------------------------------
# Admin CRUD
# ---------------------------------------------------------------------------
@app.get("/admin/students", tags=["Admin"])
async def admin_get_students(search: Optional[str] = None):
    """Return all students with optional search."""
    if search:
        search_lower = search.lower()
        return [s for s in students_db if
                search_lower in s["name"].lower() or
                search_lower in s["reg_no"].lower() or
                search_lower in s["id"].lower() or
                search_lower in s["program"].lower()]
    return students_db


@app.post("/admin/students", tags=["Admin"])
async def admin_create_student(student: StudentCreate):
    """Create a new student."""
    new_id = f"STU{len(students_db) + 1:04d}"
    new_student = {
        "id": new_id,
        "name": student.name,
        "reg_no": student.reg_no,
        "age": student.age,
        "sex": student.sex,
        "school": student.school,
        "program": student.program,
        "address": student.address,
        "g1_math": student.g1_math,
        "g2_math": student.g2_math,
        "g3_math": student.g3_math,
        "g1_por": student.g1_por,
        "g2_por": student.g2_por,
        "g3_por": student.g3_por,
        "absences_math": 0,
        "absences_por": 0,
        "health": 3,
        "activities": "no",
        "hall": student.hall,
    }
    students_db.append(new_student)
    return new_student


@app.put("/admin/students/{student_id}", tags=["Admin"])
async def admin_update_student(student_id: str, updates: StudentUpdate):
    """Update a student."""
    for i, s in enumerate(students_db):
        if s["id"] == student_id:
            update_data = updates.model_dump(exclude_none=True)
            students_db[i].update(update_data)
            return students_db[i]
    raise HTTPException(status_code=404, detail="Student not found")


@app.delete("/admin/students/{student_id}", tags=["Admin"])
async def admin_delete_student(student_id: str):
    """Delete a student."""
    for i, s in enumerate(students_db):
        if s["id"] == student_id:
            deleted = students_db.pop(i)
            return {"message": "Student deleted", "student": deleted}
    raise HTTPException(status_code=404, detail="Student not found")


# ---------------------------------------------------------------------------
# Club APIs
# ---------------------------------------------------------------------------
@app.post("/clubs/apply", tags=["Clubs"])
async def club_apply(application: ClubApply):
    """Student applies for a club."""
    # Check for duplicate application
    for c in clubs_db:
        if c["student_id"] == application.student_id and c["club_name"] == application.club_name:
            raise HTTPException(status_code=400, detail="Already applied to this club")

    new_app = {
        "id": str(uuid.uuid4()),
        "student_id": application.student_id,
        "student_name": application.student_name,
        "club_name": application.club_name,
        "status": "pending",
        "applied_at": datetime.now().isoformat(),
    }
    clubs_db.append(new_app)
    return new_app


@app.get("/clubs/{student_id}", tags=["Clubs"])
async def get_student_clubs(student_id: str):
    """Get club applications for a student."""
    return [c for c in clubs_db if c["student_id"] == student_id]


@app.get("/admin/clubs", tags=["Clubs"])
async def admin_get_clubs():
    """Get all club applications (admin)."""
    return clubs_db


@app.put("/admin/clubs/{club_id}/approve", tags=["Clubs"])
async def admin_approve_club(club_id: str):
    """Approve a club application."""
    for i, c in enumerate(clubs_db):
        if c["id"] == club_id:
            clubs_db[i]["status"] = "approved"
            return clubs_db[i]
    raise HTTPException(status_code=404, detail="Club application not found")


@app.put("/admin/clubs/{club_id}/reject", tags=["Clubs"])
async def admin_reject_club(club_id: str):
    """Reject a club application."""
    for i, c in enumerate(clubs_db):
        if c["id"] == club_id:
            clubs_db[i]["status"] = "rejected"
            return clubs_db[i]
    raise HTTPException(status_code=404, detail="Club application not found")


# ---------------------------------------------------------------------------
# Announcements APIs
# ---------------------------------------------------------------------------
class AnnouncementCreate(BaseModel):
    title: str
    message: str
    category: str = "general"  # general, exam, event, urgent
    department: str = "All"


def seed_announcements():
    """Seed some initial announcements."""
    now = datetime.now()
    announcements_db.extend([
        {
            "id": str(uuid.uuid4()),
            "title": "End Semester Examination Schedule Released",
            "message": "The end semester examination for all departments will commence from March 15, 2026. Students are requested to download their hall tickets from the portal. Ensure all fee dues are cleared before the examination date.",
            "category": "exam",
            "department": "All",
            "posted_by": "Dr. Rajesh Kumar",
            "role": "faculty",
            "created_at": (now.replace(day=max(1, now.day - 2))).isoformat(),
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Tech Symposium 2026 — Registration Open",
            "message": "AcademX Tech Symposium 2026 is scheduled for March 20. All students are encouraged to participate in hackathons, paper presentations, and coding challenges. Register through the Events portal before March 10.",
            "category": "event",
            "department": "All",
            "posted_by": "Prof. Ananya Iyer",
            "role": "faculty",
            "created_at": (now.replace(day=max(1, now.day - 1))).isoformat(),
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Library Book Return Deadline",
            "message": "All borrowed library books must be returned by March 12, 2026. Failure to return will result in a fine of Rs.10 per day per book. Contact the librarian for any queries.",
            "category": "general",
            "department": "All",
            "posted_by": "Admin Office",
            "role": "admin",
            "created_at": now.isoformat(),
        },
    ])


@app.get("/announcements", tags=["Announcements"])
async def get_announcements():
    """Return all announcements, newest first."""
    return sorted(announcements_db, key=lambda a: a["created_at"], reverse=True)


@app.post("/announcements", tags=["Announcements"])
async def create_announcement(announcement: AnnouncementCreate, role: str = Header(default="student")):
    """Create a new announcement. Faculty/Admin only."""
    if role not in ("faculty", "admin"):
        raise HTTPException(status_code=403, detail="Only faculty or admin can post announcements")

    new_announcement = {
        "id": str(uuid.uuid4()),
        "title": announcement.title,
        "message": announcement.message,
        "category": announcement.category,
        "department": announcement.department,
        "posted_by": "Faculty" if role == "faculty" else "Admin",
        "role": role,
        "created_at": datetime.now().isoformat(),
    }
    announcements_db.append(new_announcement)
    return new_announcement


@app.delete("/announcements/{announcement_id}", tags=["Announcements"])
async def delete_announcement(announcement_id: str, role: str = Header(default="student")):
    """Delete an announcement. Faculty/Admin only."""
    if role not in ("faculty", "admin"):
        raise HTTPException(status_code=403, detail="Only faculty or admin can delete announcements")
    for i, a in enumerate(announcements_db):
        if a["id"] == announcement_id:
            deleted = announcements_db.pop(i)
            return {"message": "Announcement deleted", "announcement": deleted}
    raise HTTPException(status_code=404, detail="Announcement not found")


# ---------------------------------------------------------------------------
# Study Materials APIs
# ---------------------------------------------------------------------------
class StudyMaterialCreate(BaseModel):
    title: str
    subject: str
    description: str = ""
    department: str = "All"
    file_type: str = "PDF"  # PDF, PPT, DOC, VIDEO, LINK
    file_url: str = ""  # URL or placeholder
    content_preview: str = ""  # brief text preview


def seed_study_materials():
    """Seed sample study materials."""
    study_materials_db.extend([
        {
            "id": str(uuid.uuid4()),
            "title": "Data Structures — Complete Notes",
            "subject": "Data Structures & Algorithms",
            "description": "Comprehensive notes covering arrays, linked lists, trees, graphs, sorting algorithms, and complexity analysis. Includes solved examples.",
            "department": "B.Tech Computer Science",
            "file_type": "PDF",
            "file_url": "/materials/ds_notes.pdf",
            "content_preview": "Chapter 1: Introduction to Data Structures\nChapter 2: Arrays and Strings\nChapter 3: Linked Lists\nChapter 4: Stacks and Queues\nChapter 5: Trees and Binary Trees\nChapter 6: Graphs and Traversals\nChapter 7: Sorting Algorithms\nChapter 8: Hashing",
            "uploaded_by": "Dr. Rajesh Kumar",
            "created_at": datetime.now().isoformat(),
            "file_size": "4.2 MB",
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Machine Learning — Lecture Slides (Unit 1-3)",
            "subject": "Machine Learning",
            "description": "Lecture slides covering supervised learning, regression, classification, decision trees, SVM, and ensemble methods.",
            "department": "B.Tech Computer Science",
            "file_type": "PPT",
            "file_url": "/materials/ml_slides.pptx",
            "content_preview": "Unit 1: Introduction to ML\nUnit 2: Regression Models\nUnit 3: Classification Algorithms",
            "uploaded_by": "Prof. Ananya Iyer",
            "created_at": datetime.now().isoformat(),
            "file_size": "12.8 MB",
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Engineering Mathematics — Formula Sheet",
            "subject": "Engineering Mathematics",
            "description": "Quick reference formula sheet for calculus, linear algebra, differential equations, and probability. Perfect for exam revision.",
            "department": "All",
            "file_type": "PDF",
            "file_url": "/materials/math_formulas.pdf",
            "content_preview": "Section A: Differential Calculus\nSection B: Integral Calculus\nSection C: Linear Algebra\nSection D: Differential Equations\nSection E: Probability & Statistics",
            "uploaded_by": "Dr. Priya Nair",
            "created_at": datetime.now().isoformat(),
            "file_size": "1.5 MB",
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Database Management Systems — Lab Manual",
            "subject": "Database Systems",
            "description": "Lab manual with SQL exercises, ER diagrams, normalization problems, and PL/SQL programming assignments.",
            "department": "B.Tech Computer Science",
            "file_type": "DOC",
            "file_url": "/materials/dbms_lab.docx",
            "content_preview": "Lab 1: SQL DDL & DML Commands\nLab 2: Joins and Subqueries\nLab 3: ER Modeling\nLab 4: Normalization\nLab 5: PL/SQL Basics\nLab 6: Triggers and Cursors",
            "uploaded_by": "Dr. Rajesh Kumar",
            "created_at": datetime.now().isoformat(),
            "file_size": "3.1 MB",
        },
    ])


@app.get("/study-materials", tags=["Study Materials"])
async def get_study_materials():
    """Return all study materials, newest first."""
    return sorted(study_materials_db, key=lambda m: m["created_at"], reverse=True)


@app.post("/study-materials", tags=["Study Materials"])
async def create_study_material(material: StudyMaterialCreate, role: str = Header(default="student")):
    """Upload a new study material. Faculty/Admin only."""
    if role not in ("faculty", "admin"):
        raise HTTPException(status_code=403, detail="Only faculty or admin can upload materials")

    new_material = {
        "id": str(uuid.uuid4()),
        "title": material.title,
        "subject": material.subject,
        "description": material.description,
        "department": material.department,
        "file_type": material.file_type,
        "file_url": material.file_url or f"/materials/{material.title.lower().replace(' ', '_')}.{material.file_type.lower()}",
        "content_preview": material.content_preview,
        "uploaded_by": "Faculty" if role == "faculty" else "Admin",
        "created_at": datetime.now().isoformat(),
        "file_size": "N/A",
    }
    study_materials_db.append(new_material)
    return new_material


@app.delete("/study-materials/{material_id}", tags=["Study Materials"])
async def delete_study_material(material_id: str, role: str = Header(default="student")):
    """Delete a study material. Faculty/Admin only."""
    if role not in ("faculty", "admin"):
        raise HTTPException(status_code=403, detail="Only faculty or admin can delete materials")
    for i, m in enumerate(study_materials_db):
        if m["id"] == material_id:
            deleted = study_materials_db.pop(i)
            return {"message": "Material deleted", "material": deleted}
    raise HTTPException(status_code=404, detail="Study material not found")


# ---------------------------------------------------------------------------
# Library APIs
# ---------------------------------------------------------------------------
def seed_library():
    """Seed library with borrowed books, digital catalog, and history."""
    from datetime import timedelta
    now = datetime.now()

    library_db["borrowed"] = [
        {
            "id": str(uuid.uuid4()),
            "title": "Introduction to Algorithms",
            "author": "Thomas H. Cormen",
            "isbn": "978-0262033848",
            "category": "Computer Science",
            "borrowed_date": (now - timedelta(days=25)).strftime("%Y-%m-%d"),
            "due_date": (now - timedelta(days=4)).strftime("%Y-%m-%d"),
            "cost": 850,
            "status": "overdue",
            "fine_per_day": 10,
            "cover": "https://m.media-amazon.com/images/I/41SNoh5ZhOL._SX258_BO1,204,203,200_.jpg",
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Clean Code",
            "author": "Robert C. Martin",
            "isbn": "978-0132350884",
            "category": "Software Engineering",
            "borrowed_date": (now - timedelta(days=10)).strftime("%Y-%m-%d"),
            "due_date": (now + timedelta(days=11)).strftime("%Y-%m-%d"),
            "cost": 620,
            "status": "active",
            "fine_per_day": 10,
            "cover": "https://m.media-amazon.com/images/I/41xShlnTZTL._SX376_BO1,204,203,200_.jpg",
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Engineering Mathematics",
            "author": "B.S. Grewal",
            "isbn": "978-8174091956",
            "category": "Mathematics",
            "borrowed_date": (now - timedelta(days=18)).strftime("%Y-%m-%d"),
            "due_date": (now + timedelta(days=3)).strftime("%Y-%m-%d"),
            "cost": 495,
            "status": "active",
            "fine_per_day": 10,
            "cover": "https://m.media-amazon.com/images/I/51Kf4gF2-hL._SX342_SY445_.jpg",
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Database System Concepts",
            "author": "Abraham Silberschatz",
            "isbn": "978-0078022159",
            "category": "Computer Science",
            "borrowed_date": (now - timedelta(days=30)).strftime("%Y-%m-%d"),
            "due_date": (now - timedelta(days=9)).strftime("%Y-%m-%d"),
            "cost": 780,
            "status": "overdue",
            "fine_per_day": 10,
            "cover": "https://m.media-amazon.com/images/I/51YEqWqOBzL._SX385_BO1,204,203,200_.jpg",
        },
    ]

    library_db["digital"] = [
        {
            "id": str(uuid.uuid4()),
            "title": "Python Crash Course",
            "author": "Eric Matthes",
            "category": "Programming",
            "purchased_date": "2025-08-15",
            "format": "PDF",
            "pages": 544,
            "content_preview": "Part I: Basics\nChapter 1: Getting Started\nChapter 2: Variables and Simple Data Types\nChapter 3: Introducing Lists\nChapter 4: Working with Lists\nChapter 5: if Statements\nChapter 6: Dictionaries\n\nPart II: Projects\nChapter 12: A Ship that Fires Bullets\nChapter 15: Generating Data\nChapter 18: Getting Started with Django",
            "cover": "https://m.media-amazon.com/images/I/51Fkt2ej8GL._SX379_BO1,204,203,200_.jpg",
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Artificial Intelligence: A Modern Approach",
            "author": "Stuart Russell & Peter Norvig",
            "category": "AI/ML",
            "purchased_date": "2025-09-20",
            "format": "PDF",
            "pages": 1136,
            "content_preview": "Part I: Artificial Intelligence\nChapter 1: Introduction\nChapter 2: Intelligent Agents\n\nPart II: Problem Solving\nChapter 3: Solving Problems by Searching\nChapter 4: Beyond Classical Search\nChapter 5: Adversarial Search\n\nPart III: Knowledge\nChapter 7: Logical Agents\nChapter 8: First-Order Logic",
            "cover": "https://m.media-amazon.com/images/I/51-EhIr-klL._SX400_BO1,204,203,200_.jpg",
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Design Patterns",
            "author": "Gang of Four",
            "category": "Software Engineering",
            "purchased_date": "2025-11-05",
            "format": "EPUB",
            "pages": 416,
            "content_preview": "Chapter 1: Introduction\nChapter 2: A Case Study\nChapter 3: Creational Patterns\n  - Abstract Factory\n  - Builder\n  - Singleton\nChapter 4: Structural Patterns\n  - Adapter\n  - Bridge\n  - Composite\nChapter 5: Behavioral Patterns\n  - Observer\n  - Strategy\n  - Command",
            "cover": "https://m.media-amazon.com/images/I/51szD9HC9pL._SX395_BO1,204,203,200_.jpg",
        },
    ]

    library_db["history"] = [
        {"title": "Computer Networks", "author": "Andrew Tanenbaum", "borrowed": "2025-06-10", "returned": "2025-07-05", "fine": 0, "status": "returned"},
        {"title": "Operating System Concepts", "author": "Silberschatz", "borrowed": "2025-07-20", "returned": "2025-08-25", "fine": 50, "status": "returned_late"},
        {"title": "Discrete Mathematics", "author": "Kenneth Rosen", "borrowed": "2025-09-01", "returned": "2025-09-18", "fine": 0, "status": "returned"},
        {"title": "Digital Logic Design", "author": "Morris Mano", "borrowed": "2025-10-10", "returned": "2025-11-15", "fine": 150, "status": "returned_late"},
    ]


@app.get("/library", tags=["Library"])
async def get_library():
    """Return full library data with auto-calculated fines."""
    now = datetime.now()
    total_fine = 0

    for book in library_db["borrowed"]:
        due = datetime.strptime(book["due_date"], "%Y-%m-%d")
        if now > due:
            overdue_days = (now - due).days
            book["status"] = "overdue"
            book["overdue_days"] = overdue_days
            book["fine"] = overdue_days * book["fine_per_day"]
            total_fine += book["fine"]
        else:
            book["status"] = "active"
            book["overdue_days"] = 0
            book["fine"] = 0
            book["days_remaining"] = (due - now).days

    # History fines
    history_fine = sum(h.get("fine", 0) for h in library_db["history"])

    return {
        "borrowed": library_db["borrowed"],
        "digital": library_db["digital"],
        "history": library_db["history"],
        "summary": {
            "total_borrowed": len(library_db["borrowed"]),
            "overdue_count": len([b for b in library_db["borrowed"] if b["status"] == "overdue"]),
            "digital_count": len(library_db["digital"]),
            "current_fine": total_fine,
            "history_fine": history_fine,
            "total_fine": total_fine + history_fine,
        }
    }


@app.put("/library/return/{book_id}", tags=["Library"])
async def return_book(book_id: str):
    """Return a borrowed book."""
    now = datetime.now()
    for i, book in enumerate(library_db["borrowed"]):
        if book["id"] == book_id:
            due = datetime.strptime(book["due_date"], "%Y-%m-%d")
            overdue_days = max(0, (now - due).days)
            fine = overdue_days * book["fine_per_day"]

            library_db["history"].append({
                "title": book["title"],
                "author": book["author"],
                "borrowed": book["borrowed_date"],
                "returned": now.strftime("%Y-%m-%d"),
                "fine": fine,
                "status": "returned_late" if fine > 0 else "returned",
            })
            library_db["borrowed"].pop(i)
            return {"message": f"Book returned. Fine: Rs.{fine}", "fine": fine}
    raise HTTPException(status_code=404, detail="Book not found")
