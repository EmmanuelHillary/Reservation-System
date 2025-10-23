import { EventController } from '../../src/controllers/event.controller';
import { EventService } from '../../src/services/event.service';
import { getMockReq, getMockRes } from '@jest-mock/express';

jest.mock('../../src/services/event.service');

describe('EventController', () => {
  let controller: EventController;
  let service: jest.Mocked<EventService>;

  beforeEach(() => {
    controller = new EventController();
    service = new (EventService as any)();
    (controller as any).service = service;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createEvent', () => {
    it('should call service.createEvent and return 201', async () => {
      const payload = { name: 'Test Event', total_seats: 100 };
      const req = getMockReq({ body: payload });
      const { res } = getMockRes();
      const serviceResponse = { success: true, data: {}, message: 'Event created' };

      service.createEvent.mockResolvedValue(serviceResponse as any);

      await controller.createEvent(req as any, res as any);

      expect(service.createEvent).toHaveBeenCalledWith(payload);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(serviceResponse);
    });
  });

  describe('getEventById', () => {
    it('should call service.getEventById and return 200', async () => {
      const req = getMockReq({ params: { id: '1' } });
      const { res } = getMockRes();
      const serviceResponse = { success: true, data: {}, message: 'Event found' };

      service.getEventById.mockResolvedValue(serviceResponse as any);

      await controller.getEventById(req as any, res as any);

      expect(service.getEventById).toHaveBeenCalledWith(1);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(serviceResponse);
    });
  });

  describe('getAvailableSeats', () => {
    it('should call service.getAvailableSeats and return 200', async () => {
      const req = getMockReq({ params: { id: '1' } });
      const { res } = getMockRes();
      const serviceResponse = { success: true, data: {}, message: 'Seats found' };

      service.getAvailableSeats.mockResolvedValue(serviceResponse as any);

      await controller.getAvailableSeats(req as any, res as any);

      expect(service.getAvailableSeats).toHaveBeenCalledWith(1);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(serviceResponse);
    });
  });

  describe('getAllEvents', () => {
    it('should call service.getAllEvents and return 200', async () => {
      const req = getMockReq();
      const { res } = getMockRes();
      const serviceResponse = { success: true, data: [], message: 'Events found' };

      service.getAllEvents.mockResolvedValue(serviceResponse as any);

      await controller.getAllEvents(req as any, res as any);

      expect(service.getAllEvents).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(serviceResponse);
    });
  });
});
