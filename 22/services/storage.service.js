const Imagekit = require("imagekit");

const storageInstance = new Imagekit({
  publicKey: process.env.Imagekit_pub_key,
  privateKey: process.env.Imagekit_pvt_key,
  urlEndpoint: process.env.ImageKit_URL,
});

const sendtoImagekit = async (file, fileName) => {
  let option = {
    file,
    fileName,
  };
  return await storageInstance.upload(option);
};
module.exports = sendtoImagekit;
