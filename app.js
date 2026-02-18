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