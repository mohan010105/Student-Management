"""
Pydantic schemas for request / response validation.

All categorical values are strictly validated with Literal types
to match the UCI Student Performance dataset.
"""

from typing import Literal
from pydantic import BaseModel, Field


class StudentInput(BaseModel):
    """Full student profile accepted by the /predict endpoint."""

    # ── Merge-key demographics ──────────────────────────────────────────
    school: Literal["GP", "MS"] = Field(..., description="Student's school")
    sex: Literal["F", "M"] = Field(..., description="Student's sex")
    age: int = Field(..., ge=15, le=22, description="Student's age (15–22)")
    address: Literal["U", "R"] = Field(..., description="Home address type")
    famsize: Literal["LE3", "GT3"] = Field(..., description="Family size")
    Pstatus: Literal["T", "A"] = Field(..., description="Parent cohabitation status")
    Medu: int = Field(..., ge=0, le=4, description="Mother's education (0–4)")
    Fedu: int = Field(..., ge=0, le=4, description="Father's education (0–4)")
    Mjob: Literal["teacher", "health", "services", "at_home", "other"] = Field(
        ..., description="Mother's job"
    )
    Fjob: Literal["teacher", "health", "services", "at_home", "other"] = Field(
        ..., description="Father's job"
    )
    reason: Literal["home", "reputation", "course", "other"] = Field(
        ..., description="Reason to choose this school"
    )
    nursery: Literal["yes", "no"] = Field(..., description="Attended nursery school")
    internet: Literal["yes", "no"] = Field(..., description="Internet access at home")

    # ── Math-specific features ──────────────────────────────────────────
    guardian_math: Literal["mother", "father", "other"] = Field(
        ..., description="Guardian (math)"
    )
    traveltime_math: int = Field(..., ge=1, le=4, description="Travel time (math, 1–4)")
    studytime_math: int = Field(..., ge=1, le=4, description="Study time (math, 1–4)")
    failures_math: int = Field(..., ge=0, le=4, description="Past failures (math, 0–4)")
    schoolsup_math: Literal["yes", "no"] = Field(
        ..., description="Extra educational support (math)"
    )
    famsup_math: Literal["yes", "no"] = Field(
        ..., description="Family educational support (math)"
    )
    paid_math: Literal["yes", "no"] = Field(
        ..., description="Extra paid classes (math)"
    )
    activities_math: Literal["yes", "no"] = Field(
        ..., description="Extra-curricular activities (math)"
    )
    higher_math: Literal["yes", "no"] = Field(
        ..., description="Wants higher education (math)"
    )
    romantic_math: Literal["yes", "no"] = Field(
        ..., description="Romantic relationship (math)"
    )
    famrel_math: int = Field(..., ge=1, le=5, description="Family relationships (math, 1–5)")
    freetime_math: int = Field(..., ge=1, le=5, description="Free time (math, 1–5)")
    goout_math: int = Field(..., ge=1, le=5, description="Going out (math, 1–5)")
    Dalc_math: int = Field(..., ge=1, le=5, description="Workday alcohol (math, 1–5)")
    Walc_math: int = Field(..., ge=1, le=5, description="Weekend alcohol (math, 1–5)")
    health_math: int = Field(..., ge=1, le=5, description="Health status (math, 1–5)")
    absences_math: int = Field(..., ge=0, description="School absences (math)")
    G1_math: int = Field(..., ge=0, le=20, description="First period grade (math, 0–20)")
    G2_math: int = Field(..., ge=0, le=20, description="Second period grade (math, 0–20)")

    # ── Portuguese-specific features ────────────────────────────────────
    guardian_por: Literal["mother", "father", "other"] = Field(
        ..., description="Guardian (portuguese)"
    )
    traveltime_por: int = Field(..., ge=1, le=4, description="Travel time (por, 1–4)")
    studytime_por: int = Field(..., ge=1, le=4, description="Study time (por, 1–4)")
    failures_por: int = Field(..., ge=0, le=4, description="Past failures (por, 0–4)")
    schoolsup_por: Literal["yes", "no"] = Field(
        ..., description="Extra educational support (por)"
    )
    famsup_por: Literal["yes", "no"] = Field(
        ..., description="Family educational support (por)"
    )
    paid_por: Literal["yes", "no"] = Field(
        ..., description="Extra paid classes (por)"
    )
    activities_por: Literal["yes", "no"] = Field(
        ..., description="Extra-curricular activities (por)"
    )
    higher_por: Literal["yes", "no"] = Field(
        ..., description="Wants higher education (por)"
    )
    romantic_por: Literal["yes", "no"] = Field(
        ..., description="Romantic relationship (por)"
    )
    famrel_por: int = Field(..., ge=1, le=5, description="Family relationships (por, 1–5)")
    freetime_por: int = Field(..., ge=1, le=5, description="Free time (por, 1–5)")
    goout_por: int = Field(..., ge=1, le=5, description="Going out (por, 1–5)")
    Dalc_por: int = Field(..., ge=1, le=5, description="Workday alcohol (por, 1–5)")
    Walc_por: int = Field(..., ge=1, le=5, description="Weekend alcohol (por, 1–5)")
    health_por: int = Field(..., ge=1, le=5, description="Health status (por, 1–5)")
    absences_por: int = Field(..., ge=0, description="School absences (por)")
    G1_por: int = Field(..., ge=0, le=20, description="First period grade (por, 0–20)")
    G2_por: int = Field(..., ge=0, le=20, description="Second period grade (por, 0–20)")

    model_config = {
        "json_schema_extra": {
            "examples": [
                {
                    "school": "GP",
                    "sex": "F",
                    "age": 18,
                    "address": "U",
                    "famsize": "GT3",
                    "Pstatus": "A",
                    "Medu": 4,
                    "Fedu": 4,
                    "Mjob": "at_home",
                    "Fjob": "teacher",
                    "reason": "course",
                    "nursery": "yes",
                    "internet": "no",
                    "guardian_math": "mother",
                    "traveltime_math": 2,
                    "studytime_math": 2,
                    "failures_math": 0,
                    "schoolsup_math": "yes",
                    "famsup_math": "no",
                    "paid_math": "no",
                    "activities_math": "no",
                    "higher_math": "yes",
                    "romantic_math": "no",
                    "famrel_math": 4,
                    "freetime_math": 3,
                    "goout_math": 4,
                    "Dalc_math": 1,
                    "Walc_math": 1,
                    "health_math": 3,
                    "absences_math": 6,
                    "G1_math": 5,
                    "G2_math": 6,
                    "guardian_por": "mother",
                    "traveltime_por": 2,
                    "studytime_por": 2,
                    "failures_por": 0,
                    "schoolsup_por": "yes",
                    "famsup_por": "no",
                    "paid_por": "no",
                    "activities_por": "no",
                    "higher_por": "yes",
                    "romantic_por": "no",
                    "famrel_por": 4,
                    "freetime_por": 3,
                    "goout_por": 4,
                    "Dalc_por": 1,
                    "Walc_por": 1,
                    "health_por": 3,
                    "absences_por": 4,
                    "G1_por": 0,
                    "G2_por": 11,
                }
            ]
        }
    }


class PredictionResponse(BaseModel):
    """Response from the /predict endpoint."""

    predicted_math: float = Field(..., description="Predicted final math grade (0–20)")
    predicted_portuguese: float = Field(
        ..., description="Predicted final Portuguese grade (0–20)"
    )
    risk_level: Literal["Low", "Medium", "High"] = Field(
        ..., description="Academic risk classification"
    )


class HealthResponse(BaseModel):
    """Response from the /health endpoint."""

    status: str = Field(default="running")
