import { BookingService } from '../../src/services/booking.service';
import { BookingRepository } from '../../src/repositories/booking.repository';
import { NotFoundError, ConflictError } from '../../src/utils/errors';

jest.mock('../../src/repositories/booking.repository');

describe('BookingService', () => {
  let service: BookingService;
  let repository: jest.Mocked<BookingRepository>;

  beforeEach(() => {
    service = new BookingService();
    repository = new (BookingRepository as any)();
    (service as any).repository = repository;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('reserveBooking', () => {
    const payload = { event_id: 1, user_id: '1' };

    it('should create a booking successfully', async () => {
      const event = { id: 1, name: 'Test Event', total_seats: 10 };
      const booking = { id: 1, ...payload, created_at: new Date(), updated_at: new Date() };

      repository.findEventById.mockResolvedValue(event as any);
      repository.findBookingByEventAndUser.mockResolvedValue(null);
      repository.getBookingCountForEvent.mockResolvedValue(5);
      repository.createBooking.mockResolvedValue(booking as any);

      const result = await service.reserveBooking(payload);

      expect(result).toEqual({
        success: true,
        data: {
          id: booking.id,
          event_id: booking.event_id,
          user_id: booking.user_id,
          created_at: booking.created_at,
          updated_at: booking.updated_at,
        },
        message: 'Booking created successfully',
      });
      expect(repository.findEventById).toHaveBeenCalledWith(payload.event_id);
      expect(repository.findBookingByEventAndUser).toHaveBeenCalledWith(payload.event_id, payload.user_id);
      expect(repository.getBookingCountForEvent).toHaveBeenCalledWith(payload.event_id);
      expect(repository.createBooking).toHaveBeenCalledWith(payload);
    });

    it('should throw NotFoundError if event is not found', async () => {
      repository.findEventById.mockResolvedValue(null);

      await expect(service.reserveBooking(payload)).rejects.toThrow(NotFoundError);
    });

    it('should throw ConflictError if booking already exists', async () => {
      const event = { id: 1, name: 'Test Event', total_seats: 10 };
      const existingBooking = { id: 1, ...payload };

      repository.findEventById.mockResolvedValue(event as any);
      repository.findBookingByEventAndUser.mockResolvedValue(existingBooking as any);

      await expect(service.reserveBooking(payload)).rejects.toThrow(ConflictError);
    });

    it('should throw ConflictError if no seats are available', async () => {
      const event = { id: 1, name: 'Test Event', total_seats: 10 };

      repository.findEventById.mockResolvedValue(event as any);
      repository.findBookingByEventAndUser.mockResolvedValue(null);
      repository.getBookingCountForEvent.mockResolvedValue(10);

      await expect(service.reserveBooking(payload)).rejects.toThrow(ConflictError);
    });
  });
});
