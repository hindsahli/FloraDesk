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

let allPlants = [];
let editingPlantId = null;

const plantForm = document.getElementById("plantForm");
const openForm = document.getElementById("openForm");
const plantFormContent = document.getElementById("plant-form-content");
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

function filterPlants(plants) {
  let filteredPlants = plants;

  filteredPlants = filteredPlants.filter((plant) => {
    return (
      plant.name.toLowerCase().includes(search.value.toLowerCase()) ||
      plant.scientificName.toLowerCase().includes(search.value.toLowerCase())
    );
  });

  if (categorieFilter.value !== "all") {
    filteredPlants = filteredPlants.filter((plant) => {
      return plant.category === categorieFilter.value;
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

  if (sort.value === "price-asc") {
    sortedPlants.sort((a, b) => {
      return a.price - b.price;
    });
  }

  if (sort.value === "qty-asc") {
    sortedPlants.sort((a, b) => {
      return a.quantity - b.quantity;
    });
  }

  return sortedPlants;
}

function displayFilteredPlants() {
  let filteredPlants = filterPlants(allPlants);
  let sortedPlants = sortPlants(filteredPlants);

  renderplantsCards(sortedPlants);
}

search.addEventListener("input", displayFilteredPlants);

categorieFilter.addEventListener("change", displayFilteredPlants);

sort.addEventListener("change", displayFilteredPlants);

openForm.addEventListener("click", function () {
  nameError.textContent = "";
  priceError.textContent = "";
  quantityError.textContent = "";
  editingPlantId = null;
  plantFormContent.reset();
  plantForm.classList.remove("hidden");
});

async function loadPlantesData() {
  try {
    const plants = await getPlantsData();
    return plants;
  } catch (error) {
    console.log(error.message);
  }
}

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
    plantToEdit.category = document.getElementById("plant-category").value;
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
      category: document.getElementById("plant-category").value,
      exposition: document.getElementById("plant-exposure").value,
      watering: document.getElementById("plant-watering").value,
      quantity: Number(document.getElementById("plant-quantity").value),
      price: Number(document.getElementById("plant-price").value),
      image: document.getElementById("plant-image").value,
    };
    allPlants.push(newPlant);
  }
  renderplantsCards(allPlants);
  renderTableauDeBoard(allPlants);
  handleEditButtons();
  handledeleteButtons();
  displayFilteredPlants();

  plantFormContent.reset();
  plantForm.classList.add("hidden");
});

function handleEditButtons() {
  allPlants.forEach((plant) => {
    const editButton = document.getElementById(`edit-${plant.id}`);
    editButton.addEventListener("click", function () {
      editingPlantId = plant.id;
      nameError.textContent = "";
      priceError.textContent = "";
      quantityError.textContent = "";
      plantForm.classList.remove("hidden");
      document.getElementById("plant-name").value = plant.name;
      document.getElementById("plant-scientific-name").value =
        plant.scientificName;
      document.getElementById("plant-category").value = plant.category;
      document.getElementById("plant-exposure").value = plant.exposition;
      document.getElementById("plant-watering").value = plant.watering;
      document.getElementById("plant-quantity").value = plant.quantity;
      document.getElementById("plant-price").value = plant.price;
      document.getElementById("plant-image").value = plant.image;
    });
  });
}

let deletedPlantId = null;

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

            document
              .getElementById("delete-confirmation")
              .classList.add("hidden");

            renderplantsCards(allPlants);
            renderTableauDeBoard(allPlants);
            handleEditButtons();
            handledeleteButtons();
          });
      });
    }
  });
}
villeInput.addEventListener("change", async function () {
  try {
    let selectedCity = villeInput.value;
    let data = await weatherData(selectedCity);
    renderWeather(data);
  } catch (error) {
    console.log(error.message);
  }
});

plantNameInput.addEventListener("input", function () {
  nameError.textContent = validatePlantName(plantNameInput.value);
});

plantPriceInput.addEventListener("input", function () {
  priceError.textContent = validatePlantPrice(plantPriceInput.value);
});

plantQuantityInput.addEventListener("input", function () {
  quantityError.textContent = validatePlantQuantity(plantQuantityInput.value);
});

async function init() {
  const plants = await loadPlantesData();
  if (plants) {
    allPlants = plants;
    renderplantsCards(allPlants);
    renderTableauDeBoard(allPlants);
    handleEditButtons();
    handledeleteButtons();
  }
}

init();
