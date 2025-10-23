import { BookingController } from '../../src/controllers/booking.controller';
import { BookingService } from '../../src/services/booking.service';
import { getMockReq, getMockRes } from '@jest-mock/express';

jest.mock('../../src/services/booking.service');

describe('BookingController', () => {
  let controller: BookingController;
  let service: jest.Mocked<BookingService>;

  beforeEach(() => {
    controller = new BookingController();
    service = new (BookingService as any)();
    (controller as any).service = service;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('reserve', () => {
    it('should call service.reserveBooking and return 201', async () => {
      const payload = { event_id: 1, user_id: 1 };
      const req = getMockReq({ body: payload });
      const { res } = getMockRes();
      const serviceResponse = { success: true, data: {}, message: 'Booking created' };

      service.reserveBooking.mockResolvedValue(serviceResponse as any);

      await controller.reserve(req as any, res as any);

      expect(service.reserveBooking).toHaveBeenCalledWith(payload);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(serviceResponse);
    });
  });
});
