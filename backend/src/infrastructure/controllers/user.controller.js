import { reply } from "../../utils/reply.js";
import { catchedAsync } from "../../utils/handleErrors/catchedAsync.js";
import { userService } from "../../application/services/index.js";

const createUser = async (req, res) => {
  const data = req.body;

  await userService.createUser(data);

  reply(res, 201);
};

const deleteUser = async (req, res) => {
  const userId = req.user.id;

  await userService.deleteUser(userId);

  reply(res, 204);
};

const getUserById = async (req, res) => {
  const userId = req.user.id;

  const user = await userService.getUserById(userId);

  reply(res, 200, user);
};

const getAllUsers = async (_req, res) => {
  const users = await userService.getAllUsers();

  reply(res, 200, users);
};

const updateUserPassword = async (req, res) => {
  const userId = req.user.id;
  const { newPassword } = req.body;

  await userService.updateUserPassword(userId, newPassword);

  reply(res, 204);
};

const updateUserEmail = async (req, res) => {
  const userId = req.user.id;
  const { newEmail } = req.body;

  await userService.updateUserPassword(userId, newEmail);

  reply(res, 204);
};

const updateUserRole = async (req, res) => {
  const { id, newRole } = req.body;

  await userService.updateUserRole(id, newRole);

  reply(res, 204);
};

const userController = {
  createUser: catchedAsync(createUser),
  deleteUser: catchedAsync(deleteUser),
  getUserById: catchedAsync(getUserById),
  getAllUsers: catchedAsync(getAllUsers),
  updateUserPassword: catchedAsync(updateUserPassword),
  updateUserEmail: catchedAsync(updateUserEmail),
  updateUserRole: catchedAsync(updateUserRole),
};

export default userController;
