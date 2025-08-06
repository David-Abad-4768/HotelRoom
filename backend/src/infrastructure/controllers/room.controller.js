import { reply } from "../../utils/reply.js";
import { catchedAsync } from "../../utils/handleErrors/catchedAsync.js";
import { roomService } from "../../application/services/index.js";

const createRoom = async (req, res) => {
  const data = req.body;

  const room = await roomService.createRoom(data);

  reply(res, 201, room);
};

const deleteRoom = async (req, res) => {
  const { id } = req.params;

  await roomService.deleteRoom(id);

  reply(res, 204, { message: "Room deleted successfully" });
};

const getRoomById = async (req, res) => {
  const { id } = req.params;

  const room = await roomService.getRoomById(id);

  reply(res, 200, room);
};

const getAllRooms = async (req, res) => {
  const { hotelId, sortField, sortOrder, page, limit, ...filters } = req.query;

  const rooms = await roomService.getAllRooms(
    hotelId,
    filters,
    sortField || null,
    sortOrder || null,
    Number(page) || 1,
    Number(limit) || 10,
  );

  reply(res, 200, rooms);
};

const updateRoom = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  const room = await roomService.updateRoom(id, updateData);

  reply(res, 200, room);
};

const roomController = {
  createRoom: catchedAsync(createRoom),
  deleteRoom: catchedAsync(deleteRoom),
  getRoomById: catchedAsync(getRoomById),
  getAllRooms: catchedAsync(getAllRooms),
  updateRoom: catchedAsync(updateRoom),
};

export default roomController;
