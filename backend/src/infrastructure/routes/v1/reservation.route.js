import express from "express";
import { reservationController } from "../../controllers/index.js";
import isAuthenticate from "../../middlewares/authenticate/isAutheticate.js";

const reservationRoutes = express.Router();

/**
 * @swagger
 * tags:
 *   name: Reservations
 *   description: API for managing reservations
 */

/**
 * @swagger
 * /api/v1/reservations:
 *   post:
 *     summary: Create a new reservation
 *     tags: [Reservations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               startdate:
 *                 type: string
 *                 format: date
 *               enddate:
 *                 type: string
 *                 format: date
 *               totalprice:
 *                 type: number
 *               userid:
 *                 type: string
 *               roomid:
 *                 type: string
 *             required:
 *               - startdate
 *               - enddate
 *               - totalprice
 *               - userid
 *               - roomid
 *     responses:
 *       201:
 *         description: Reservation created successfully
 */

/**
 * @swagger
 * /api/v1/reservations/{id}:
 *   delete:
 *     summary: Delete a reservation
 *     tags: [Reservations]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Reservation ID
 *     responses:
 *       200:
 *         description: Reservation deleted successfully
 *       404:
 *         description: Reservation not found
 */

/**
 * @swagger
 * /api/v1/reservations/{id}:
 *   get:
 *     summary: Get a reservation by ID
 *     tags: [Reservations]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Reservation ID
 *     responses:
 *       200:
 *         description: Reservation retrieved successfully
 *       404:
 *         description: Reservation not found
 */

/**
 * @swagger
 * /api/v1/reservations:
 *   get:
 *     summary: Get all reservations
 *     tags: [Reservations]
 *     responses:
 *       200:
 *         description: List of reservations
 */

/**
 * @swagger
 * /api/v1/reservations:
 *   patch:
 *     summary: Update a reservation
 *     tags: [Reservations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *               startdate:
 *                 type: string
 *                 format: date
 *               enddate:
 *                 type: string
 *                 format: date
 *               totalprice:
 *                 type: number
 *               userid:
 *                 type: string
 *               roomid:
 *                 type: string
 *             required:
 *               - id
 *     responses:
 *       200:
 *         description: Reservation updated successfully
 *       404:
 *         description: Reservation not found
 */
reservationRoutes.post(
  "/",
  isAuthenticate,
  reservationController.createReservation,
);
reservationRoutes.delete(
  "/:id",
  isAuthenticate,
  reservationController.deleteReservation,
);
reservationRoutes.get(
  "/:id",
  isAuthenticate,
  reservationController.getReservationById,
);
reservationRoutes.get(
  "/",
  isAuthenticate,
  reservationController.getAllReservations,
);

reservationRoutes.get(
  "/all/:id",
  isAuthenticate,
  reservationController.getAllReservationsByUser,
);

reservationRoutes.patch(
  "/",
  isAuthenticate,
  reservationController.updateReservation,
);

export { reservationRoutes };
