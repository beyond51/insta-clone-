const { default: mongoose } = require("mongoose");

let connectDb = async () => {
  try {
    mongoose.connect(process.env.Mongo_URI);
    console.log("db is running");
  } catch (error) {
    console.log("error in db", error);
  }
};

module.exports = connectDb;
