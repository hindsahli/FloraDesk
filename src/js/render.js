import { references, unites, inventaire } from "./calculator.js";

const plantsCards = document.getElementById("plants-cards");

export function renderplantsCards(plants) {
  plantsCards.innerHTML = "";

  function stock(quantite) {
    if (quantite > 5) return "en stock";
    else return "stock critique";
  }

  plants.forEach((plant) => {
    plantsCards.innerHTML += `
    <article
      id="${plant.id}"
      class="flex flex-col gap-1.5 rounded-t-[100px] md:rounded-t-[140px] rounded-b-[20px] border border-borderCoulor bg-surfaceCoulor p-3 md:p-4"
    >
      <div
        class="relative h-[150px] md:h-[200px] overflow-hidden rounded-t-[90px] md:rounded-t-[120px] rounded-b-xl bg-[#CFDDBF]"
      >
        <p
          class="absolute top-2 left-1/2 -translate-x-1/2 rounded-full bg-pink px-3 py-1 text-[10px] text-PrincipalCoulor font-bodyFont"
        >
          ${stock(plant.quantity)}
        </p>

        <img
          src="${plant.image}"
          alt="${plant.scientificName}"
          class="h-full w-full object-cover"
        />
      </div>

      <h3
        class="mt-2 text-center font-titleFont text-xl md:text-2xl text-PrincipalCoulor"
      >
        ${plant.name}
      </h3>

      <p
        class="text-center font-titleFont italic text-sm md:text-base text-secondCoulor"
      >
        ${plant.scientificName}
      </p>

      <p
        class="mt-1 text-center font-bodyFont text-[10px] md:text-sm font-thin text-secondCoulor"
      >
        ${plant.category} · ${plant.quantity} en stock · ${plant.price} DH
      </p>

      <p
        class="text-center font-bodyFont text-[10px] md:text-sm font-thin text-secondCoulor"
      >
        Arrosage : ${plant.watering}
      </p>

      <div class="mt-2 flex flex-col md:flex-row justify-center gap-2">
        <button
          id="edit-${plant.id}"
          type="button"
          class="rounded-full border border-borderCoulor px-2 md:px-4 py-2 text-xs md:text-sm text-PrincipalCoulor font-bodyFont"
        >
          Modifier
        </button>

        <button
          id="delete-${plant.id}"
          type="button"
         class="rounded-full border border-borderCoulor px-2 md:px-4 py-2 text-xs md:text-sm text-PrincipalCoulor font-bodyFont"
        >
          Supprimer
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
        Confirmer la suppression ?
      </p>

      <p class="font-bodyFont text-sm font-thin text-secondCoulor text-center mb-7">
        Êtes-vous sûr de vouloir supprimer cette plante de votre inventaire ?
      </p>

      <div class="flex justify-center gap-3">

        <button
          type="button"
          id="cancel-delete"
          class="rounded-full border border-borderCoulor bg-pink px-6 py-3 text-sm text-PrincipalCoulor font-bodyFont"
        >
          Annuler
        </button>

        <button
          type="button"
          id="confirm-delete"
          class="rounded-full border border-borderCoulor bg-pink px-6 py-3 text-sm text-PrincipalCoulor font-bodyFont"
        >
          Confirmer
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
  weatherDetails.textContent = `Vent ${weatherData.windSpeed} km/h · Pluie ${weatherData.precipitation} mm`;

  if (weatherData.precipitation > 0) {
    weatherCondition.textContent =
      "Risque de pluie : réduire l'arrosage extérieur.";
  } else if (weatherData.windSpeed > 30) {
    weatherCondition.textContent = "Vent fort : protégez vos plantes.";
  } else if (weatherData.temperature > 30) {
    weatherCondition.textContent =
      "Temps chaud : surveiller l'humidité du sol.";
  } else {
    weatherCondition.textContent =
      "Conditions normales : maintenir un arrosage adapté.";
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
