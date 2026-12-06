import { getPlantsData, weatherData } from "./api.js";
import {
  renderplantsCards,
  renderWeather,
  renderTableauDeBoard,
  renderDeleteConfirmation,
} from "./render.js";

let allPlants = [];
let editingPlantId = null;

const plantForm = document.getElementById("plantForm");
const openForm = document.getElementById("openForm");
const plantFormContent = document.getElementById("plant-form-content");
const villeInput = document.getElementById("ville");

openForm.addEventListener("click", function () {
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

  plantFormContent.reset();
  plantForm.classList.add("hidden");
});

function handleEditButtons() {
  allPlants.forEach((plant) => {
    const editButton = document.getElementById(`edit-${plant.id}`);
    editButton.addEventListener("click", function () {
      editingPlantId = plant.id;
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
