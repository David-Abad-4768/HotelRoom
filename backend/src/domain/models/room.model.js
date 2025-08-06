import mongoose from "mongoose";

const { Schema, model } = mongoose;

const roomSchema = new Schema(
  {
    type: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    hotelid: {
      type: Schema.Types.ObjectId,
      ref: "Hotel",
    },
    reservations: [
      {
        type: Schema.Types.ObjectId,
        ref: "Reservation",
      },
    ],
  },
  { timestamps: true },
);

export default model("Room", roomSchema);
