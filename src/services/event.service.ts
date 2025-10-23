import { EventRepository } from "../repositories/event.repository";
import {
  CreateEventDTO,
  EventResponse,
  EventListResponse,
  AvailableSeatsResponse,
} from "../types/event.types";
import {
  NotFoundError,
  InternalServerError,
} from "../utils/errors";
import { logger } from "../utils/logger";

export class EventService {
  private repository: EventRepository;

  constructor() {
    this.repository = new EventRepository();
  }

  async createEvent(data: CreateEventDTO): Promise<EventResponse> {
    try {
      logger.info(`Creating event: ${data.name}, Total seats: ${data.total_seats}`);

      const event = await this.repository.createEvent(data);

      logger.info(
        `Event created successfully: ID=${event.id}, Name=${event.name}, Seats=${event.total_seats}`
      );

      return {
        success: true,
        data: {
          id: event.id,
          name: event.name,
          total_seats: event.total_seats,
          created_at: event.created_at,
          updated_at: event.updated_at,
        },
        message: "Event created successfully",
      };
    } catch (error: any) {
      logger.error(`Event creation error: ${error.message}`);

      throw new InternalServerError(
        "An error occurred while creating the event"
      );
    }
  }

  async getEventById(id: number): Promise<EventResponse> {
    try {
      logger.info(`Fetching event by ID: ${id}`);

      const event = await this.repository.getEventById(id);

      if (!event) {
        logger.warn(`Event not found: ID=${id}`);
        throw new NotFoundError(
          `Event with ID ${id} not found`,
          "EVENT_NOT_FOUND"
        );
      }

      logger.info(`Event retrieved successfully: ID=${id}, Name=${event.name}`);

      return {
        success: true,
        data: {
          id: event.id,
          name: event.name,
          total_seats: event.total_seats,
          created_at: event.created_at,
          updated_at: event.updated_at,
        },
        message: "Event retrieved successfully",
      };
    } catch (error: any) {
      logger.error(`Error fetching event: ${error.message}`);

      if (error instanceof NotFoundError) {
        throw error;
      }

      throw new InternalServerError(
        "An error occurred while retrieving the event"
      );
    }
  }

  async getAvailableSeats(id: number): Promise<AvailableSeatsResponse> {
    try {
      logger.info(`Fetching available seats for event: ID=${id}`);

      const event = await this.repository.getEventById(id);

      if (!event) {
        logger.warn(`Event not found when checking seats: ID=${id}`);
        throw new NotFoundError(
          `Event with ID ${id} not found`,
          "EVENT_NOT_FOUND"
        );
      }

      const availableSeats = await this.repository.getAvailableSeats(id);

      logger.info(
        `Available seats retrieved: EventID=${id}, Available=${availableSeats}/${event.total_seats}`
      );

      return {
        success: true,
        data: {
          available_seats: availableSeats,
          event_id: id,
          total_seats: event.total_seats,
        },
        message: "Available seats retrieved successfully",
      };
    } catch (error: any) {
      logger.error(`Error fetching available seats: ${error.message}`);

      if (error instanceof NotFoundError) {
        throw error;
      }

      throw new InternalServerError(
        "An error occurred while retrieving available seats"
      );
    }
  }

  async getAllEvents(): Promise<EventListResponse> {
    try {
      logger.info("Fetching all events");

      const events = await this.repository.getAllEvents();

      logger.info(`Successfully retrieved ${events.length} events`);

      return {
        success: true,
        data: events.map(event => ({
          id: event.id,
          name: event.name,
          total_seats: event.total_seats,
          created_at: event.created_at,
          updated_at: event.updated_at,
        })),
        message: `Retrieved ${events.length} event(s) successfully`,
      };
    } catch (error: any) {
      logger.error(`Error fetching all events: ${error.message}`);

      throw new InternalServerError(
        "An error occurred while retrieving events"
      );
    }
  }
}