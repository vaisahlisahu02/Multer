var ImageKit = require("imagekit");
require("dotenv").config()

var imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLICKEY,
  privateKey:process.env.IMAGEKIT_PRIVATEKEY,
  urlEndpoint: process.env.IMAGEKIT_URLENDPOINT,
});

async function uploadFile(file, fileName) {
  const result = await imagekit.upload({
    file,
    fileName,
    folder: "multer-images",
  });
  return result;
}

module.exports = uploadFile;
