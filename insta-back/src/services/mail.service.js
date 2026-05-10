const nodemailer = require("nodemailer");

const transpoter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "keshav3302@gmail.com",
    pass: "khnrlhfzaitrqnsh",
  },
});

const sendmailto = async (to, subject, text) => {
  let options = {
    from: "keshav3302@gmail.com",
    to,
    subject,
    text,
  };
  console.log(options);
  return await transpoter.sendMail(options);
};

module.exports = sendmailto;
