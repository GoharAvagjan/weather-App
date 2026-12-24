
import axios from "axios";

const getWeather = async (city) => {

    const geoResponse = await axios.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        {
            params: {
                name: city,
                count: 1,
                language: "en",
                format: "json"
            }
        }
    );

    const location = geoResponse.data.results?.[0];

    if (!location) {
        throw new Error("City not found");
    }

    const weatherResponse = await axios.get(
        "https://api.open-meteo.com/v1/forecast",
        {
            params: {
                latitude: location.latitude,
                longitude: location.longitude,
                current: "temperature_2m,weather_code" //փոխել եմ
            }
        }
    );

    return {
        city: location.name,
        country: location.country,
        temperature: weatherResponse.data.current.temperature_2m,
        weatherCode: weatherResponse.data.current.weather_code,
        unit: "celsius"
    };

};

export default getWeather;

