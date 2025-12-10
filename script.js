const searchInput = document.getElementById("search");
const resultBox = document.getElementById("results");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("close");
const mealTitle = document.getElementById("mealTitle");
const mealImg = document.getElementById("mealImg");
const mealInstructions = document.getElementById("mealInstructions");

// Fetch recipes
async function searchRecipe(query) {
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
  const res = await fetch(url);
  const data = await res.json();
  displayResults(data.meals);
}

// Display recipe cards
function displayResults(meals) {
  resultBox.innerHTML = "";

  if (!meals) {
    resultBox.innerHTML = "<h2>No recipes found</h2>";
    return;
  }

  meals.forEach(meal => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${meal.strMealThumb}">
      <h3>${meal.strMeal}</h3>
    `;

    card.onclick = () => openModal(meal);

    resultBox.appendChild(card);
  });
}

// Open modal
function openModal(meal) {
  modal.style.display = "flex";
  mealTitle.textContent = meal.strMeal;
  mealImg.src = meal.strMealThumb;
  mealInstructions.textContent = meal.strInstructions;
}

// Close modal
closeModal.onclick = () => modal.style.display = "none";
window.onclick = (e) => e.target === modal ? modal.style.display = "none" : false;

// Trigger search
searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.trim();
  if (value.length >= 2) searchRecipe(value);
});

