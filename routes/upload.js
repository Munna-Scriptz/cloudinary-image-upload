const express = require("express");
const router = express.Router();
const multer = require("multer")
const upload = multer()
const { uploadImage } = require("../controller/uploadController");


// ----------- Routes -------------
router.post("/upload", upload.single("image"), uploadImage)





module.exports = router;
