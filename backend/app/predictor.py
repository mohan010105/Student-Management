"""
Prediction logic – converts a validated StudentInput into a DataFrame
row, runs it through the loaded pipeline, and applies risk classification.
"""

import logging

import pandas as pd

from app.model_loader import get_pipeline, get_feature_columns
from app.schemas import StudentInput, PredictionResponse

logger = logging.getLogger(__name__)


def _classify_risk(math_grade: float, por_grade: float) -> str:
    """
    Risk classification based on the *lower* of the two predicted grades.

    - < 10  → High Risk
    - 10–14 → Medium Risk
    - ≥ 15  → Low Risk
    """
    min_grade = min(math_grade, por_grade)
    if min_grade < 10:
        return "High"
    elif min_grade < 15:
        return "Medium"
    return "Low"


def predict(student: StudentInput) -> PredictionResponse:
    """Run prediction for a single student profile."""
    pipeline = get_pipeline()
    feature_columns = get_feature_columns()

    # Build a single-row DataFrame with the exact column order the
    # pipeline was trained on.
    row = student.model_dump()
    df = pd.DataFrame([row])

    # Ensure every expected column is present (fill missing with None)
    for col in feature_columns:
        if col not in df.columns:
            df[col] = None

    # Reorder to match training column order
    df = df[feature_columns]

    # Predict
    prediction = pipeline.predict(df)
    math_pred = round(float(prediction[0][0]), 2)
    por_pred = round(float(prediction[0][1]), 2)

    # Clamp to valid grade range [0, 20]
    math_pred = max(0.0, min(20.0, math_pred))
    por_pred = max(0.0, min(20.0, por_pred))

    risk = _classify_risk(math_pred, por_pred)

    logger.info(
        "Prediction → Math=%.2f  Por=%.2f  Risk=%s",
        math_pred, por_pred, risk,
    )

    return PredictionResponse(
        predicted_math=math_pred,
        predicted_portuguese=por_pred,
        risk_level=risk,
    )
