import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "QuickBite API"
    MONGODB_URL: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017/food-delivery")
    DATABASE_NAME: str = "food-delivery"
    SECRET_KEY: str = os.getenv("JWT_SECRET", "YOUR_SECRET_KEY")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:3000")

    class Config:
        env_file = ".env"

settings = Settings()
