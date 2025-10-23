import { DataSource, Repository } from "typeorm";
import { User } from "../entities/User";
import { ConflictError } from "../utils/errors";
import { AppDataSource } from "../config/database";

export class UserRepository {
  private userRepo: Repository<User>;
  private dataSource: DataSource;

  constructor(dataSource?: DataSource) {
    this.dataSource = dataSource || AppDataSource;
    this.userRepo = this.dataSource.getRepository(User);
  }

  async createUser(data: { name: string; email: string }): Promise<User> {
    const existingUser = await this.userRepo.findOne({
      where: { email: data.email },
    });
    if (existingUser) {
      throw new ConflictError("User with this email already exists");
    }

    const user = this.userRepo.create(data);
    return await this.userRepo.save(user);
  }

  async getUserById(id: number): Promise<User | null> {
    return await this.userRepo.findOne({
      where: { id },
      relations: ["bookings", "bookings.event"],
    });
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await this.userRepo.findOne({ where: { email } });
  }

  async findUserByOptParams(data: Partial<User>): Promise<User | null> {
    return await this.userRepo.findOne({ where: { ...data } });
  }
}
