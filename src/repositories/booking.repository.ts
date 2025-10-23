import { AppDataSource } from "../config/database";
import { Booking as BookingEntity } from "../entities/Booking";
import { Event as EventEntity } from "../entities/Event";
import { User as UserEntity } from "../entities/User";
import { DataSource } from "typeorm";
import { CreateBookingDTO } from "../types/booking.types";
import { logger } from "../utils/logger";

export class BookingRepository {
  private dataSource: DataSource;
  private bookingRepo;
  private eventRepo;


  constructor(dataSource?: DataSource) {
    this.dataSource = dataSource || AppDataSource;
    this.bookingRepo = this.dataSource.getRepository(BookingEntity);
    this.eventRepo = this.dataSource.getRepository(EventEntity);
  }

  async findEventById(eventId: number): Promise<EventEntity | null> {
    return this.eventRepo.findOne({ where: { id: eventId } });
  }

  async findBookingByEventAndUser(eventId: number, userId: string) {
    return this.bookingRepo.findOne({
      where: { event_id: eventId, user_id: userId },
    });
  }

  async getBookingCountForEvent(eventId: number): Promise<number> {
    return this.bookingRepo.count({ where: { event_id: eventId } });
  }

  async createBooking(dto: CreateBookingDTO) {
    return this.dataSource.transaction(async (manager: import("typeorm").EntityManager) => {
      const needsLock = (this.dataSource.options.type as string) === "postgres";

      const findOptions: any = { where: { id: dto.event_id } };
      if (needsLock) {
        findOptions.lock = { mode: "pessimistic_write" };
      }

      const event = await manager.findOne(EventEntity, findOptions);

      if (!event) {
        throw new Error("EVENT_NOT_FOUND");
      }

      const user = await manager.findOne(UserEntity, { where: { user_id: dto.user_id } });

      if (!user) {
        throw new Error("USER_NOT_FOUND");
      }

      const existing = await manager.findOne(BookingEntity, {
        where: { event_id: dto.event_id, user_id: dto.user_id },
      });

      if (existing) {
        throw new Error("DUPLICATE_BOOKING");
      }

      const count = await manager.count(BookingEntity, {
        where: { event_id: dto.event_id },
      });

      if (count >= event.total_seats) {
        throw new Error("NO_SEATS_AVAILABLE");
      }

      const booking = manager.create(BookingEntity, {
        event_id: dto.event_id,
        user_id: dto.user_id,
      });

      const saved = await manager.save(booking);

      logger.info(`Booking created: ID=${saved.id}, Event=${dto.event_id}, User=${dto.user_id}`);

      return saved;
    });
  }

  async getBookingsForEvent(eventId: number) {
    return this.bookingRepo.find({ where: { event_id: eventId }, order: { created_at: "ASC" } });
  }
}
