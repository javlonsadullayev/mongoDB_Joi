const { globalError } = require("shokhijakhon-error-handler");
const UserModel = require("../models/User.model");
const userValidator = require("../utils/userValidator");

module.exports = {
    async GET(req, res) {
        try {
            const { id } = req.params; 
            if (id) {
                const user = await UserModel.findById(id);
                if (!user) {
                    return res.status(404).json({ message: "User not found" });
                }
                return res.json(user);
            } else {
                const users = await UserModel.find();
                return res.json(users);
            }
        } catch (err) {
            return globalError(err, res);
        }
    },
    
    async POST(req, res) {
        try {
            const newUser = req.body;
            await userValidator.validateAsync(newUser);
            let insertUser = await UserModel.create(newUser);
            return res.status(201).json({ message: "User successfully created", status: 201, id: insertUser._id });
        } catch (err) {
            return globalError(err, res);
        }
    },
    
    async DELETE(req, res) {
        try {
            const { id } = req.params;
            const deletedUser = await UserModel.findByIdAndDelete(id);
            if (!deletedUser) {
                return res.status(404).json({ message: "User not found" });
            }
            return res.status(200).json({ message: "User successfully deleted", id });
        } catch (err) {
            return globalError(err, res);
        }
    },
    
    async PUT(req, res) {
        try {
            const { id } = req.params;
            const updates = req.body;

            await userValidator.validateAsync(updates); 
            const updatedUser = await UserModel.findByIdAndUpdate(id, updates, { new: true });

            if (!updatedUser) {
                return res.status(404).json({ message: "User not found" });
            }

            return res.status(200).json({ message: "User successfully updated", user: updatedUser });
        } catch (err) {
            return globalError(err, res);
        }
    }
}