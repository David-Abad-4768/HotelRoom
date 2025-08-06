import express from "express";
import { authController } from "../../controllers/index.js";

const authRoutes = express.Router();

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Log in a user
 *     description: Authenticate a user by providing a username and password.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: finnisimo
 *               password:
 *                 type: string
 *                 example: FinnDavid1!
 *             required:
 *               - username
 *               - password
 *     responses:
 *       200:
 *         description: Successful login
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Login successful
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: 60d0fe4f5311236168a109ca
 *                     username:
 *                       type: string
 *                       example: finnisimo
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Authentication failed
 *       500:
 *         description: Server error
 */
authRoutes.post("/login", authController.loginUser);

/**
 * @swagger
 * /api/v1/auth/logout:
 *   post:
 *     summary: Log out a user
 *     description: Log out the authenticated user and clear the access token cookie.
 *     tags:
 *       - Authentication
 *     responses:
 *       200:
 *         description: Successful logout
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Logout successful
 */
authRoutes.post("/logout", authController.logoutUser);

/**
 * @swagger
 * /api/v1/auth/check:
 *   post:
 *     summary: Check user authentication status
 *     description: Verifies if the user is currently authenticated. If the user has a valid session (cookie), responds with 200; otherwise 401.
 *     tags:
 *       - Authentication
 *     responses:
 *       200:
 *         description: User is authenticated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User is authenticated
 *       401:
 *         description: User is not authenticated or session is invalid
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                   example: AuthenticationError
 *                 message:
 *                   type: string
 *                   example: User is not authenticated
 *                 statusCode:
 *                   type: integer
 *                   example: 401
 */
authRoutes.post("/check", authController.checkUser);

export { authRoutes };
