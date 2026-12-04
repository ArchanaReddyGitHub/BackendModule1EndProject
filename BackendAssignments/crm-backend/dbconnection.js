import mongoose from "mongoose";

const dbconnect = mongoose.connect("mongodb+srv://archanacrmsystem:archana1234567@cluster0.4786xfo.mongodb.net/crmsystemdb").then(() => console.log("Database connected")).catch((e) => console.log("Database connection error", e));

export default dbconnect;