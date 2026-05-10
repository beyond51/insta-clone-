const ImageKit = require("imagekit");

const imagekitInstance = new ImageKit({
  publicKey: process.env.IMAGE_PUBKEY,
  privateKey: process.env.IMAGE_PVTKEY,
  urlEndpoint: process.env.URL_END_POINT,
});

let sendtoImageKit = async (file, fileName) => {
  let options = {
    file,
    fileName,
  };
  return await imagekitInstance.upload(options);
};

module.exports = sendtoImageKit;
