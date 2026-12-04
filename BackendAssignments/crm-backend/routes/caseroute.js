import express from "express";
import {
    getCases,
    getCaseById,
    postCase,
    patchCase,
    deleteCase
} from "../controllers/casescontroller.js";

const caserouter = express.Router();

caserouter.get('/getCases', getCases);
caserouter.get('/getCaseById/:id', getCaseById);
caserouter.post('/postCase', postCase);
caserouter.patch('/patchCase/:id', patchCase);
caserouter.delete('/deleteCase/:id', deleteCase);

export default caserouter;