import { getPlantsData, weatherData } from "./api.js";
import {
  renderplantsCards,
  renderWeather,
  renderTableauDeBoard,
  renderDeleteConfirmation,
} from "./render.js";
import {
  validatePlantName,
  validatePlantPrice,
  validatePlantQuantity,
} from "./validation.js";
import { loadStorage, setStorage } from "./storage.js";

let allPlants = [];
let editingPlantId = null;
let deletedPlantId = null;

const plantForm = document.getElementById("plantForm");
const openForm = document.getElementById("openForm");
const plantFormContent = document.getElementById("plant-form-content");
const cancelPlantForm = document.getElementById("cancel-plant-form");
const villeInput = document.getElementById("ville");

const nameError = document.getElementById("name-error");
const priceError = document.getElementById("price-error");
const quantityError = document.getElementById("quantity-error");

const plantNameInput = document.getElementById("plant-name");
const plantPriceInput = document.getElementById("plant-price");
const plantQuantityInput = document.getElementById("plant-quantity");

const search = document.getElementById("search");
const categorieFilter = document.getElementById("categorieFilter");
const sort = document.getElementById("sort");

// Search, filter and sort

function normalizeCategory(category) {
  if (category === "planteInterieur" || category === "Plante d'intérieur") {
    return "Indoor Plant";
  }

  if (category === "arbreFruitier" || category === "Arbre fruitier") {
    return "Fruit Tree";
  }

  if (category === "ornementale" || category === "Plante ornementale") {
    return "Ornamental Plant";
  }

  if (category === "Aromatique") {
    return "Aromatic";
  }

  if (category === "Succulente") {
    return "Succulent";
  }

  return category;
}

function filterPlants(plants) {
  let filteredPlants = plants;

  filteredPlants = filteredPlants.filter((plant) => {
    return (
      plant.name.toLowerCase().includes(search.value.toLowerCase()) ||
      (plant.scientificName || "")
        .toLowerCase()
        .includes(search.value.toLowerCase())
    );
  });

  if (categorieFilter.value !== "all") {
    filteredPlants = filteredPlants.filter((plant) => {
      return (
        normalizeCategory(plant.category) ===
        normalizeCategory(categorieFilter.value)
      );
    });
  }

  return filteredPlants;
}

function sortPlants(plants) {
  let sortedPlants = [...plants];

  if (sort.value === "name-asc") {
    sortedPlants.sort((a, b) => {
      return a.name.localeCompare(b.name);
    });
  }

  if (sort.value === "name-desc") {
    sortedPlants.sort((a, b) => {
      return b.name.localeCompare(a.name);
    });
  }

  if (sort.value === "price-asc") {
    sortedPlants.sort((a, b) => {
      return a.price - b.price;
    });
  }

  if (sort.value === "price-desc") {
    sortedPlants.sort((a, b) => {
      return b.price - a.price;
    });
  }

  if (sort.value === "qty-asc") {
    sortedPlants.sort((a, b) => {
      return a.quantity - b.quantity;
    });
  }

  if (sort.value === "qty-desc") {
    sortedPlants.sort((a, b) => {
      return b.quantity - a.quantity;
    });
  }

  return sortedPlants;
}

function displayFilteredPlants() {
  let filteredPlants = filterPlants(allPlants);
  let sortedPlants = sortPlants(filteredPlants);

  renderplantsCards(sortedPlants);
  handleEditButtons();
  handledeleteButtons();
}

search.addEventListener("input", displayFilteredPlants);

categorieFilter.addEventListener("change", displayFilteredPlants);

sort.addEventListener("change", displayFilteredPlants);

// Load plants data

async function loadPlantesData() {
  try {
    const plants = await getPlantsData();
    return plants;
  } catch (error) {
    console.log(error.message);
  }
}

// Open and reset plant form

openForm.addEventListener("click", function () {
  nameError.textContent = "";
  priceError.textContent = "";
  quantityError.textContent = "";
  editingPlantId = null;
  plantFormContent.reset();
  document.body.style.overflow = "hidden";
  plantForm.classList.remove("hidden");
});

// Close plant form

function closePlantForm() {
  plantForm.classList.add("hidden");
  plantFormContent.reset();

  nameError.textContent = "";
  priceError.textContent = "";
  quantityError.textContent = "";

  editingPlantId = null;
  document.body.style.overflow = "";
}

cancelPlantForm.addEventListener("click", closePlantForm);

plantForm.addEventListener("click", function (e) {
  if (e.target === plantForm) {
    closePlantForm();
  }
});

// Add and edit plants

