import { Router } from 'express';
import bookingRoutes from './booking.routes';
import eventRoutes from './event.routes';
import userRoutes from './user.routes';

const router = Router();

router.use('/bookings', bookingRoutes);
router.use('/events', eventRoutes);
router.use('/users', userRoutes);

export default router;