import { weatherData } from "./api.js";
import {renderWeather} from "./render.js"
const villeInput = document.getElementById("ville")

villeInput.addEventListener("change" , async function() {
let selectedCity = villeInput.value
let data = await weatherData(selectedCity)
renderWeather(data)
})
