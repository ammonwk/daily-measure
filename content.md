# Site Map & User Journeys

## Visual Style Guide
*   **Background:** Cream / Off-White (Paper texture).
*   **Cards:** White with soft, diffuse drop shadows.
*   **Buttons:** Pill-shaped, muted Earth tones.
*   **Interactions:** Soft transitions. When a meal is selected, it slides into place with a satisfying "clunk" feel.

---

## Page Architecture

### 1. The Sanctuary (Dashboard/Home)
The central hub. A clean, vertical stack of three "Cards": Breakfast, Lunch, and Dinner.
*   **State A (Empty):** The cards are blank outlines with a warm inviting button: "Plan Breakfast."
*   **State B (Filled):** The cards display the chosen meal in clear, large text, with weight measurements in a smaller, secondary font.
*   **The Footer:** A sticky bar containing the "Copy Commitment" button.

### 2. The Library (The Drawer)
This is not a separate page, but a slide-up drawer/modal triggered when a user clicks a meal slot.
*   **Tab 1: Old Faithfuls:** The curated list of safe, pre-built meals.
*   **Tab 2: My Rotation:** Meals the user has saved.
*   **Tab 3: Build New:** A manual entry mode for unique days.
*   **Smart Filtering:** This list is automatically filtered by the user's Red List settings.

### 3. The Settings (The Profile)
*   **Plan Type:** Men's / Women's (determines default weights).
*   **The Red List:** A checklist of ingredient categories to ban globally.
*   **Export Format:** How the text output looks (Verbose vs. Shorthand).

### 4. The Shopping List (Utility)
*   A simple checklist generated from the committed meals.

---

## User Journeys

### Journey 1: The "Anxious Planner" (Primary Use Case)
*User is overwhelmed and wants to be told what to do.*
1.  **Open App:** Sees the "Sanctuary" page with empty slots.
2.  **Tap Breakfast:** The Library Drawer slides up.
3.  **Select:** User taps "The Standard Oatmeal" from the "Old Faithfuls" list.
    *   *Visual:* The Drawer slides down. The Breakfast card fills with "Oatmeal, Egg, Melon" and the correct oz weights.
4.  **Tap Lunch:** Drawer slides up. User hits "Randomize."
    *   *Action:* App selects "Tuna Salad Plate."
5.  **Tap Dinner:** Drawer slides up. User selects their saved "Friday Salmon."
6.  **Action:** User clicks the "Copy Commitment" button in the footer.
    *   *Feedback:* Button turns green and says "Copied."
7.  **Result:** User feels relief. The task is done in under 45 seconds.

### Journey 2: The "Specific Restriction" Setup (Onboarding)
*User has a sponsor who is very strict about "sweet veggies."*
1.  **Settings:** User goes to "The Red List."
2.  **Action:** User checks the box for "Starchy Vegetables (Corn/Peas)" and "Nightshades."
3.  **Impact:** User goes to plan Lunch. They open the Library.
    *   *Result:* The "Shepherd's Pie" (which contains corn) and the "Caprese Salad" (tomatoes) are completely gone from the list. The user is safe from accidentally seeing them.

### Journey 3: The "Customizer" (Creating a Saved Meal)
*User wants to try a new compliant recipe they found.*
1.  **Tap Dinner:** Drawer slides up. Selects "Build New."
2.  **Input:** User selects "Chicken" (Protein), "Asparagus" (Veg), "Brown Rice" (Starch).
3.  **Save:** Before confirming, user taps "Add to My Rotation" and names it "Chicken Rice Bowl."
4.  **Future Benefit:** Next week, "Chicken Rice Bowl" appears in their "My Rotation" tab.

---

Curated database of "Old Faithfuls:"


### Data Structure for Development
*Each meal includes the visual "Title" and the specific breakdown for the slots.*

---

## 🌅 Breakfasts
*Focus: Warmth, fiber, and gentle energy. No spikes.*

