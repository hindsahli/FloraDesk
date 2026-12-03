import { getPlantsData, weatherData } from "./api.js";
import { renderplantsCards, renderWeather } from "./render.js";

let allPlants = [];

async function loadPlantesData() {
  try {
    const plants = await getPlantsData();
    return plants;
  } catch (error) {
    console.log(error.message);
  }
}

const plantForm = document.getElementById("plantForm");
const openForm = document.getElementById("openForm");
const plantFormContent = document.getElementById("plant-form-content");

openForm.addEventListener("click", function () {
  plantForm.classList.remove("hidden");
});

plantFormContent.addEventListener("submit", function (e) {
  e.preventDefault();

  const newPlant = {
    id: "plt-" + String(allPlants.length + 1).padStart(3, "0"),
    name: document.getElementById("plant-name").value,
    scientificName: document.getElementById("plant-scientific-name").value,
    category: document.getElementById("plant-category").value,
    exposition: document.getElementById("plant-exposure").value,
    watering: document.getElementById("plant-watering").value,
    quantity: Number(document.getElementById("plant-quantity").value),
    price: Number(document.getElementById("plant-price").value),
    image: document.getElementById("plant-image").value,
  };
  allPlants.push(newPlant);
  renderplantsCards(allPlants);

  plantForm.classList.add("hidden");
});

const villeInput = document.getElementById("ville");

villeInput.addEventListener("change", async function () {
  try {
    let selectedCity = villeInput.value;
    let data = await weatherData(selectedCity);
    renderWeather(data);
  } catch (error) {
    console.log(error.message);
  }
});

async function init() {
  const plants = await loadPlantesData();
  allPlants.push(plants);

  if (allPlants) {
    allPlants = plants;
    renderplantsCards(allPlants);
  }
}

init();
