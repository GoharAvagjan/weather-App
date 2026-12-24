import express from "express";
import getCityWeather from "./controller.js";

const router = express.Router();

//router.get("/", getCityWeather);
router.get("/weather", getCityWeather);

export default router;