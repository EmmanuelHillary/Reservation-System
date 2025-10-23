import { User } from "../entities/User";
import { UserRepository } from "../repositories/user.repository";
import { CreateUserDTO, UserResponse } from "../types/user.types";
import {
  NotFoundError,
  ConflictError,
  InternalServerError,
} from "../utils/errors";
import { logger } from "../utils/logger";
import { v4 as uuidv4 } from "uuid";

export class UserService {
  private repository: UserRepository;

  constructor() {
    this.repository = new UserRepository();
  }

  async generateId(): Promise<string> {
    return uuidv4();
  }

  async createUser(data: CreateUserDTO): Promise<UserResponse> {
    try {
      logger.info(`Creating user: Email=${data.email}, Name=${data.name}`);

      const existingUser = await this.repository.getUserByEmail(data.email);

      if (existingUser) {
        logger.warn(`Duplicate user creation attempt: Email=${data.email}`);
        throw new ConflictError(
          `User with email ${data.email} already exists`,
          "DUPLICATE_USER"
        );
      }

      Object.assign(data, { user_id: await this.generateId() } as User);

      const user = await this.repository.createUser(data);

      logger.info(
        `User created successfully: ID=${user.id}, Email=${user.email}, Name=${user.name}`
      );

      return {
        success: true,
        data: {
          id: user.id,
          user_id: user.user_id,
          name: user.name,
          email: user.email,
          created_at: user.created_at,
          updated_at: user.updated_at,
        },
        message: "User created successfully",
      };
    } catch (error: any) {
      logger.error(`User creation error: ${error.message}`, {
        email: data.email,
        name: data.name,
        error: error.stack,
      });

      if (error instanceof ConflictError) {
        throw error;
      }

      console.error("error", error)
      throw new InternalServerError(
        "An error occurred while creating the user"
      );
    }
  }

  async getUserById(id: number): Promise<UserResponse> {
    try {
      logger.info(`Fetching user by ID: ${id}`);

      const user = await this.repository.getUserById(id);

      if (!user) {
        logger.warn(`User not found: ID=${id}`);
        throw new NotFoundError(
          `User with ID ${id} not found`,
          "USER_NOT_FOUND"
        );
      }

      logger.info(
        `User retrieved successfully: ID=${id}, Email=${user.email}, Name=${user.name}`
      );

      return {
        success: true,
        data: {
          id: user.id,
          user_id: user.user_id,
          name: user.name,
          email: user.email,
          created_at: user.created_at,
          updated_at: user.updated_at,
        },
        message: "User retrieved successfully",
      };
    } catch (error: any) {
      logger.error(`Error fetching user: ${error.message}`);

      if (error instanceof NotFoundError) {
        throw error;
      }

      throw new InternalServerError(
        "An error occurred while retrieving the user"
      );
    }
  }
}
