import { Hotel } from "../../domain/models/index.js";

const createHotel = async (data) => {
  const hotel = await Hotel.create(data);

  return hotel;
};

const deleteHotel = async (id) => {
  return await Hotel.findByIdAndDelete(id);
};

const getHotelById = async (id) => {
  const hotel = await Hotel.findById(id).populate("rooms");

  if (!hotel) {
    throw new Error("Hotel not found");
  }

  return hotel;
};

const getAllHotels = async (
  filters = {},
  sortField = null,
  sortOrder = null,
  page = 1,
  limit = 10,
) => {
  const query = Object.entries(filters).reduce((acc, [key, value]) => {
    if (value) {
      acc[key] = ["name", "location"].includes(key)
        ? { $regex: value, $options: "i" }
        : key === "stars"
          ? Number(value)
          : value;
    }
    return acc;
  }, {});

  const sortOptions =
    sortField && sortOrder
      ? { [sortField]: sortOrder === "desc" ? -1 : 1 }
      : {};

  const skip = (Number(page) - 1) * Number(limit);
  const totalHotels = await Hotel.countDocuments(query);

  const hotels = await Hotel.find(query)
    .populate("rooms")
    .sort(sortOptions)
    .skip(skip)
    .limit(Number(limit));

  return {
    hotels,
    pagination: {
      total: totalHotels,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(totalHotels / limit),
    },
  };
};

const updateHotel = async (id, updateData) => {
  const restrictedFields = ["rooms"];

  restrictedFields.forEach((field) => delete updateData[field]);

  const hotel = await Hotel.findByIdAndUpdate(id, updateData);

  if (!hotel) {
    throw new Error("Hotel not found");
  }

  return { message: "Hotel updated successfully" };
};

const hotelService = {
  createHotel,
  deleteHotel,
  getHotelById,
  getAllHotels,
  updateHotel,
};

export default hotelService;
