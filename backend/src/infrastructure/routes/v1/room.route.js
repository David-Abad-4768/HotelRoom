import express from "express";
import { roomController } from "../../controllers/index.js";
import isAuthenticate from "../../middlewares/authenticate/isAutheticate.js";
import isAuthorizeRole from "../../middlewares/authenticate/isAutheticateRole.js";

const roomRoutes = express.Router();

/**
 * @swagger
 * tags:
 *   name: Rooms
 *   description: API for managing rooms
 */

/**
 * @swagger
 * /api/v1/rooms:
 *   post:
 *     summary: Create a new room
 *     tags: [Rooms]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *               capacity:
 *                 type: integer
 *               price:
 *                 type: number
 *               hotelid:
 *                 type: string
 *             required:
 *               - type
 *               - capacity
 *               - price
 *               - hotelid
 *     responses:
 *       201:
 *         description: Room created successfully
 */

/**
 * @swagger
 * /api/v1/rooms/{id}:
 *   delete:
 *     summary: Delete a room
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Room ID
 *     responses:
 *       200:
 *         description: Room deleted successfully
 *       404:
 *         description: Room not found
 */

/**
 * @swagger
 * /api/v1/rooms/{id}:
 *   get:
 *     summary: Get a room by ID
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Room ID
 *     responses:
 *       200:
 *         description: Room retrieved successfully
 *       404:
 *         description: Room not found
 */

/**
 * @swagger
 * /api/v1/rooms:
 *   get:
 *     summary: Get all rooms
 *     tags: [Rooms]
 *     responses:
 *       200:
 *         description: List of rooms
 */

/**
 * @swagger
 * /api/v1/rooms/{id}:
 *   put:
 *     summary: Update room details
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Room ID to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *               capacity:
 *                 type: integer
 *               price:
 *                 type: number
 *     responses:
 *       200:
 *         description: Room updated successfully
 *       404:
 *         description: Room not found
 */

roomRoutes.post("/", roomController.createRoom);
roomRoutes.delete(
  "/:id",
  isAuthenticate,
  isAuthorizeRole(["admin"]),
  roomController.deleteRoom,
);
roomRoutes.get("/:id", roomController.getRoomById);
roomRoutes.get("/", roomController.getAllRooms);
roomRoutes.put("/:id", isAuthenticate, roomController.updateRoom);

export { roomRoutes };
