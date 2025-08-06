import { reply } from "../../utils/reply.js";
import { catchedAsync } from "../../utils/handleErrors/catchedAsync.js";
import { reservationService } from "../../application/services/index.js";

const createReservation = async (req, res) => {
  const data = req.body;

  const reservation = await reservationService.createReservation(data);

  reply(res, 201, reservation);
};

const deleteReservation = async (req, res) => {
  const { id } = req.params;

  await reservationService.deleteReservation(id);

  reply(res, 204, { message: "Reservation deleted successfully" });
};

const getReservationById = async (req, res) => {
  const { id } = req.params;

  const reservation = await reservationService.getReservationById(id);

  reply(res, 200, reservation);
};

const getAllReservations = async (_req, res) => {
  const reservations = await reservationService.getAllReservations();

  reply(res, 200, reservations);
};

const getAllReservationsByUser = async (req, res) => {
  const { id } = req.params;

  const reservations = await reservationService.getAllReservationsByUser(id);

  reply(res, 200, reservations);
};

const updateReservation = async (req, res) => {
  const { id, ...updateData } = req.body;

  const reservation = await reservationService.updateReservation(
    id,
    updateData,
  );

  reply(res, 200, reservation);
};

const reservationController = {
  createReservation: catchedAsync(createReservation),
  deleteReservation: catchedAsync(deleteReservation),
  getReservationById: catchedAsync(getReservationById),
  getAllReservations: catchedAsync(getAllReservations),
  getAllReservationsByUser: catchedAsync(getAllReservationsByUser),
  updateReservation: catchedAsync(updateReservation),
};

export default reservationController;
