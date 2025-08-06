import { reply } from "../../utils/reply.js";
import { catchedAsync } from "../../utils/handleErrors/catchedAsync.js";
import { hotelService } from "../../application/services/index.js";

const createHotel = async (req, res) => {
  const data = req.body;

  const hotel = await hotelService.createHotel(data);

  reply(res, 201, hotel);
};

const deleteHotel = async (req, res) => {
  const { id } = req.params;

  await hotelService.deleteHotel(id);

  reply(res, 204, { message: "Hotel deleted successfully" });
};

const getHotelById = async (req, res) => {
  const { id } = req.params;

  const hotel = await hotelService.getHotelById(id);

  reply(res, 200, hotel);
};

const getAllHotels = async (req, res) => {
  const { sortField, sortOrder, page, limit, ...filters } = req.query;

  const hotels = await hotelService.getAllHotels(
    filters,
    sortField || null,
    sortOrder || null,
    Number(page) || 1,
    Number(limit) || 10,
  );

  reply(res, 200, hotels);
};

const updateHotel = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  const hotel = await hotelService.updateHotel(id, updateData);

  reply(res, 200, hotel);
};

const hotelController = {
  createHotel: catchedAsync(createHotel),
  deleteHotel: catchedAsync(deleteHotel),
  getHotelById: catchedAsync(getHotelById),
  getAllHotels: catchedAsync(getAllHotels),
  updateHotel: catchedAsync(updateHotel),
};

export default hotelController;
