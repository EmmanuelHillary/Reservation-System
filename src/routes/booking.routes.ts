import { Router } from 'express';
import { BookingController } from '../controllers/booking.controller';
import { createBookingValidator } from '../validators/booking.validator';

const router = Router();
const controller = new BookingController();

router.post('/reserve', createBookingValidator, controller.reserve);

export default router;