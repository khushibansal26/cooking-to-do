from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
import json
import os
import sys

# Make sure sibling modules (models, prompt_builder) are importable
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'backend'))

from models import MealPlanRequest, MealPlanResponse
from prompt_builder import build_meal_plan_prompt

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=os.environ.get("GROQ_API_KEY", ""))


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


# Vercel expects a handler named `app`
handler = app