**1. The Warm Apple & Oat Bowl**
*   **The Vibe:** Comforting, like a hug. The classic recovery breakfast.
*   **Starch:** 1oz Oatmeal (Weighed dry, cooked with water and cinnamon).
*   **Protein:** 2 Eggs (Soft boiled or poached).
*   **Fruit:** 6oz Apple (Chopped and stirred into the hot oats to soften).
*   **Flavor Note:** Plenty of cinnamon and a dash of nutmeg.

**2. The Savory Potato Hash**
*   **The Vibe:** Diner-style breakfast without the grease. Hearty and filling.
*   **Starch:** 4oz Potato (Baked or boiled, kept skin-on for texture).
*   **Protein:** 2 Eggs (Scrambled).
*   **Fruit:** 6oz Grapefruit (Cold and acidic to cut the richness).
*   **Flavor Note:** Salt, pepper, and paprika on the potatoes.

**3. The Greek Yogurt Parfait**
*   **The Vibe:** Fresh, cold, and creamy. Good for hurried mornings.
*   **Starch:** 1oz Dry Oats (Toasted in a dry pan for crunch, used as topping).
*   **Protein:** 8oz Plain Greek Yogurt.
*   **Fruit:** 6oz Berries (Strawberries or Blueberries).
*   **Flavor Note:** A drop of vanilla extract mixed into the yogurt.

**4. The "English" Breakfast**
*   **The Vibe:** A proper sit-down meal.
*   **Starch:** 1oz Brown Rice (Warm).
*   **Protein:** 2oz Cheddar Cheese (Melted over the rice).
*   **Fruit:** 6oz Orange slices.
*   **Flavor Note:** Cracked black pepper on the cheese and rice.

---

## ☀️ Lunches
*Focus: Structure and sustainment. High volume to get through the afternoon.*
*(Standard: 4oz Protein / 6oz Cooked Veg / 8oz Salad / 1 Fat)*

**5. The Bistro Tuna Plate**
*   **The Vibe:** Crunchy and creamy.
*   **Protein:** 4oz Canned Tuna (in water).
*   **Fat:** 1 tbsp Mayonnaise (Check label: No sugar).
*   **Cooked Veg:** 6oz Steamed Green Beans (Served cold or warm).
*   **Salad:** 8oz Romaine Lettuce & Cucumbers.
*   **Prep:** Mix tuna and mayo; serve over the salad.

**6. The Lemon Pepper Chicken Box**
*   **The Vibe:** The ultimate reliable standard. Clean and crisp.
*   **Protein:** 4oz Grilled Chicken Breast (Lemon juice & generous black pepper).
*   **Fat:** 1 tbsp Olive Oil (Drizzled over veg).
*   **Cooked Veg:** 6oz Steamed Broccoli.
*   **Salad:** 8oz Mixed Greens.
*   **Prep:** Use fresh lemon wedges to dress the salad.

**7. The "Taco" Salad Bowl**
*   **The Vibe:** Spicy and savory. Hits that "takeout" craving safely.
*   **Protein:** 4oz Ground Turkey or Beef (Cooked with cumin & chili powder).
*   **Fat:** 1 tbsp Sour Cream OR 2oz Avocado.
*   **Cooked Veg:** 6oz Zucchini (Sautéed).
*   **Salad:** 8oz Shredded Lettuce & Radishes.
*   **Prep:** Mix the hot meat with the cold lettuce for a taco sensation.

**8. The Smoked Salmon Platter**
*   **The Vibe:** Feels luxurious and expensive.
*   **Protein:** 4oz Smoked Salmon.
*   **Fat:** 2 tbsp Cream Cheese (Check portion rules/labels).
*   **Cooked Veg:** 6oz Asparagus (Blanched, served cold).
*   **Salad:** 8oz Arugula & Cherry Tomatoes.
*   **Prep:** Roll the salmon around the cream cheese.

