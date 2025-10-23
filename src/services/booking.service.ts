import { BookingRepository } from "../repositories/booking.repository";
import { CreateBookingDTO, BookingResponse } from "../types/booking.types";
import {
  NotFoundError,
  ConflictError,
  InternalServerError,
} from "../utils/errors";
import { logger } from "../utils/logger";

export class BookingService {
  private repository: BookingRepository;

  constructor() {
    this.repository = new BookingRepository();
  }

  async reserveBooking(payload: CreateBookingDTO): Promise<BookingResponse> {
    try {
      const event = await this.repository.findEventById(payload.event_id);
      if (!event) {
        throw new NotFoundError(
          `Event with ID ${payload.event_id} not found`,
          "EVENT_NOT_FOUND"
        );
      }

      const existingBooking = await this.repository.findBookingByEventAndUser(
        payload.event_id,
        payload.user_id
      );

      if (existingBooking) {
        throw new ConflictError(
          `User ${payload.user_id} already has a booking for event ${payload.event_id}`,
          "DUPLICATE_BOOKING"
        );
      }

      const currentBookings = await this.repository.getBookingCountForEvent(
        payload.event_id
      );

      if (currentBookings >= event.total_seats) {
        throw new ConflictError(
          `No seats available for event ${payload.event_id}`,
          "NO_SEATS_AVAILABLE"
        );
      }

      const booking = await this.repository.createBooking(payload);

      logger.info(
        `Booking successful: User=${payload.user_id}, Event=${payload.event_id}, BookingID=${booking.id}`
      );

      return {
        success: true,
        data: {
          id: booking.id,
          event_id: booking.event_id,
          user_id: booking.user_id,
          created_at: booking.created_at,
          updated_at: booking.updated_at
        },
        message: "Booking created successfully",
      };
    } catch (error: any) {
      logger.error(`Booking service error: ${error.message}`);

      if (error.message === "EVENT_NOT_FOUND") {
        throw new NotFoundError(
          `Event with ID ${payload.event_id} not found`,
          "EVENT_NOT_FOUND"
        );
      }

      if (error.message === "USER_NOT_FOUND") {
        throw new NotFoundError(
          `User with ID ${payload.user_id} not found`,
          "USER_NOT_FOUND"
        );
      }

      if (error.message === "DUPLICATE_BOOKING") {
        throw new ConflictError(
          `User ${payload.user_id} already has a booking for event ${payload.event_id}`,
          "DUPLICATE_BOOKING"
        );
      }

      if (error.message === "NO_SEATS_AVAILABLE") {
        throw new ConflictError(
          `No seats available for event ${payload.event_id}`,
          "NO_SEATS_AVAILABLE"
        );
      }

      if (error instanceof NotFoundError || error instanceof ConflictError) {
        throw error;
      }

      throw new InternalServerError(
        "An error occurred while processing your booking"
      );
    }
  }
}
