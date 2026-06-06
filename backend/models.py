from pydantic import BaseModel, Field
from typing import Optional
from enum import Enum


class DietType(str, Enum):
    vegetarian = "vegetarian"
    vegan = "vegan"
    non_vegetarian = "non-vegetarian"
    jain = "jain"
    gluten_free = "gluten-free"
    low_carb = "low-carb"


class CuisineType(str, Enum):
    indian = "Indian"
    continental = "Continental"
    chinese = "Chinese"
    mediterranean = "Mediterranean"
    mix = "Mix"


class MealPlanRequest(BaseModel):
    day_description: str = Field(default="Regular weekday", max_length=500)
    people: int = Field(default=2, ge=1, le=10)
    budget: int = Field(default=500, ge=50, le=5000)
    diet: list[DietType] = Field(default=[])
    cuisine: CuisineType = Field(default=CuisineType.indian)
    pantry_items: str = Field(default="", max_length=300)


class Meal(BaseModel):
    name: str
    time: str
    cal: str
    recipe_hint: str


class GroceryItem(BaseModel):
    item: str
    qty: str
    est_cost: int
    category: str


class Substitution(BaseModel):
    original: str
    substitute: str
    reason: str


class BudgetBreakdown(BaseModel):
    breakfast: int
    lunch: int
    dinner: int


class Budget(BaseModel):
    estimated_total: int
    breakdown: BudgetBreakdown
    verdict: str
    tip: str
    savings_possible: int


class Meals(BaseModel):
    breakfast: Meal
    lunch: Meal
    dinner: Meal


class MealPlanResponse(BaseModel):
    meals: Meals
    grocery_list: list[GroceryItem]
    substitutions: list[Substitution]
    budget: Budget
    todo_list: list[str]
    prep_tips: list[str]
