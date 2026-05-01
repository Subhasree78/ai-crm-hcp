from fastapi import APIRouter
from .agent import ask_ai

router = APIRouter()

@router.get("/")
def home():
    return {"message": "Backend running"}

@router.post("/log")
def log_interaction(data: dict):

    discussion = data.get("discussion", "")

    ai_response = ask_ai(discussion)

    return {
        "success": True,
        "data": data,
        "ai_summary": ai_response
    }