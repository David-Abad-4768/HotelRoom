import express from "express";
import { hotelController } from "../../controllers/index.js";
import isAuthenticate from "../../middlewares/authenticate/isAutheticate.js";
import isAuthorizeRole from "../../middlewares/authenticate/isAutheticateRole.js";

const hotelRoutes = express.Router();

/**
 * @swagger
 * tags:
 *   name: Hotels
 *   description: API for managing hotels
 */

/**
 * @swagger
 * /api/v1/hotels:
 *   post:
 *     summary: Create a new hotel
 *     tags: [Hotels]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               location:
 *                 type: string
 *               stars:
 *                 type: integer
 *               image:
 *                 type: string
 *             required:
 *               - name
 *     responses:
 *       201:
 *         description: Hotel created successfully
 */

/**
 * @swagger
 * /api/v1/hotels/{id}:
 *   delete:
 *     summary: Delete a hotel
 *     tags: [Hotels]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Hotel ID
 *     responses:
 *       200:
 *         description: Hotel deleted successfully
 *       404:
 *         description: Hotel not found
 */

/**
 * @swagger
 * /api/v1/hotels/{id}:
 *   get:
 *     summary: Get a hotel by ID
 *     tags: [Hotels]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Hotel ID
 *     responses:
 *       200:
 *         description: Hotel retrieved successfully
 *       404:
 *         description: Hotel not found
 */

/**
 * @swagger
 * /api/v1/hotels:
 *   get:
 *     summary: Get all hotels with optional filters, sorting, and pagination
 *     tags: [Hotels]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Filter hotels by name (partial match)
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *         description: Filter hotels by location (partial match)
 *       - in: query
 *         name: stars
 *         schema:
 *           type: integer
 *         description: Filter hotels by number of stars
 *       - in: query
 *         name: sortField
 *         schema:
 *           type: string
 *         description: Field to sort by (e.g., "stars", "name")
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: Sort order (ascending or descending)
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of hotels per page
 *     responses:
 *       200:
 *         description: List of hotels with pagination
 */

/**
 * @swagger
 * /api/v1/hotels/{id}:
 *   put:
 *     summary: Update a hotel
 *     tags: [Hotels]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Hotel ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               location:
 *                 type: string
 *               stars:
 *                 type: integer
 *               image:
 *                 type: string
 *     responses:
 *       200:
 *         description: Hotel updated successfully
 *       404:
 *         description: Hotel not found
 */

hotelRoutes.post("/", hotelController.createHotel);
hotelRoutes.delete(
  "/:id",
  isAuthenticate,
  isAuthorizeRole(["admin"]),
  hotelController.deleteHotel,
);
hotelRoutes.get("/:id", hotelController.getHotelById);
hotelRoutes.get("/", hotelController.getAllHotels);
hotelRoutes.put(
  "/:id",
  isAuthenticate,
  isAuthorizeRole(["admin"]),
  hotelController.updateHotel,
);

export { hotelRoutes };
