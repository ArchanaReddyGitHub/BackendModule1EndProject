import casemodel from "../models/casesmodel.js";


const getCases = async (req, res) => {
    try {
        const cases = await casemodel.find();
        res.json(cases);
        res.send({
            success: true,
            message: "Cases fetched successfully",
            data: cases
        });
    } catch (e) {
        console.log('Error fetching cases:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const getCaseById = async (req, res) => {
    const caseId = req.params.id;
    try {
        const caseById = await casemodel.findById(caseId);
        res.json(caseById);
        res.send({
            success: true,
            message: "Case fetched successfully",
            data: caseById
        });
    } catch (e) {
        console.log('Error fetching case:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const postCase = async (req, res) => {
    try {
        const newCase = new casemodel({
            customerid: req.body.customerid,
            assignedto: req.body.assignedto,
            priority: req.body.priority,
            status: req.body.status,
            created_at: req.body.created_at
        });
        await newCase.save();
        res.send({
            success: true,
            message: "Case added successfully",
            data: newCase
        });
    } catch (e) {
        console.log('Error adding case:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const patchCase = async (req, res) => {
    const caseId = req.params.id;
    try {
        const updatedCase = await casemodel.findByIdAndUpdate(caseId, {
                $set: req.body
            }, {
                new: true,
                runValidators: true
            }

        );
        if (updatedCase) {
            res.json({
                success: true,
                message: "Case updated successfully",
                data: updatedCase
            });
        } else {
            res.status(404).json({
                success: false,
                message: "Case not found"
            });
        }
    } catch (e) {
        console.log('Error updating case:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const deleteCase = async (req, res) => {
    const caseId = req.params.id;
    try {
        const foundCase = await casemodel.findByIdAndDelete(caseId);
        res.send({
            success: true,
            message: "Case deleted successfully",
            data: foundCase
        });
    } catch (e) {
        console.log('Error deleting case:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

export {
    getCases,
    getCaseById,
    postCase,
    patchCase,
    deleteCase
}