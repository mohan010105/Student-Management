"""
ML Training Script for Multi-Output Student Performance Prediction.

Loads the pre-merged dataset (merged_students.csv), builds a
MultiOutputRegressor pipeline with RandomForestRegressor, and
persists the trained model as model.pkl.
"""

import os
import logging

import pandas as pd
import joblib
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import RandomForestRegressor
from sklearn.multioutput import MultiOutputRegressor
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_absolute_error, r2_score

# ---------------------------------------------------------------------------
# Logging
# ---------------------------------------------------------------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-8s | %(message)s",
)
logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_CSV = os.path.join(BASE_DIR, "merged_students.csv")
MODEL_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "model.pkl")

# ---------------------------------------------------------------------------
# Feature definitions
# ---------------------------------------------------------------------------
CATEGORICAL_FEATURES = [
    "school", "sex", "address", "famsize", "Pstatus",
    "Mjob", "Fjob", "reason",
    "guardian_math", "guardian_por",
    "schoolsup_math", "schoolsup_por",
    "famsup_math", "famsup_por",
    "paid_math", "paid_por",
    "activities_math", "activities_por",
    "nursery", "internet",
    "higher_math", "higher_por",
    "romantic_math", "romantic_por",
]

NUMERIC_FEATURES = [
    "age", "Medu", "Fedu",
    "traveltime_math", "traveltime_por",
    "studytime_math", "studytime_por",
    "failures_math", "failures_por",
    "famrel_math", "famrel_por",
    "freetime_math", "freetime_por",
    "goout_math", "goout_por",
    "Dalc_math", "Dalc_por",
    "Walc_math", "Walc_por",
    "health_math", "health_por",
    "absences_math", "absences_por",
    "G1_math", "G2_math",
    "G1_por", "G2_por",
]

TARGET_COLUMNS = ["G3_math", "G3_por"]


def load_data() -> pd.DataFrame:
    """Load the pre-merged dataset from CSV."""
    if not os.path.exists(DATA_CSV):
        raise FileNotFoundError(
            f"Dataset not found at {DATA_CSV}. "
            "Ensure merged_students.csv is in the project root."
        )

    logger.info("Loading dataset from %s …", DATA_CSV)
    df = pd.read_csv(DATA_CSV)
    logger.info("Dataset loaded: %d rows, %d cols", *df.shape)
    return df


def build_pipeline(cat_features: list, num_features: list) -> Pipeline:
    """Construct the full sklearn Pipeline."""
    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), cat_features),
            ("num", StandardScaler(), num_features),
        ],
        remainder="drop",
    )

    pipeline = Pipeline(
        steps=[
            ("preprocessor", preprocessor),
            (
                "regressor",
                MultiOutputRegressor(
                    RandomForestRegressor(
                        n_estimators=200,
                        max_depth=15,
                        random_state=42,
                        n_jobs=-1,
                    )
                ),
            ),
        ]
    )
    return pipeline


def main() -> None:
    df = load_data()

    # Ensure targets are numeric
    df["G3_math"] = pd.to_numeric(df["G3_math"], errors="coerce")
    df["G3_por"] = pd.to_numeric(df["G3_por"], errors="coerce")
    df.dropna(subset=TARGET_COLUMNS, inplace=True)

    # Separate features & targets
    feature_cols = [c for c in df.columns if c not in TARGET_COLUMNS]
    X = df[feature_cols]
    y = df[TARGET_COLUMNS]

    # Determine actual categorical / numeric columns present
    cat_cols = [c for c in CATEGORICAL_FEATURES if c in X.columns]
    num_cols = [c for c in NUMERIC_FEATURES if c in X.columns]
    logger.info("Categorical features (%d): %s", len(cat_cols), cat_cols)
    logger.info("Numeric features (%d): %s", len(num_cols), num_cols)

    # Train / test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42,
    )
    logger.info("Train size: %d | Test size: %d", len(X_train), len(X_test))

    # Build & fit
    pipeline = build_pipeline(cat_cols, num_cols)
    logger.info("Training model …")
    pipeline.fit(X_train, y_train)

    # Evaluate
    y_pred = pipeline.predict(X_test)
    for i, target in enumerate(TARGET_COLUMNS):
        mae = mean_absolute_error(y_test.iloc[:, i], y_pred[:, i])
        r2 = r2_score(y_test.iloc[:, i], y_pred[:, i])
        logger.info("  %s  →  MAE=%.4f  R²=%.4f", target, mae, r2)

    # Persist model + metadata
    artifact = {
        "pipeline": pipeline,
        "feature_columns": list(X.columns),
        "cat_features": cat_cols,
        "num_features": num_cols,
        "target_columns": TARGET_COLUMNS,
    }
    joblib.dump(artifact, MODEL_PATH)
    logger.info("Model saved to %s", MODEL_PATH)


if __name__ == "__main__":
    main()
