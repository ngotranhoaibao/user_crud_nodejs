import User from "../models/user.model.js";
import { success, error } from "../utils/response.js";
export const getAllUser = async (req, res) => {
  try {
    const user = await User.find();
    return success(res, "User fetched successfully", user);
  } catch (error) {
    error(res, error.message);
  }
};
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return error(res, "User not found", 404);
    }
    success(res, "User fetched successfully", user);
  } catch (err) {
    error(res, err.message);
  }
};
export const createUser = async (req, res) => {
  try {
    const { email } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return error(res, "user already exist", 400, "USER_ALREADY_EXIST");
    }
    const user = await User.create(req.body);
    return success(res, "User created successfully", user);
  } catch (error) {
    error(res, error.message);
  }
};

export const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!user) {
      return error(res, "User not found", 404);
    }
    success(res, "User updated successfully", user);
  } catch (err) {
    error(res, err.message);
  }
};
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return error(res, "User not found", 404);
    }
    success(res, "User deleted successfully");
  } catch (err) {
    error(res, err.message);
  }
};
