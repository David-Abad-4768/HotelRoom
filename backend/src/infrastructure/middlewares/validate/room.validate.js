import { check } from "express-validator";
import { validationFunctor } from "../../../utils/validations/validationFunctor.js";
import { validateMongoId } from "../../../utils/validations/validateMongoId.js";

const validateGetRoom = validationFunctor([validateMongoId("id")]).get();

const validateCreateRoom = validationFunctor([
  check("type").exists().trim().notEmpty().withMessage("Room type is required"),
  check("capacity").exists().notEmpty().isInt({ min: 1 }),
  check("price").exists().notEmpty().isFloat({ min: 0 }),
  check("hotelid").exists().notEmpty().isMongoId(),
]).get();

const validateDeleteRoom = validationFunctor([validateMongoId("id")]).get();

const validateUpdateRoom = validationFunctor([
  validateMongoId("id"),
  check("type").optional().trim().notEmpty(),
  check("capacity").optional().isInt({ min: 1 }),
  check("price").optional().isFloat({ min: 0 }),
  check("hotelid").optional().notEmpty().isMongoId(),
]).get();

const validateRoom = {
  validateGetRoom,
  validateCreateRoom,
  validateDeleteRoom,
  validateUpdateRoom,
};

export default validateRoom;
