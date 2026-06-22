require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const floodRoutes = require("./routes/floodroutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)

.then(()=>{

 console.log("MongoDB Connected");

})

.catch((err)=>{

 console.log(err);

});

app.use("/api",floodRoutes);

app.listen(5000,()=>{

 console.log("Server running on port 5000");

});