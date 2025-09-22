/* ================= NAVBAR TOGGLE ================= */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

const recipes = {
  salad: {
    title: "Fresh Green Salad",
    image: "./images/salad.jpg",
    ingredients: ["Lettuce", "Cucumber", "Tomatoes", "Olive Oil", "Lemon Juice", "Salt & Pepper", "Mozzarella Cheese"],
    steps: ["Chop vegetables", "Mix in a bowl", "Add mozzarella cheese","Add lemon juice, salt and pepper", "Drizzle with olive oil"],
    nutrition: { Calories: "120 kcal", Protein: "3 g", Carbs: "15 g" }
  },
  porridge: {
    title: "Herbal Porridge",
    image: "./images/porridge.jpg",
    ingredients: ["Green leaves", "Water", "Milk", "Garlic", "Salt & Pepper"],
    steps: ["Blend ingredients", "Add salt and pepper", "Serve hot"],
    nutrition: { Calories: "180 kcal", Protein: "5 g", Carbs: "30 g" }
  },
  veganbowl: {
    title: "Vegan Power Bowl",
    image: "./images/veganbowl.jpg",
    ingredients: ["Quinoa", "Chickpeas", "Spinach", "Avocado", "Salt & Pepper"],
    steps: ["Cook quinoa", "Add toppings", "Serve fresh"],
    nutrition: { Calories: "350 kcal", Protein: "12 g", Carbs: "45 g" }
  },
  greengram: {
    title: "Green Gram Curry with Rice",
    image: "./images/greengram with rice.jpg",
    ingredients: ["Green gram", "Coconut milk", "Spices", "Rice", "Salt", "Pepper", "Curry leaves", "Onion", "Garlic", "Chilies", "Turmeric", "Cinnamon"],
    steps: ["Cook green gram", "Make curry with spices", "Serve with rice"],
    nutrition: { Calories: "420 kcal", Protein: "18 g", Carbs: "60 g" }
  },
  chickpeaWrap: {
    title: "Chickpea Salad Wraps",
    image: "./images/chickpeaWrap.jpg",
    ingredients: ["Chickpeas", "Lettuce", "Tortilla Wraps", "Tahini Sauce" ,"Salt", "Pepper", "Curry leaves", "Onion", "Garlic", "Cheese"],
    steps: ["Mash chickpeas", "Add spices & sauce", "Wrap in tortilla"],
    nutrition: { Calories: "300 kcal", Protein: "10 g", Carbs: "40 g" }
  },
  "avocado-toast": {
    title: "Avocado Toast with Egg",
    image: "./images/avocado-toast.jpg",
    ingredients: ["Bread slice", "Avocado", "Egg", "Salt & Pepper"],
    steps: ["Toast bread", "Mash avocado", "Cook egg & place on toast"],
    nutrition: { Calories: "250 kcal", Protein: "8 g", Carbs: "20 g" }
  },
  oats: {
    title: "Heavy Oats Meal",
    image: "./images/oats.jpg",
    ingredients: ["Rolled oats", "Milk", "Honey", "Fruits", "Nuts","Sugar"],
    steps: ["Cook oats with milk", "Add honey & fruits", "Serve warm"],
    nutrition: { Calories: "350 kcal", Protein: "12 g", Carbs: "55 g" }
  },
  salmon: {
    title: "Baked Salmon & Asparagus",
    image: "./images/salmon.jpg",
    ingredients: ["Salmon fillet", "Asparagus", "Olive oil", "Lemon Juice", "Salt & Pepper", "Mozzarella Cheese"],
    steps: ["Preheat oven", "Place salmon & asparagus on tray", "Bake for 15–20 mins"],
    nutrition: { Calories: "420 kcal", Protein: "35 g", Carbs: "5 g" }
  }
};

/* ================= MODAL HANDLING ================= */
const modal = document.getElementById("recipe-modal");
const closeBtn = document.querySelector(".close-modal");
const viewButtons = document.querySelectorAll(".view-recipe");

function openModal(recipeKey) {
  const recipe = recipes[recipeKey];
  if (!recipe) return;

  modal.querySelector("h2").textContent = recipe.title;
  modal.querySelector("ul").innerHTML = recipe.ingredients.map(i => `<li>${i}</li>`).join("");
  modal.querySelector("ol").innerHTML = recipe.steps.map(s => `<li>${s}</li>`).join("");

  const table = modal.querySelector("table");
  table.innerHTML = `
    <tr><th>Nutrient</th><th>Amount</th></tr>
    ${Object.entries(recipe.nutrition)
      .map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`)
      .join("")}
  `;

  modal.style.display = "flex";
}

/* ================= SEARCH FILTER ================= */
const searchInput = document.getElementById("recipe-search");
const recipeCards = document.querySelectorAll(".recipe-card");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    recipeCards.forEach(card => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      const desc = card.querySelector("p").textContent.toLowerCase();
      card.style.display = title.includes(query) || desc.includes(query) ? "block" : "none";
    });
  });
}



viewButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const recipeKey = btn.getAttribute("data-recipe");
    openModal(recipeKey);
  });
});

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

window.addEventListener("click", e => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
