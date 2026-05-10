const { default: mongoose } = require("mongoose");

let productSchema = new mongoose.Schema({
  productname: String,
  productTitle: String,
  description: String,
  price: {
    currency: String,
    amount: Number,
  },
  category: String,
});

let productModel = mongoose.model("products", productSchema);
module.exports = productModel;
