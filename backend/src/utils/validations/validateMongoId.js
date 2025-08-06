import { param } from "express-validator";

export const validateMongoId = (fieldName) =>
  param(fieldName)
    .exists()
    .notEmpty()
    .isMongoId()
    .withMessage(`${fieldName} must be a valid MongoDB ObjectID`);
