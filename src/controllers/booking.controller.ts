import { Request, Response } from 'express';
import { BookingService } from '../services/booking.service';
import { CreateBookingDTO } from '../types/booking.types';

export class BookingController {
  private service: BookingService;

  constructor() {
    this.service = new BookingService();
  }

  reserve = async (req: Request, res: Response): Promise<void> => {
    const payload: CreateBookingDTO = req.body;
    const result = await this.service.reserveBooking(payload);
    res.status(201).json(result);
  };
}