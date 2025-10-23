import { Request, Response, NextFunction } from "express";
import Joi from "joi";
import { ValidationError } from "../utils/errors";

export const createEventSchema = Joi.object({
  name: Joi.string().min(1).max(255).required().messages({
    "string.base": "name must be a string",
    "string.empty": "name cannot be empty",
    "string.min": "name must be at least 1 character",
    "string.max": "name must not exceed 255 characters",
    "any.required": "name is required",
  }),
  total_seats: Joi.number().integer().positive().required().messages({
    "number.base": "total_seats must be a number",
    "number.integer": "total_seats must be an integer",
    "number.positive": "total_seats must be positive",
    "any.required": "total_seats is required",
  }),
});

export const createEventValidator = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const { error, value } = createEventSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const errorMessage = error.details
      .map((detail) => detail.message)
      .join(", ");
    throw new ValidationError(errorMessage, "VALIDATION_ERROR");
  }

  req.body = value;
  next();
};
