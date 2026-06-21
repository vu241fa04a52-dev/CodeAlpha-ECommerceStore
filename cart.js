const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  name: String,
  price: Number,
  qty: Number,
  bookingDate: String,
  deliveryDate: String
});

module.exports = mongoose.model("Cart", CartSchema);