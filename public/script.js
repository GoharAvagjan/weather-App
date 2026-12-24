const weatherForm = document.getElementById("weatherForm");
const weatherCard = document.getElementById("weatherCard");//
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");
const temperature = document.getElementById("temperature");
const source = document.getElementById("source");
const message = document.getElementById("message");
const weatherIcon = document.getElementById("weatherIcon");

// Ընտրում ենք նկարը՝ ըստ եղանակի
const getWeatherIcon = (code) => {

    if (code == 0) {
        return "☀️"; // Արևոտ
    }

    if ([1, 2].includes(code)) {
        return "🌤️"; // Մասամբ ամպամած
    }

    if (code === 3) {
        return "☁️"; // Ամպամած
    }

    if ([45, 48].includes(code)) {
        return "🌫️"; // Մառախուղ
    }

    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return "🌧️"; // Անձրև
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return "❄️"; // Ձյուն
    }

    if ([95, 96, 99].includes(code)) {
        return "⛈️"; // Ամպրոպ
    }

    return "🌤️";
};


// Երբ օգտատերը սեղմում է Search
weatherForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        message.textContent = "Please enter a city name!";
        return;
    }

    try {

        message.textContent = "Loading...";
        searchBtn.disabled = true;
        searchBtn.textContent = "Searching...";

        // Հարցում ենք ուղարկում Backend-ին
        const response = await fetch(
            `/weather?city=${encodeURIComponent(city)}`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Something went wrong");
        }

        // Ստանում ենք տվյալները
        const weather = result.data;
        

        // Ցուցադրում ենք քաղաքի տվյալները
        cityName.textContent = weather.city;
        countryName.textContent = weather.country;
        temperature.textContent = weather.temperature;

        // Փոխում ենք եղանակի պատկերը
        weatherIcon.textContent = getWeatherIcon(weather.weatherCode);

        // Ցույց ենք տալիս տվյալների աղբյուրը
        source.textContent = `Source: ${result.source}`;
        weatherCard.style.display = "block"; //
        message.textContent = "";

    } catch (error) {

        message.textContent = error.message;

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }

});

