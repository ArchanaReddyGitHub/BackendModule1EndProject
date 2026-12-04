import mongoose from "mongoose";

const dbcustomerSchema = mongoose.Schema({
    customername: {
        type: String,
        required: true
    },
    contactinfo: {
        type: String
    },
    status: {
        type: String
    }

});

const customermodel = mongoose.model("customer", dbcustomerSchema);
export default customermodel;