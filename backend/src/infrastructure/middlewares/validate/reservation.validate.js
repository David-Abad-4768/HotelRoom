import { check } from "express-validator";
import { validationFunctor } from "../../../utils/validations/validationFunctor.js";
import { validateMongoId } from "../../../utils/validations/validateMongoId.js";

const validateGetReservation = validationFunctor([validateMongoId("id")]).get();

const validateCreateReservation = validationFunctor([
  check("startdate").exists().notEmpty().isISO8601(),
  check("enddate").exists().notEmpty().isISO8601(),
  check("enddate").custom((value, { req }) => {
    if (new Date(value) <= new Date(req.body.startdate)) {
      throw new Error("End date must be after start date");
    }
    return true;
  }),
  check("totalprice").exists().notEmpty().isFloat({ min: 0 }),
  check("userid").exists().notEmpty().isMongoId(),
  check("roomid").exists().notEmpty().isMongoId(),
]).get();

const validateDeleteReservation = validationFunctor([
  validateMongoId("id"),
]).get();

const validateUpdateReservation = validationFunctor([
  validateMongoId("id"),
  check("startdate").optional().isISO8601(),
  check("enddate").optional().isISO8601(),
  check("enddate")
    .optional()
    .custom((value, { req }) => {
      if (
        req.body.startdate &&
        new Date(value) <= new Date(req.body.startdate)
      ) {
        throw new Error("End date must be after start date");
      }
      return true;
    }),
  check("totalprice").optional().isFloat({ min: 0 }),
  check("userid").optional().notEmpty().isMongoId(),
  check("roomid").optional().notEmpty().isMongoId(),
]).get();

const validateReservation = {
  validateGetReservation,
  validateCreateReservation,
  validateDeleteReservation,
  validateUpdateReservation,
};

export default validateReservation;
