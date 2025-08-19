const express = require("express");
const router = express.Router();
const multer = require("multer");
const uploadFile = require("../services/storage.service");


const upload = multer({ storage: multer.memoryStorage()});

router.post("/upload-image", upload.single("image"), async (req, res) => {
  try {
    const imageUrl = await uploadFile(
      req.file.buffer.toString("base64"),
      req.file.originalname
    );
    res
      .status(201)
      .json({ message: "file uploaded sucessfully", url: imageUrl.url });
  } catch (error) {
    console.log(error)
    res.status(400).json({message:"Error"});
  }
});

module.exports = router;
