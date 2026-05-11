require("dotenv").config({ quiet: true });
const express = require("express");
const app = express();
app.use(express.json());
const router = require("./routes");
const cloudConfig = require("./config/cloudinaryConfig");

// ------- Router ------
app.use(router);

// ------- Cloudinary config ------
cloudConfig()


// --------- Server listner ---------
app.listen(8000, () => {
  console.log("Server is running");
});
