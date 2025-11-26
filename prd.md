# Product Requirements Document: The Daily Measure

## 1. Product Overview
A web-application to assist Food Addicts in Recovery Anonymous (FA) members in planning abstinent meals, calculating weights, and formatting daily commitment texts. The tool prioritizes speed, simplicity, and adherence to sponsor-driven restrictions.

## 2. Core Features (MVP)

### Feature A: The Smart Library ("Old Faithfuls")
*   **Requirement:** A hard-coded database of 20 compliant meals (Breakfast, Lunch, Dinner variants).
*   **Data Structure:** Each meal must be broken down by component (Protein, Starch, Veg, Fat, Fruit) to allow for ingredient-level filtering.
*   **User Customization:** Users must be able to "Save" a configuration to a local "My Rotation" list.

### Feature B: The Red List Logic
*   **Requirement:** A global filter system based on user settings.
*   **Logic:**
    *   IF User.RedList includes "Pork"
    *   AND Meal.Ingredients includes "Pork"
    *   THEN Hide Meal from Library View.
*   **Categories:** Sugar (Global Ban), Flour (Global Ban), Caffeine, Pork, Shellfish, Nightshades, Starchy Veggies, Nuts/Nut Butters.

### Feature C: The Auto-Weigher
*   **Requirement:** Automatic population of weight quantities based on Plan Type.
*   **Logic:**
    *   If Plan = "Woman": Protein = 4oz (L/D), Veg = 6oz, Salad = 8oz.
    *   If Plan = "Man": Protein = 6oz (L/D), etc.
*   **Override:** User can manually edit the number, but the default is always the program standard.
 
### Feature D: The Text Exporter
*   **Requirement:** A function to parse the current state of the Daily Builder into a string.
*   **Format Options:**
    *   *Standard:* "Breakfast: [Ing] [Qty]. Lunch: [Ing] [Qty]..."
    *   *Shorthand:* "B: [Ing]. L: [Ing]..."

## 3. Technical Constraints & Stack
*   **Platform:** Web App (Mobile First Responsive). Must feel native on iOS/Android browsers.
*   **Database:** Supabase or Firebase (Need real-time database to sync user preferences and saved meals).
*   **Frontend:** React or Vue (for snappy, component-based state management).
*   **Offline:** Basic functionality should work if the user loses signal in a grocery store (PWA capabilities recommended).

## 4. Success Metrics
*   **Time to Commit:** Average time from App Open to "Copy Text" click. (Target: < 60 seconds).
*   **Library Utilization:** % of meals chosen from "Old Faithfuls" vs "Manual Entry." (Target: > 70% Library usage proves we are solving decision fatigue).

## 5. Future Roadmap (Post-MVP)
*   **Batch Math:** "I am making this lunch for 4 days." -> Multiplies grocery list.
*   **Dining Out Mode:** A specific library of meals that are easy to order at generic restaurants.
*   **Grocery Categorization:** Sorting the shopping list by aisle (Produce, Meat, Dry Goods).
