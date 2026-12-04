import mongoose from "mongoose";

const dbuserschema = mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String
    }
})

const usermodel = mongoose.model("user", dbuserschema);

export default usermodel;