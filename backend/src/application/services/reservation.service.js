import { Reservation } from "../../domain/models/index.js";

const createReservation = async (data) => {
  const {
    startdate,
    enddate,
    totalprice,
    namereservation,
    lastnamereservation,
    email,
    phone,
    userid,
    roomid,
  } = data;

  const reservationData = {
    startdate,
    enddate,
    totalprice,
    namereservation,
    lastnamereservation,
    email,
    phone,
    userid,
    roomid,
  };

  return await Reservation.create(reservationData);
};

const deleteReservation = async (id) => {
  const reservation = await Reservation.findByIdAndDelete(id);
  if (!reservation) {
    throw new Error("Reserva no encontrada");
  }
  return { message: "Reserva eliminada correctamente" };
};

const getReservationById = async (id) => {
  const reservation = await Reservation.findById(id)
    .populate("userid")
    .populate("roomid");
  if (!reservation) {
    throw new Error("Reservation not found");
  }
  return reservation;
};

const getAllReservations = async () => {
  const reservations = await Reservation.find()
    .populate("userid")
    .populate("roomid");
  return reservations;
};

const getAllReservationsByUser = async (userId) => {
  const reservations = await Reservation.find({ userid: userId })
    .populate("userid")
    .populate("roomid");
  return reservations;
};

const updateReservation = async (id, updateData) => {
  const reservation = await Reservation.findByIdAndUpdate(id, updateData);

  if (!reservation) {
    throw new Error("Reservation not found");
  }

  return { message: "Reservation updated successfully" };
};

const reservationService = {
  createReservation,
  deleteReservation,
  getReservationById,
  getAllReservations,
  getAllReservationsByUser,
  updateReservation,
};

export default reservationService;
