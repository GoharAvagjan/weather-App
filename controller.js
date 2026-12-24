
import getWeather from "./service.js";

import {
    getWeatherFromCache,
    saveWeatherToCache
} from "./model.js";

const getCityWeather = async (req, res) => {
    try {
        let city = req.query.city;

        if (!city) {
            return res.status(400).json({
                message: "City is required"
            });
        }

        let cacheKey = `weather:${city.toLowerCase()}`;

        let cachedData = await getWeatherFromCache(cacheKey);

        if (cachedData) {
            return res.json({
                source: "Redis Cache",
                data: cachedData
            });
        }

        let weatherData = await getWeather(city);

        await saveWeatherToCache(cacheKey, weatherData);

        return res.json({
            source: "Weather API",
            data: weatherData
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export default getCityWeather;
