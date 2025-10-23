import { EventService } from '../../src/services/event.service';
import { EventRepository } from '../../src/repositories/event.repository';
import { NotFoundError } from '../../src/utils/errors';

jest.mock('../../src/repositories/event.repository');

describe('EventService', () => {
  let service: EventService;
  let repository: jest.Mocked<EventRepository>;

  beforeEach(() => {
    service = new EventService();
    repository = new (EventRepository as any)();
    (service as any).repository = repository;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createEvent', () => {
    it('should create an event successfully', async () => {
      const eventData = { name: 'Test Event', total_seats: 100 };
      const createdEvent = { id: 1, ...eventData, created_at: new Date(), updated_at: new Date() };

      repository.createEvent.mockResolvedValue(createdEvent as any);

      const result = await service.createEvent(eventData);

      expect(result).toEqual({
        success: true,
        data: {
          id: createdEvent.id,
          name: createdEvent.name,
          total_seats: createdEvent.total_seats,
          created_at: createdEvent.created_at,
          updated_at: createdEvent.updated_at,
        },
        message: 'Event created successfully',
      });
      expect(repository.createEvent).toHaveBeenCalledWith(eventData);
    });
  });

  describe('getEventById', () => {
    it('should return an event if found', async () => {
      const event = { id: 1, name: 'Test Event', total_seats: 100, created_at: new Date(), updated_at: new Date() };
      repository.getEventById.mockResolvedValue(event as any);

      const result = await service.getEventById(1);

      expect(result).toEqual({
        success: true,
        data: {
          id: event.id,
          name: event.name,
          total_seats: event.total_seats,
          created_at: event.created_at,
          updated_at: event.updated_at,
        },
        message: 'Event retrieved successfully',
      });
      expect(repository.getEventById).toHaveBeenCalledWith(1);
    });

    it('should throw NotFoundError if event is not found', async () => {
      repository.getEventById.mockResolvedValue(null);

      await expect(service.getEventById(1)).rejects.toThrow(NotFoundError);
    });
  });

  describe('getAvailableSeats', () => {
    it('should return available seats for an event', async () => {
      const event = { id: 1, name: 'Test Event', total_seats: 100 };
      repository.getEventById.mockResolvedValue(event as any);
      repository.getAvailableSeats.mockResolvedValue(80);

      const result = await service.getAvailableSeats(1);

      expect(result).toEqual({
        success: true,
        data: {
          available_seats: 80,
          event_id: 1,
          total_seats: 100,
        },
        message: 'Available seats retrieved successfully',
      });
      expect(repository.getEventById).toHaveBeenCalledWith(1);
      expect(repository.getAvailableSeats).toHaveBeenCalledWith(1);
    });

    it('should throw NotFoundError if event is not found', async () => {
      repository.getEventById.mockResolvedValue(null);

      await expect(service.getAvailableSeats(1)).rejects.toThrow(NotFoundError);
    });
  });

  describe('getAllEvents', () => {
    it('should return a list of all events', async () => {
      const events = [
        { id: 1, name: 'Event 1', total_seats: 100, created_at: new Date(), updated_at: new Date() },
        { id: 2, name: 'Event 2', total_seats: 50, created_at: new Date(), updated_at: new Date() },
      ];
      repository.getAllEvents.mockResolvedValue(events as any);

      const result = await service.getAllEvents();

      expect(result).toEqual({
        success: true,
        data: events.map(e => ({
            id: e.id,
            name: e.name,
            total_seats: e.total_seats,
            created_at: e.created_at,
            updated_at: e.updated_at,
        })),
        message: `Retrieved 2 event(s) successfully`,
      });
      expect(repository.getAllEvents).toHaveBeenCalled();
    });
  });
});
