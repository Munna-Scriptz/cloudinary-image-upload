const cloudinary = require('cloudinary').v2;

const uploadImage = async (req, res) => {
  try {
    const image = req.file;

    // ------------ cloudinary ------------
    const base64String = image.buffer.toString("base64");
    const dataUrl = `data:${image.mimetype};base64,${base64String}`;
    const response = await cloudinary.uploader.upload(dataUrl, {
      asset_folder: "image/upload",
      folder: "upload",
    });
    
    // ----------- Success
    res.status(200).send({message: `Uploaded file to coudinary success. Your image link is - ${response.secure_url}`, });
  } catch (error) {
    res.status(500).send({ message: "Internal server error" });
  }
};

module.exports = { uploadImage };
