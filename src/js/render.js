import { references, unites, inventaire } from "./calculator.js";

const plantsCards = document.getElementById("plants-cards");

export function renderplantsCards(plants) {
  plantsCards.innerHTML = "";

  function stock(quantity) {
    if (quantity > 5) return "In stock";
    else return "Critical stock";
  }

  function translateName(name) {
    const names = {
      "Lavande Officinale": "English Lavender",
      "Menthe Verte": "Spearmint",
      "Menthe Poivrée": "Peppermint",
      "Basilic Grand Vert": "Sweet Basil",
      "Basilic Pourpre": "Purple Basil",
      "Romarin Officinal": "Rosemary",
      "Thym Commun": "Common Thyme",
      "Thym Citron": "Lemon Thyme",
      "Sauge Officinale": "Common Sage",
      "Persil Plat": "Flat-Leaf Parsley",
      "Persil Frisé": "Curly Parsley",
      "Coriandre Fraîche": "Fresh Coriander",
      "Ciboulette Commune": "Common Chives",
      "Verveine Odorante": "Lemon Verbena",
      "Origan Commun": "Common Oregano",
    };

    return names[name] || name;
  }

  function translateCategory(category) {
    const categories = {
      Aromatique: "Aromatic",
      "Plante d'intérieur": "Indoor Plant",
      "Arbre fruitier": "Fruit Tree",
      Succulente: "Succulent",
      "Plante ornementale": "Ornamental Plant",
    };

    return categories[category] || category;
  }

  function translateWatering(watering) {
    const wateringTypes = {
      Fréquent: "Frequent",
      Modéré: "Moderate",
      Rare: "Rare",
      Faible: "Low",
    };

    return wateringTypes[watering] || watering;
  }

  plants.forEach((plant) => {
    plantsCards.innerHTML += `
    <article
      id="${plant.id}"
      class="flex flex-col justify-between gap-1.5 rounded-t-[100px] md:rounded-t-[140px] rounded-b-[20px] border border-borderCoulor bg-surfaceCoulor p-3 md:p-4"
    >
      <div
        class="relative h-[170px] sm:h-[180px] md:h-[200px] overflow-hidden rounded-t-[90px] md:rounded-t-[120px] rounded-b-xl bg-[#CFDDBF]"
      >
        <p
          id="quantity"
          class="absolute top-2 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[10px] text-PrincipalCoulor font-bodyFont whitespace-nowrap ${plant.quantity > 5 ? "bg-[#E3EBD9]" : "bg-[#F6D5D0]"}"
        >
          ${stock(plant.quantity)}
        </p>

        <img
          src="${plant.image}"
          alt="${plant.scientificName}"
          class="h-full w-full object-cover"
        />
      </div>

      <div class="flex flex-col flex-1 justify-center items-center text-center gap-1.5">

        <h3
          class="mt-2 font-titleFont text-xl md:text-2xl text-PrincipalCoulor"
        >
          ${translateName(plant.name)}
        </h3>

        <p
          class="font-titleFont italic text-sm md:text-base text-secondCoulor"
        >
          ${plant.scientificName}
        </p>

        <p
          class="mt-1 font-bodyFont text-xs md:text-sm font-thin text-secondCoulor"
        >
          ${translateCategory(plant.category)} · ${plant.quantity} in stock · ${plant.price} DH
        </p>

        <p
          class="font-bodyFont text-xs md:text-sm font-thin text-secondCoulor"
        >
          Watering: ${translateWatering(plant.watering)}
        </p>

      </div>

      <div class="pt-3 flex flex-row justify-center gap-2">

        <button
          id="edit-${plant.id}"
          type="button"
          class="flex-1 min-w-0 rounded-full bg-pink border-2 border-transparent px-2 py-2.5 text-xs md:text-sm text-PrincipalCoulor font-bodyFont transition-all duration-300 ease-in-out hover:bg-[#F2DFF2] hover:border-[#BFA5BF]"
        >
          Edit
        </button>

        <button
          id="delete-${plant.id}"
          type="button"
          class="flex-1 min-w-0 rounded-full bg-surfaceCoulor border-[2px] border-[#857B72] px-2 py-2.5 text-xs md:text-sm text-PrincipalCoulor font-bodyFont transition-all duration-300 ease-in-out hover:bg-[#F2DFF2] hover:border-[#BFA5BF]"
        >
          Delete
        </button>

      </div>
    </article>
  `;
  });
}

export function renderDeleteConfirmation() {
  const confirmationContainer = document.getElementById("delete-confirmation");

  confirmationContainer.innerHTML = `
    <div class="bg-surfaceCoulor rounded-[30px] rounded-t-[100px] w-full max-w-sm p-8 pt-12 border border-borderCoulor">

      <p class="font-titleFont text-2xl text-PrincipalCoulor text-center mb-3 italic">
        Confirm deletion?
      </p>

      <p class="font-bodyFont text-sm font-thin text-secondCoulor text-center mb-7">
        Are you sure you want to delete this plant from your inventory?
      </p>

      <div class="flex justify-center gap-3">

        <button
          type="button"
          id="cancel-delete"
          class="rounded-full border-[2px] border-[#857B72] bg-surfaceCoulor px-6 py-3 text-sm text-PrincipalCoulor font-bodyFont transition-all duration-300 ease-in-out hover:bg-[#F2DFF2] hover:border-[#BFA5BF]"
        >
          Cancel
        </button>

        <button
          type="button"
          id="confirm-delete"
          class="rounded-full border-2 border-transparent bg-pink px-6 py-3 text-sm text-PrincipalCoulor font-bodyFont transition-all duration-300 ease-in-out hover:bg-[#F2DFF2] hover:border-[#BFA5BF]"
        >
          Confirm
        </button>

      </div>
    </div>
  `;
}

const temperature = document.getElementById("temperature");
const weatherDetails = document.getElementById("weather-details");
const weatherCondition = document.getElementById("weather-condition");

export function renderWeather(weatherData) {
  temperature.textContent = `${weatherData.temperature}°C`;
  weatherDetails.textContent = `Wind ${weatherData.windSpeed} km/h · Rain ${weatherData.precipitation} mm`;

  if (weatherData.precipitation > 0) {
    weatherCondition.textContent = "Rain expected: reduce outdoor watering.";
  } else if (weatherData.windSpeed > 30) {
    weatherCondition.textContent = "Strong winds: protect your plants.";
  } else if (weatherData.temperature > 30) {
    weatherCondition.textContent = "Hot weather: monitor soil moisture.";
  } else {
    weatherCondition.textContent =
      "Normal conditions: maintain appropriate watering.";
  }
}

export function renderTableauDeBoard(allPlants) {
  const referencesElement = document.getElementById("references");
  const referencesLoading = document.getElementById("references-loading");

  const unitesElement = document.getElementById("unites");
  const unitesLoading = document.getElementById("unites-loading");

  const inventaireElement = document.getElementById("inventaire");
  const inventaireLoading = document.getElementById("inventaire-loading");

  referencesElement.textContent = references(allPlants);
  referencesLoading.classList.add("hidden");

  unitesElement.textContent = unites(allPlants);
  unitesLoading.classList.add("hidden");

  inventaireElement.textContent = inventaire(allPlants);
  inventaireLoading.classList.add("hidden");
}
