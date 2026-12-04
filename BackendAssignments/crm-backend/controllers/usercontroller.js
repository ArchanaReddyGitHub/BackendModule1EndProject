import usermodel from "../models/usermodel.js";

const getUsers = async (req, res) => {
    try {
        const users = await usermodel.find();
        res.json(users);
        res.send({
            success: true,
            message: "Users fetched successfully",
            data: users
        });
    } catch (e) {
        console.log('Error fetching users:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const getUserById = async (req, res) => {
    const userId = req.params.id;
    try {
        const userById = await usermodel.findById(userId);
        res.json(userById);
        res.send({
            success: true,
            message: "User fetched successfully",
            data: userById
        });
    } catch (e) {
        console.log('Error fetching user:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const postUser = async (req, res) => {
    try {
        const newUser = new usermodel({
            username: req.body.username,
            password: req.body.password,
            role: req.body.role
        });
        await newUser.save();
        res.json(newUser);
        res.send({
            success: true,
            message: "User created successfully",
            data: newUser
        });
    } catch (e) {
        console.log('Error creating user:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const patchUser = async (req, res) => {
    const userId = req.params.id;
    try {
        const updatedUser = await usermodel.findByIdAndUpdate(userId, {
            username: req.body.username,
            password: req.body.password,
            role: req.body.role
        }, {
            new: true
        });
        res.json(updatedUser);
        res.send({
            success: true,
            message: "User updated successfully",
            data: updatedUser
        });
    } catch (e) {
        console.log('Error updating user:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

const deleteUser = async (req, res) => {
    const userId = req.params.id;
    try {
        const deletedUser = await usermodel.findByIdAndDelete(userId);
        res.json(deletedUser);
        res.send({
            success: true,
            message: "User deleted successfully",
            data: deletedUser
        });
    } catch (e) {
        console.log('Error deleting user:', e);
        res.send({
            success: false,
            message: e.message
        });
    }
}

export {
    getUsers,
    getUserById,
    postUser,
    patchUser,
    deleteUser
};