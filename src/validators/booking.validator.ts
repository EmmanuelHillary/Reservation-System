import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { ValidationError } from '../utils/errors';

export const createBookingSchema = Joi.object({
  event_id: Joi.number().integer().positive().required().messages({
    'number.base': 'event_id must be a number',
    'number.integer': 'event_id must be an integer',
    'number.positive': 'event_id must be positive',
    'any.required': 'event_id is required',
  }),
  user_id: Joi.string().min(1).max(255).required().messages({
    'string.base': 'user_id must be a string',
    'string.empty': 'user_id cannot be empty',
    'string.min': 'user_id must be at least 1 character',
    'string.max': 'user_id must not exceed 255 characters',
    'any.required': 'user_id is required',
  }),
});

export const createBookingValidator = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const { error, value } = createBookingSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const errorMessage = error.details.map((detail) => detail.message).join(', ');
    throw new ValidationError(errorMessage, 'VALIDATION_ERROR');
  }

  req.body = value;
  next();
};