plantFormContent.addEventListener("submit", function (e) {
  e.preventDefault();

  const nameMessage = validatePlantName(plantNameInput.value);
  const priceMessage = validatePlantPrice(plantPriceInput.value);
  const quantityMessage = validatePlantQuantity(plantQuantityInput.value);

  nameError.textContent = nameMessage;
  priceError.textContent = priceMessage;
  quantityError.textContent = quantityMessage;

  if (nameMessage || priceMessage || quantityMessage) {
    return;
  }

  if (editingPlantId !== null) {
    let plantToEdit;

    for (let i = 0; i < allPlants.length; i++) {
      if (allPlants[i].id === editingPlantId) {
        plantToEdit = allPlants[i];
        break;
      }
    }

    plantToEdit.name = document.getElementById("plant-name").value;
    plantToEdit.scientificName = document.getElementById(
      "plant-scientific-name",
    ).value;
    plantToEdit.category = normalizeCategory(
      document.getElementById("plant-category").value,
    );
    plantToEdit.exposition = document.getElementById("plant-exposure").value;
    plantToEdit.watering = document.getElementById("plant-watering").value;
    plantToEdit.quantity = Number(
      document.getElementById("plant-quantity").value,
    );
    plantToEdit.price = Number(document.getElementById("plant-price").value);
    plantToEdit.image = document.getElementById("plant-image").value;

    editingPlantId = null;
  } else {
    const newPlant = {
      id: "plt-" + String(allPlants.length + 1).padStart(3, "0"),
      name: document.getElementById("plant-name").value,
      scientificName: document.getElementById("plant-scientific-name").value,
      category: normalizeCategory(
        document.getElementById("plant-category").value,
      ),
      exposition: document.getElementById("plant-exposure").value,
      watering: document.getElementById("plant-watering").value,
      quantity: Number(document.getElementById("plant-quantity").value),
      price: Number(document.getElementById("plant-price").value),
      image: document.getElementById("plant-image").value,
    };

    allPlants.push(newPlant);
  }

  setStorage(allPlants, villeInput.value);

  renderTableauDeBoard(allPlants);
  displayFilteredPlants();

  plantFormContent.reset();
  plantForm.classList.add("hidden");
  document.body.style.overflow = "";
});

// Edit buttons

function handleEditButtons() {
  allPlants.forEach((plant) => {
    const editButton = document.getElementById(`edit-${plant.id}`);

    if (editButton) {
      editButton.addEventListener("click", function () {
        editingPlantId = plant.id;

        nameError.textContent = "";
        priceError.textContent = "";
        quantityError.textContent = "";

        document.body.style.overflow = "hidden";
        plantForm.classList.remove("hidden");

        document.getElementById("plant-name").value = plant.name;
        document.getElementById("plant-scientific-name").value =
          plant.scientificName || "";

        document.getElementById("plant-category").value = normalizeCategory(
          plant.category,
        );

        document.getElementById("plant-exposure").value = plant.exposition;
        document.getElementById("plant-watering").value = plant.watering;
        document.getElementById("plant-quantity").value = plant.quantity;
        document.getElementById("plant-price").value = plant.price;
        document.getElementById("plant-image").value = plant.image || "";
      });
    }
  });
}

// Delete plants

function handledeleteButtons() {
  allPlants.forEach((plant) => {
    const deleteButton = document.getElementById(`delete-${plant.id}`);

    if (deleteButton) {
      deleteButton.addEventListener("click", function () {
        deletedPlantId = plant.id;

        renderDeleteConfirmation();

        document
          .getElementById("delete-confirmation")
          .classList.remove("hidden");

        document
          .getElementById("cancel-delete")
          .addEventListener("click", function () {
            document
              .getElementById("delete-confirmation")
              .classList.add("hidden");

            deletedPlantId = null;
          });

        document
          .getElementById("confirm-delete")
          .addEventListener("click", function () {
            for (let i = 0; i < allPlants.length; i++) {
              if (allPlants[i].id === deletedPlantId) {
                allPlants.splice(i, 1);
                break;
              }
            }

            deletedPlantId = null;

            setStorage(allPlants, villeInput.value);

            document
              .getElementById("delete-confirmation")
              .classList.add("hidden");

            renderTableauDeBoard(allPlants);
            displayFilteredPlants();
          });
      });
    }
  });
}

// Weather

villeInput.addEventListener("change", async function () {
  try {
    let selectedCity = villeInput.value;
    let data = await weatherData(selectedCity);
    renderWeather(data);

    setStorage(allPlants, selectedCity);
  } catch (error) {
    console.log(error.message);
  }
});

// Form validation events

plantNameInput.addEventListener("input", function () {
  nameError.textContent = validatePlantName(plantNameInput.value);
});

plantPriceInput.addEventListener("input", function () {
  priceError.textContent = validatePlantPrice(plantPriceInput.value);
});

plantQuantityInput.addEventListener("input", function () {
  quantityError.textContent = validatePlantQuantity(plantQuantityInput.value);
});

// Init

async function init() {
  const savedData = loadStorage();

  if (savedData && savedData.plants) {
    allPlants = savedData.plants;
  } else {
    const plants = await loadPlantesData();

    if (plants) {
      allPlants = plants;
      setStorage(allPlants, villeInput.value);
    }
  }

  if (savedData && savedData.city) {
    villeInput.value = savedData.city;
  }

  if (allPlants.length > 0) {
    renderTableauDeBoard(allPlants);
    displayFilteredPlants();
  }

  try {
    const data = await weatherData(villeInput.value);
    renderWeather(data);
  } catch (error) {
    console.log(error.message);
  }
}

init();
