import { DataSource, Repository } from "typeorm";
import { Event } from "../entities/Event";
import { ConflictError } from "../utils/errors";
import { AppDataSource } from "../config/database";

export class EventRepository {
  private eventRepo: Repository<Event>;
  private dataSource: DataSource;

  constructor(dataSource?: DataSource) {
    this.dataSource = dataSource || AppDataSource;
    this.eventRepo = this.dataSource.getRepository(Event);
  }

  async createEvent(data: {
    name: string;
    total_seats: number;
  }): Promise<Event> {
    const existingEvent = await this.eventRepo.findOne({
      where: { name: data.name },
    });
    if (existingEvent) {
      throw new ConflictError("Event with this name already exists");
    }

    const event = this.eventRepo.create(data);
    return await this.eventRepo.save(event);
  }

  async getEventById(id: number): Promise<Event | null> {
    return await this.eventRepo.findOne({
      where: { id },
      relations: ["bookings", "bookings.user"],
    });
  }

  async getAvailableSeats(id: number): Promise<number> {
    const event = await this.eventRepo.findOne({
      where: { id },
      relations: ["bookings"],
    });

    if (!event) {
      return 0;
    }

    const bookedSeats = event.bookings?.length || 0;
    return Math.max(0, event.total_seats - bookedSeats);
  }

  async getAllEvents(): Promise<Event[]> {
    return await this.eventRepo.find({
      relations: ["bookings"],
    });
  }
}
