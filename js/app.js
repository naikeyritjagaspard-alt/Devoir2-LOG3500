const form = document.getElementById("weatherForm");
const input = document.getElementById("city");
const errorMessage = document.getElementById("errorMessage");
const loading = document.getElementById("loading");
const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const country = document.getElementById("country");
const temperature = document.getElementById("temperature");
const wind = document.getElementById("wind");
const weatherDescription = document.getElementById("weatherDescription");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const city = input.value.trim();

    errorMessage.textContent = "";
    weatherCard.hidden = true;

    if (city === "") {

        input.setAttribute("aria-invalid", "true");
        errorMessage.textContent = "Veuillez entrer une ville.";

        return;
    }

    input.setAttribute("aria-invalid", "false");

    loading.hidden = false;

    try {

        const geoResponse = await 
fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);

        const geoData = await geoResponse.json();

        if (!geoData.results) {

            loading.hidden = true;

            errorMessage.textContent = "Aucun résultat trouvé.";

            return;
        }

        const place = geoData.results[0];

        const latitude = place.latitude;
        const longitude = place.longitude;

        const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);

        const weatherData = await weatherResponse.json();

        cityName.textContent = place.name;
        country.textContent = place.country;
        temperature.textContent = weatherData.current_weather.temperature;
        wind.textContent = weatherData.current_weather.windspeed;
        weatherDescription.textContent = getWeatherDescription(weatherData.current_weather.weathercode);

        weatherCard.hidden = false;

    } catch (error) {

        errorMessage.textContent = "Connexion impossible.";

    } finally {

        loading.hidden = true;

    }

});

function getWeatherDescription(code) {

    switch (code) {

        case 0:
            return "Ensoleillé";

        case 1:
            return "Principalement ensoleillé";

        case 2:
            return "Partiellement nuageux";

        case 3:
            return "Nuageux";

        case 45:
        case 48:
            return "Brouillard";

        case 51:
        case 53:
        case 55:
            return "Bruine";

        case 61:
            return "Pluie légère";

        case 63:
            return "Pluie";

        case 65:
            return "Forte pluie";

        case 71:
        case 73:
        case 75:
            return "Neige";

        case 80:
        case 81:
            return "Averses";

        case 95:
            return "Orage";

        default:
            return "Information indisponible";
    }

}