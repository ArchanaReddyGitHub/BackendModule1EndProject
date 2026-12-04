import express from "express";
import {
    getUsers,
    getUserById,
    postUser,
    patchUser,
    deleteUser
} from "../controllers/usercontroller.js";

const userrouter = express.Router();

userrouter.get('/getUsers', getUsers);
userrouter.get('/getUserById/:id', getUserById);
userrouter.post('/postUser', postUser);
userrouter.patch('/patchUser/:id', patchUser);
userrouter.delete('/deleteUser/:id', deleteUser);

export default userrouter;