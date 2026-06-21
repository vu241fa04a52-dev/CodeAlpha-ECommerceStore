const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const Product = require("./product");
const User = require("./user");
const Cart = require("./cart");
const Order = require("./order");

const app = express();
mongoose.connect(
"mongodb://yasaswinikallagunta3_db_user:novacart333@ac-y0es9e2-shard-00-00.wud5hwf.mongodb.net:27017,ac-y0es9e2-shard-00-01.wud5hwf.mongodb.net:27017,ac-y0es9e2-shard-00-02.wud5hwf.mongodb.net:27017/?ssl=true&replicaSet=atlas-6ynp5j-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => {
console.log("MongoDB Connected");
})
.catch((err) => {
console.log(err);
});

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

let cart = [];
app.get("/", (req, res) => {
res.sendFile(__dirname + "/signup.html");
});
app.post("/signup", async (req, res) => {

try {

const user = new User({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password
});

await user.save();

res.json({
    success: true,
    message: "Signup Successful"
});

}
catch(err){

res.json({
    success: false,
    message: err.message
});

}

});


// Get Cart Items
app.get("/products", async (req, res) => {

const products = await Product.find();

res.json(products);

});
app.get("/cart", async (req, res) => {

const cartItems = await Product.find({ _id: { $in: cart } });

res.json(cart);

});

app.post("/login", async (req, res) => {

const { email, password } = req.body;

const user = await User.findOne({
    email: email,
    password: password
});

if(user){

    res.json({
        success: true,
        message: "Login Success"
    });

}
else{

    res.json({
        success: false,
        message: "Invalid Email Or Password"
    });

}

});
app.post("/add-cart", async (req, res) => {

try {

const cartItem = new Cart({

name: req.body.name,
price: req.body.price,
qty: req.body.qty,
bookingDate: req.body.bookingDate,
deliveryDate: req.body.deliveryDate

});

await cartItem.save();

res.json({
success: true,
message: "Added To Cart"
});

}
catch(err){

res.json({
success: false,
message: err.message
});

}

});
app.post("/place-order", async (req, res) => {

try{

const order = new Order({

fullName:req.body.fullName,
mobile:req.body.mobile,
address:req.body.address,
city:req.body.city,
pincode:req.body.pincode,
total:req.body.total

});

await order.save();

res.json({
success:true,
message:"Order Placed"
});

}
catch(err){

res.json({
success:false,
message:err.message
});

}

});
// Remove Item
app.delete("/cart/:index", (req, res) => {

const index = req.params.index;

cart.splice(index, 1);

res.json({
    success: true,
    message: "Item Removed"
});

});

// Checkout
app.post("/checkout", (req, res) => {

cart = [];

res.json({
    success: true,
    message: "Order Placed Successfully"
});

});
app.get("/users", async (req, res) => {
const users = await User.find();
res.json(users);
});
app.get("/cart-items", async (req, res) => {

const items = await Cart.find();

res.json(items);

});
app.get("/orders", async (req, res) => {

const orders = await Order.find();

res.json(orders);

});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
