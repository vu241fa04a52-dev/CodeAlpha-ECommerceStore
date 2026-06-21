const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({

fullName: String,
mobile: String,
address: String,
city: String,
pincode: String,

total: Number,

orderDate:{
type: Date,
default: Date.now
}

});

module.exports = mongoose.model("Order", OrderSchema);