**9. The Hard-Boiled Cobb**
*   **The Vibe:** Vegetarian protein that feels substantial.
*   **Protein:** 2 Hard Boiled Eggs (Chopped).
*   **Fat:** 1 tbsp Blue Cheese Dressing (Sugar-free) or Oil/Vinegar.
*   **Cooked Veg:** 6oz Beets (Steamed, served cold).
*   **Salad:** 8oz Spinach & Celery.
*   **Flavor Note:** The sweetness of the beets pairs perfectly with the eggs.

---

## 🌙 Dinners
*Focus: Serenity and digestion. Ends the day with a "period," not a question mark.*
*(Standard: 4oz Protein / 6oz Cooked Veg / 8oz Salad / 1 Fat / 1 Fruit)*

**10. The Sunday Roast Chicken**
*   **The Vibe:** Classic, family-style comfort.
*   **Protein:** 4oz Roasted Chicken (Dark or white meat, skinless).
*   **Fat:** 1 tbsp Butter (Melted over the veg).
*   **Cooked Veg:** 6oz Carrots (Roasted to bring out sweetness).
*   **Salad:** 8oz Iceberg Wedge.
*   **Fruit:** 1 cup Berries.

**11. The Steakhouse Dinner**
*   **The Vibe:** Chewy, iron-rich, satisfying.
*   **Protein:** 4oz Grilled Steak (Sirloin or Flank).
*   **Fat:** 1 tbsp Olive Oil (On salad).
*   **Cooked Veg:** 6oz Sautéed Mushrooms & Onions (The "Steak topping" veg).
*   **Salad:** 8oz Mixed Greens.
*   **Fruit:** 6oz Melon.

**12. The White Fish & Spinach**
*   **The Vibe:** Light on the stomach, high in volume.
*   **Protein:** 4oz Cod, Tilapia, or Halibut (Baked with dill).
*   **Fat:** 1 tbsp Tartar Sauce (Sugar-free) or Mayo/Pickle mix.
*   **Cooked Veg:** 6oz Sautéed Spinach (Wilts down, very comforting).
*   **Salad:** 8oz Cucumber & Tomato Salad.
*   **Fruit:** 1 Apple (Baked with cinnamon for "dessert").

**13. The Ginger Shrimp Stir-Fry**
*   **The Vibe:** Zesty and hot.
*   **Protein:** 4oz Shrimp (Sautéed).
*   **Fat:** 1 tbsp Sesame Oil (Used in cooking).
*   **Cooked Veg:** 6oz Bok Choy or Cabbage mix.
*   **Salad:** 8oz Lettuce (To use as "cups" for the stir fry).
*   **Fruit:** 1 Pear.
*   **Flavor Note:** Heavy on the fresh ginger and garlic.

**14. The Mediterranean Omelet**
*   **The Vibe:** Breakfast for dinner. Quick and easy.
*   **Protein:** 2 Eggs (Omelet style).
*   **Fat:** 10 Black Olives (approx 1 tbsp fat equivalent).
*   **Cooked Veg:** 6oz Kale (Sautéed and folded into omelet).
*   **Salad:** 8oz Arugula.
*   **Fruit:** 1 Orange.

**15. The "Burger" Night**
*   **The Vibe:** American classic.
*   **Protein:** 4oz Ground Beef Patty (Grilled).
*   **Fat:** 1 slice Swiss Cheese or 1 tbsp Mayo.
*   **Cooked Veg:** 6oz Roasted Cauliflower ("Fries" substitute).
*   **Salad:** 8oz Lettuce, Tomato, Onion stack (Burger toppings + side salad).
*   **Fruit:** 1 cup Grapes.
*   **Flavor Note:** Yellow mustard is "free" – use plenty.

---

### A Note on "The Fat"
In these recipes, I have assigned the fat (Oil, Mayo, Butter) to a specific part of the meal for guidance, but in the app, the user should be reminded: * "You can move your fat."*

*   *Example:* In "The Sunday Roast," the butter is on the carrots. But if the user prefers, they can put oil on their salad instead. The app should treat the "Fat" as a floating token they can spend where they like.