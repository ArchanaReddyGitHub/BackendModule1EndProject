import express from "express";
import mongoose from "mongoose";
import dbconnect from "./dbconnection.js";
import userrouter from "./routes/userroute.js";
import customerRouter from "./routes/customerroute.js";
import caserouter from "./routes/caseroute.js";


const app = express();

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.get('/', (req, res) => {
    res.send("welcome to CRM Syatem backend");
})

app.use('/user', userrouter);
app.use('/customer', customerRouter);
app.use('/case', caserouter);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
})