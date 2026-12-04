
from fastapi import FastAPI

app = FastAPI(
    title="LaundryFlow API",
    description="Commercial Laundry Management SaaS",
    version="0.1.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to LaundryFlow!",
        "status": "running",
        "version": "0.1.0"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
