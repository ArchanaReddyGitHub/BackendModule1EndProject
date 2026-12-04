import mongoose from "mongoose";

const dbcasesSchema = mongoose.Schema({
    customerid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "customer",
        required: true
    },
    assignedto: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    priority: {
        type: String
    },
    status: {
        type: String
    },
    created_at: {
        type: Date,
        default: Date.now
    }
})

const casemodel = mongoose.model("cases", dbcasesSchema);

export default casemodel;