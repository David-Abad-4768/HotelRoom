import bcrypt from "bcrypt";
import { SALT_ROUNDS } from "../../config/config.js";
import { User } from "../../domain/models/index.js";

const createUser = async (data) => {
  const { fullname, phonenumber, email, age, password, username } = data;

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const userData = {
    fullname,
    phonenumber,
    email,
    age,
    password: hashedPassword,
    username,
    role: "admin",
  };

  const user = await User.create(userData);

  return user;
};

const deleteUser = async (id) => {
  await User.findByIdAndDelete(id);

  return { message: "User deleted successfully" };
};

const getUserById = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

const getAllUsers = async () => {
  return await User.find({});
};

const updateUserEmail = async (id, newEmail) => {
  const user = await User.findByIdAndUpdate(id, { email: newEmail });

  if (!user) {
    throw new Error("User not found");
  }

  return { message: "User email updated successfully" };
};

const updateUserPassword = async (id, newPassword) => {
  const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);

  const user = await User.findByIdAndUpdate(id, { password: hashedPassword });

  if (!user) {
    throw new Error("User not found");
  }

  return { message: "Password updated successfully" };
};

const updateUserRole = async (id, newRole) => {
  const user = await User.findByIdAndUpdate(id, { role: newRole });

  if (!user) {
    throw new Error("User not found");
  }
  return { message: "User role updated successfully" };
};

const userService = {
  createUser,
  deleteUser,
  getUserById,
  getAllUsers,
  updateUserPassword,
  updateUserEmail,
  updateUserRole,
};

export default userService;
