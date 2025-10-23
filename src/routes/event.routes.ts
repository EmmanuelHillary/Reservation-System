import { Router } from 'express';
import { EventController } from '../controllers/event.controller';
import { createEventValidator } from '../validators/event.validator';

const router = Router();
const controller = new EventController();

router.post('/', createEventValidator, controller.createEvent);
router.get('/:id', controller.getEventById);
router.get('/:id/seats', controller.getAvailableSeats);
router.get('/', controller.getAllEvents);

export default router;