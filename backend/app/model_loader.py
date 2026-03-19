"""
Singleton model loader – ensures the trained pipeline is loaded
exactly once and reused across all requests.
"""

import os
import logging
from typing import Any, Dict, Optional

import joblib

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Model path
# ---------------------------------------------------------------------------
_MODEL_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
    "ml",
    "model.pkl",
)

# ---------------------------------------------------------------------------
# Module-level cache
# ---------------------------------------------------------------------------
_model_artifact: Optional[Dict[str, Any]] = None


def load_model() -> Dict[str, Any]:
    """
    Load and cache the model artifact.  Subsequent calls return the
    already-loaded object (singleton pattern).
    """
    global _model_artifact

    if _model_artifact is not None:
        return _model_artifact

    if not os.path.exists(_MODEL_PATH):
        raise FileNotFoundError(
            f"Trained model not found at {_MODEL_PATH}. "
            "Run `python -m ml.train` first."
        )

    logger.info("Loading model from %s …", _MODEL_PATH)
    _model_artifact = joblib.load(_MODEL_PATH)
    logger.info(
        "Model loaded successfully. Features: %d",
        len(_model_artifact["feature_columns"]),
    )
    return _model_artifact


def get_pipeline():
    """Return the trained sklearn Pipeline."""
    return load_model()["pipeline"]


def get_feature_columns() -> list:
    """Return the ordered list of feature column names."""
    return load_model()["feature_columns"]
