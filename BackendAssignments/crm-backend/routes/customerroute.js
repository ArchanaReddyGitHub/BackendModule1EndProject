import express from "express";
import {
    getCustomers,
    getCustomerById,
    postCustomer,
    patchCustomer,
    deleteCustomer
} from "../controllers/customercontroller.js";

const customerRouter = express.Router();

customerRouter.post('/postCustomer', postCustomer);
customerRouter.get('/getCustomers', getCustomers);
customerRouter.get('/getCustomerById/:id', getCustomerById);
customerRouter.patch('/patchCustomer/:id', patchCustomer);
customerRouter.delete('/deleteCustomer/:id', deleteCustomer);

export default customerRouter;