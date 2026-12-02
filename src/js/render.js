const temperature = document.getElementById("temperature");
const weatherDetails = document.getElementById("weather-details");
const weatherCondition = document.getElementById("weather-condition");

export function renderWeather(weatherData) {
  temperature.textContent = `${weatherData.temperature}°C`;
  weatherDetails.textContent = `Vent ${weatherData.windSpeed} km/h · Pluie ${weatherData.precipitation} mm`;

  if (weatherData.precipitation > 0) {
    weatherCondition.textContent =
      "Risque de pluie : réduire l'arrosage extérieur.";
  } else if (weatherData.temperature > 30) {
    weatherCondition.textContent =
      "Temps chaud : surveiller l'humidité du sol.";
  } else {
    weatherCondition.textContent =
      "Conditions normales : maintenir un arrosage adapté.";
  }
}
