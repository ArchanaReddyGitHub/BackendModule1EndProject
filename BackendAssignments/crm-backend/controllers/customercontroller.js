import mongoose from "mongoose";
import customermodel from "../models/customermodel.js";

const getCustomers = async (req, res) => {
    try {
        const customers = await customermodel.find();
        res.json(customers);
        res.send({
            success: true,
            message: "Customers fetched successfully",
            data: customers
        });
    } catch (e) {
        console.log('Error fetching customers:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const getCustomerById = async (req, res) => {
    const customerId = req.params.id;
    try {

        const customer = await customermodel.findById(customerId);
        res.json(customer);

        if (customer) {
            res.send({
                success: true,
                message: "Customer  found",
                data: customer
            });
        } else {
            res.send({
                success: false,
                message: "Customer not found"
            });
        }

    } catch (e) {
        console.log('Error fetching customer:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const postCustomer = async (req, res) => {
    try {
        const newCustomer = new customermodel({
            customername: req.body.customername,
            contactinfo: req.body.contactinfo,
            status: req.body.status
        });
        await newCustomer.save();
        res.json({
            success: true,
            message: "Customer created successfully",
            data: newCustomer
        });
    } catch (e) {
        console.log('Error creating customer:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const patchCustomer = async (req, res) => {
    const customerId = req.params.id;
    const updateData = req.body;
    try {
        const updatedCustomer = await customermodel.findByIdAndUpdate(customerId, updateData);
        res.json(updatedCustomer);
        res.send({
            success: true,
            message: "Customer updated successfully",
            data: updatedCustomer
        });
    } catch (e) {
        console.log('Error updating customer:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const deleteCustomer = async (req, res) => {
    const customerId = req.params.id;
    try {
        const deletedCustomer = await customermodel.findByIdAndDelete(customerId);
        res.json(deletedCustomer);
        res.send({
            success: true,
            message: "Customer deleted successfully",
            data: deletedCustomer
        });
    } catch (e) {
        console.log('Error deleting customer:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

export {
    getCustomers,
    getCustomerById,
    postCustomer,
    patchCustomer,
    deleteCustomer
};