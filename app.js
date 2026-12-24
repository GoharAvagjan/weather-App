import express from "express";
import config from "dotenv";
import router from "./router.js";
config.config();
const app = express();
app.use(express.json());
// Front-end files
app.use(express.static("public"));
// Front-end files
app.use("/", router);
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});// Backend routes
