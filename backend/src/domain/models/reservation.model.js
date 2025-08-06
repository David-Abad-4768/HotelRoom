import mongoose from "mongoose";
const { Schema, model } = mongoose;

const reservationSchema = new Schema(
  {
    startdate: {
      type: Date,
      required: true,
    },
    enddate: {
      type: Date,
      required: true,
    },
    totalprice: {
      type: Number,
      required: true,
    },
    namereservation: {
      type: String,
      required: true,
    },
    lastnamereservation: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: Number,
      required: true,
    },
    userid: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    roomid: {
      type: Schema.Types.ObjectId,
      ref: "Room",
      required: true,
    },
  },
  { timestamps: true },
);

export default model("Reservation", reservationSchema);
