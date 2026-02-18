// ======================
// RECIPE DATA
// ======================

const recipes = [
  { title: "Pasta", difficulty: "easy", time: 20 },
  { title: "Chicken Curry", difficulty: "medium", time: 45 },
  { title: "Beef Steak", difficulty: "hard", time: 60 },
  { title: "Salad", difficulty: "easy", time: 10 },
  { title: "Biryani", difficulty: "hard", time: 90 },
  { title: "Omelette", difficulty: "easy", time: 5 },
  { title: "Fried Rice", difficulty: "medium", time: 30 },
  { title: "Soup", difficulty: "medium", time: 25 }
];

// ======================
// RENDER FUNCTION
// ======================

const recipeContainer = document.getElementById("recipe-container");

const renderRecipes = (recipesList) => {
  recipeContainer.innerHTML = "";

  recipesList.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} minutes</p>
    `;

    recipeContainer.appendChild(card);
  });
};

// ======================
// INITIAL RENDER
// ======================

renderRecipes(recipes);

const recipes = [
    {
        name: "Pancakes",
        category: "Breakfast",
        ingredients: "Flour, Milk, Eggs, Sugar",
        instructions: "Mix ingredients and cook on pan."
    },
    {
        name: "Veg Biryani",
        category: "Lunch",
        ingredients: "Rice, Vegetables, Spices",
        instructions: "Cook rice and mix with vegetables."
    },
    {
        name: "Grilled Sandwich",
        category: "Breakfast",
        ingredients: "Bread, Cheese, Butter",
        instructions: "Grill bread with cheese inside."
    },
    {
        name: "Fried Rice",
        category: "Dinner",
        ingredients: "Rice, Soy sauce, Vegetables",
        instructions: "Stir fry cooked rice with vegetables."
    }
];

const recipeContainer = document.getElementById("recipeContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortBtn = document.getElementById("sortBtn");

function displayRecipes(recipeList) {
    recipeContainer.innerHTML = "";

    recipeList.forEach(recipe => {
        const card = document.createElement("div");
        card.classList.add("recipe-card");

        card.innerHTML = `
            <h3>${recipe.name}</h3>
            <p><strong>Category:</strong> ${recipe.category}</p>
            <button class="view-btn">View Details</button>
            <div class="details">
                <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
                <p><strong>Instructions:</strong> ${recipe.instructions}</p>
            </div>
        `;

        const button = card.querySelector(".view-btn");
        const details = card.querySelector(".details");

        button.addEventListener("click", () => {
            if (details.style.display === "none") {
                details.style.display = "block";
                button.textContent = "Hide Details";
            } else {
                details.style.display = "none";
                button.textContent = "View Details";
            }
        });

        recipeContainer.appendChild(card);
    });
}

function filterRecipes() {
    let filtered = recipes;

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    filtered = filtered.filter(recipe =>
        recipe.name.toLowerCase().includes(searchText)
    );

    if (selectedCategory !== "all") {
        filtered = filtered.filter(recipe =>
            recipe.category === selectedCategory
        );
    }

    displayRecipes(filtered);
}

sortBtn.addEventListener("click", () => {
    recipes.sort((a, b) => a.name.localeCompare(b.name));
    filterRecipes();
});

searchInput.addEventListener("input", filterRecipes);
categoryFilter.addEventListener("change", filterRecipes);

displayRecipes(recipes);