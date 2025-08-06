import { Room } from "../../domain/models/index.js";

const createRoom = async (data) => {
  const room = await Room.create(data);

  return room;
};

const deleteRoom = async (id) => {
  return await Room.findByIdAndDelete(id);
};

const getRoomById = async (id) => {
  const room = await Room.findById(id)
    .populate("hotelid")
    .populate("reservations");
  if (!room) {
    throw new Error("Room not found");
  }
  return room;
};

const getAllRooms = async (
  hotelId,
  filters = {},
  sortField = null,
  sortOrder = null,
  page = 1,
  limit = 10,
) => {
  const query = Object.entries(filters).reduce((acc, [key, value]) => {
    if (value) {
      acc[key] = ["type"].includes(key)
        ? { $regex: value, $options: "i" }
        : ["capacity", "price", "quantity"].includes(key)
          ? Number(value)
          : value;
    }
    return acc;
  }, {});

  query.hotelid = hotelId;

  const sortOptions =
    sortField && sortOrder
      ? { [sortField]: sortOrder === "desc" ? -1 : 1 }
      : {};

  const skip = (Number(page) - 1) * Number(limit);
  const totalRooms = await Room.countDocuments(query);

  const rooms = await Room.find(query)
    .select("type capacity price quantity description image hotelid")
    .sort(sortOptions)
    .skip(skip)
    .limit(Number(limit));

  return {
    rooms,
    pagination: {
      total: totalRooms,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(totalRooms / limit),
    },
  };
};

const updateRoom = async (id, updateData) => {
  const restrictedFields = ["hotelid", "reservations"];

  restrictedFields.forEach((field) => delete updateData[field]);

  const room = await Room.findByIdAndUpdate(id, updateData);

  if (!room) {
    throw new Error("Room not found");
  }

  return { message: "Room updated successfully" };
};

const roomService = {
  createRoom,
  deleteRoom,
  getRoomById,
  getAllRooms,
  updateRoom,
};

export default roomService;
