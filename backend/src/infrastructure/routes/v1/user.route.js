import express from "express";
import { userController } from "../../controllers/index.js";
import isAuthenticate from "../../middlewares/authenticate/isAutheticate.js";
import { validateUser } from "../../middlewares/validate/index.js";

const userRoutes = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: API for managing users
 */

/**
 * @swagger
 * /api/v1/users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullname:
 *                 type: string
 *               phonenumber:
 *                 type: string
 *               email:
 *                 type: string
 *               age:
 *                 type: integer
 *               password:
 *                 type: string
 *               username:
 *                 type: string
 *               role:
 *                 type: string
 *             required:
 *               - fullname
 *               - phonenumber
 *               - email
 *               - age
 *               - password
 *               - username
 *               - role
 *     responses:
 *       201:
 *         description: User created successfully
 */

/**
 * @swagger
 * /api/v1/users/{id}:
 *   delete:
 *     summary: Delete a user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     summary: Get a user by ID
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: User found
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /api/v1/users/all:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of users
 */

/**
 * @swagger
 * /api/v1/users/password:
 *   patch:
 *     summary: Update user password
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               newPassword:
 *                 type: string
 *             required:
 *               - id
 *               - newPassword
 *     responses:
 *       200:
 *         description: Password updated successfully
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /api/v1/users/email:
 *   patch:
 *     summary: Update user email
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               newEmail:
 *                 type: string
 *             required:
 *               - id
 *               - newEmail
 *     responses:
 *       200:
 *         description: Email updated successfully
 *       404:
 *         description: User not found
 */
/**
 * @swagger
 * /api/v1/users/role:
 *   patch:
 *     summary: Update user role
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *               newRole:
 *                 type: string
 *             required:
 *               - id
 *               - newRole
 *     responses:
 *       200:
 *         description: Role updated successfully
 *       404:
 *         description: User not found
 */

userRoutes.post(
  "/",
  validateUser.validateCreateUser,
  userController.createUser,
);
userRoutes.delete("/:id", isAuthenticate, userController.deleteUser);
userRoutes.get("/", isAuthenticate, userController.getUserById);
userRoutes.get("/all", isAuthenticate, userController.getAllUsers);
userRoutes.patch(
  "/password",
  isAuthenticate,
  validateUser.validateUpdateUserPassword,
  userController.updateUserPassword,
);

userRoutes.patch(
  "/email",
  isAuthenticate,
  validateUser.validateUpdateUserEmail,
  userController.updateUserEmail,
);

userRoutes.patch("/role", isAuthenticate, userController.updateUserRole);

export { userRoutes };
