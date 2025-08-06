import { check } from "express-validator";
import { validationFunctor } from "../../../utils/validations/validationFunctor.js";

const validateCreateUser = validationFunctor([
  check("fullname").exists().trim().notEmpty(),
  check("phonenumber").exists().trim().notEmpty().isMobilePhone(),
  check("email").exists().trim().notEmpty().isEmail(),
  check("age").exists().notEmpty().isInt({ min: 18 }),
  check("password").exists().trim().notEmpty(),
  check("username").exists().trim().notEmpty(),
]).get();

const validateUpdateUserEmail = validationFunctor([
  check("newEmail").exists().trim().notEmpty().isEmail(),
]).get();

const validateUpdateUserPassword = validationFunctor([
  check("newPassword").exists().trim().notEmpty(),
]).get();

const validateUser = {
  validateCreateUser,
  validateUpdateUserEmail,
  validateUpdateUserPassword,
};

export default validateUser;
