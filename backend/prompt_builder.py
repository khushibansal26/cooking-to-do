from models import MealPlanRequest


def build_meal_plan_prompt(req: MealPlanRequest) -> str:
    diet_str = ", ".join(req.diet) if req.diet else "no restrictions"
    pantry_str = req.pantry_items or "basic spices only"

    return f"""You are an expert Indian meal planning assistant. Generate a practical, tasty cooking to-do list.

User context:
- Day: "{req.day_description}"
- People: {req.people}
- Budget: ₹{req.budget}
- Diet: {diet_str}
- Cuisine: {req.cuisine}
- Pantry: {pantry_str}

Respond ONLY with valid JSON matching this exact schema (no markdown, no extra text):
{{
  "meals": {{
    "breakfast": {{ "name": "...", "time": "15 min", "cal": "350 kcal", "recipe_hint": "one line tip" }},
    "lunch":     {{ "name": "...", "time": "30 min", "cal": "550 kcal", "recipe_hint": "one line tip" }},
    "dinner":    {{ "name": "...", "time": "25 min", "cal": "480 kcal", "recipe_hint": "one line tip" }}
  }},
  "grocery_list": [
    {{ "item": "...", "qty": "...", "est_cost": 40, "category": "Vegetables|Dairy|Grains|Protein|Spices|Other" }}
  ],
  "substitutions": [
    {{ "original": "...", "substitute": "...", "reason": "..." }}
  ],
  "budget": {{
    "estimated_total": 420,
    "breakdown": {{ "breakfast": 80, "lunch": 180, "dinner": 160 }},
    "verdict": "within budget",
    "tip": "one saving tip",
    "savings_possible": 60
  }},
  "todo_list": [
    "Actionable cooking task 1",
    "Actionable cooking task 2"
  ],
  "prep_tips": [
    "Pro kitchen tip 1",
    "Pro kitchen tip 2"
  ]
}}

Rules:
- Suggest realistic Indian-market items with accurate INR costs
- grocery_list must include only items NOT already in pantry
- todo_list = ordered steps to actually cook all 3 meals today
- prep_tips = efficiency/quality tips specific to today's meals
- 4-6 grocery items, 3 substitutions, 5-7 todo items, 3 prep tips
"""
