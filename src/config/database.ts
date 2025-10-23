import "reflect-metadata";
import * as dotenv from 'dotenv';
import { DataSource } from "typeorm";
import { logger } from "../utils/logger";
import { join } from "path";
import { Event } from "../entities/Event";
import { Booking } from "../entities/Booking";
import { User } from "../entities/User";

dotenv.config();


export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "booking_db",
  synchronize: false,
  logging: false,
  entities: [Event, Booking, User],
  migrations: [join(__dirname, "../../migrations/*.ts")],
});

export const initializeDatabase = async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
    logger.info("Database has been initialized");
  }
};

export const closeDatabase = async () => {
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
    logger.info("Data Source has been destroyed");
  }
};
