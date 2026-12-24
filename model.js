import redis from "./config.js";

const getWeatherFromCache = async (city) => {

    const data = await redis.get(city);

    return data ? JSON.parse(data) : null;
};

const saveWeatherToCache = async (city, data) => {

    await redis.set(
        city,
        JSON.stringify(data),
        "EX",
        600      
    );
};

export {
    getWeatherFromCache,
    saveWeatherToCache
};