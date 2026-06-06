from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
import json
from models import MealPlanRequest, MealPlanResponse
from prompt_builder import build_meal_plan_prompt
from config import settings

app = FastAPI(title="Cooking To-Do API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=settings.GROQ_API_KEY)


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.post("/api/meal-plan", response_model=MealPlanResponse)
def generate_meal_plan(request: MealPlanRequest):
    prompt = build_meal_plan_prompt(request)
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            max_tokens=1500,
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": "You are a meal planning assistant. Always respond with valid JSON only."},
                {"role": "user", "content": prompt},
            ],
        )
        raw = response.choices[0].message.content or ""
        data = json.loads(raw)
        return MealPlanResponse(**data)
    except json.JSONDecodeError as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse AI response: {e}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))