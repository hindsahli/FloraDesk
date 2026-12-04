const plantsUrl = "http://localhost:3000/plants";
export async function getPlantsData() {
  const response = await fetch(plantsUrl);
  if (!response.ok) {
    throw new Error("Impossible de charger la liste des plantes.");
  }
  return response.json();
}

async function getCityCoordinates(city) {
  let coordinatesUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`;
  const response = await fetch(coordinatesUrl);
  const data = await response.json();

  return data;
}

async function cityData(city) {
  let data = await getCityCoordinates(city);
  let cityData = {
    latitude: data.results[0].latitude,
    longitude: data.results[0].longitude,
  };
  return cityData;
}

async function getWeather(city) {
  let cityCoordinates = await cityData(city);
  let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${cityCoordinates.latitude}&longitude=${cityCoordinates.longitude}&current=temperature_2m,precipitation,wind_speed_10m,weather_code`;
  const response = await fetch(weatherUrl);
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Impossible de récupérer la météo");
  }

  return data;
}

export async function weatherData(city) {
  let data = await getWeather(city);
  let weatherInformation = {
    temperature: data.current.temperature_2m,
    windSpeed: data.current.wind_speed_10m,
    precipitation: data.current.precipitation,
  };
  return weatherInformation;
}
