import { check } from "express-validator";
import { validationFunctor } from "../../../utils/validations/validationFunctor.js";
import { validateMongoId } from "../../../utils/validations/validateMongoId.js";

const validateGetHotel = validationFunctor([validateMongoId("id")]).get();

const validateCreateHotel = validationFunctor([
  check("name")
    .exists()
    .trim()
    .notEmpty()
    .withMessage("Hotel name is required"),
  check("location")
    .optional()
    .trim()
    .isString()
    .withMessage("Location must be a valid string"),
  check("stars")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Stars must be an integer between 1 and 5"),
  check("image")
    .optional()
    .trim()
    .isURL()
    .withMessage("Image must be a valid URL"),
]).get();

const validateDeleteHotel = validationFunctor([validateMongoId("id")]).get();

const validateUpdateHotel = validationFunctor([
  validateMongoId("id"),
  check("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Hotel name must not be empty"),
  check("location")
    .optional()
    .trim()
    .isString()
    .withMessage("Location must be a valid string"),
  check("stars")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Stars must be an integer between 1 and 5"),
  check("image")
    .optional()
    .trim()
    .isURL()
    .withMessage("Image must be a valid URL"),
]).get();

const validateHotel = {
  validateGetHotel,
  validateCreateHotel,
  validateDeleteHotel,
  validateUpdateHotel,
};

export default validateHotel;
