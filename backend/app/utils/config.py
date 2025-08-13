import os
from pathlib import Path

class Settings:
    # App settings
    APP_NAME = "Learning Platform"
    VERSION = "1.0.0"
    
    # File upload settings
    UPLOAD_DIR = Path("uploads")
    MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB
    ALLOWED_EXTENSIONS = {".pdf", ".jpg", ".jpeg", ".png", ".txt"}
    
    # Model settings for CPU optimization
    DEVICE = "cpu"
    MAX_BATCH_SIZE = 4
    MODEL_CACHE_DIR = Path("models")
    
    # Performance settings for Intel i5
    MAX_WORKERS = 4  # Adjust based on your i5 cores
    MEMORY_LIMIT_GB = 13  # Leave 3GB for system
    
    def __init__(self):
        # Create directories if they don't exist
        self.UPLOAD_DIR.mkdir(exist_ok=True)
        self.MODEL_CACHE_DIR.mkdir(exist_ok=True)

settings = Settings()
