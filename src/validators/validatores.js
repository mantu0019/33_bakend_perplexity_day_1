import { body, validationResult } from "express-validator";

export function validate(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }
  next();
}

export const registerValidators = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("username is required")
    .isLength({ min: 3, max: 30 })
    .withMessage("username must be between 3 and 30 charactors")
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage(
      "username can only contain letter,number,symbol and underscore",
    ),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("please provide a valid email"),

  body("password")
    .notEmpty()
    .withMessage("password is required")
    .isLength({ min: 3 })
    .withMessage("password must be atleast 3 characters"),
  validate,
];

export const loginValidators = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("emai is requried")
    .isEmail()
    .withMessage("please provide a valid email"),
    
  body("password")
    .notEmpty()
    .withMessage("password is required")
    .isLength({ min: 3 })
    .withMessage("password must be atleast 3 characters"),
  validate,
];
