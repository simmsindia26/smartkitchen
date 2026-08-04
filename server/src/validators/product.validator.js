import { body } from "express-validator";

export const createProductValidation = [

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Product name is required"),

  body("category")
    .notEmpty()
    .withMessage("Category is required"),

  body("mrp")
    .isFloat({ min: 0 })
    .withMessage("MRP must be greater than 0"),

  body("salePrice")
    .isFloat({ min: 0 })
    .withMessage("Sale Price must be greater than 0"),

  body("stock")
    .isInt({ min: 0 })
    .withMessage("Stock cannot be negative"),

];