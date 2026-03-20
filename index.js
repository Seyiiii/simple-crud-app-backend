const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model.js");
const productRoute = require("./routes/product.route.js")
const app = express();


//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));


//routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
    res.send("Hello from Node API");
});





mongoose
    .connect("mongodb://127.0.0.1:27017/Simple-CRUD-App")
    .then(() => {
        console.log("Connected to local database!");
        app.listen(3005, () => {
            console.log("Server is running on port 3005");
        });
    })
    .catch(() => {
        console.log("Connection failed!");
    });
