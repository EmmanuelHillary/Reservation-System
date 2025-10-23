import { UserService } from "../../src/services/user.service";
import { UserRepository } from "../../src/repositories/user.repository";
import { ConflictError, NotFoundError } from "../../src/utils/errors";

jest.mock("../../src/repositories/user.repository");

jest.mock("uuid", () => ({
  v4: jest.fn(() => "mock-uuid-1234"),
}));

describe("UserService", () => {
  let service: UserService;
  let mockRepository: jest.Mocked<UserRepository>;

  beforeEach(() => {
    jest.clearAllMocks();

    mockRepository = {
      createUser: jest.fn(),
      getUserByEmail: jest.fn(),
      getUserById: jest.fn(),
    } as any;

    service = new UserService();
    (service as any).repository = mockRepository;

    jest.spyOn(service, 'generateId').mockResolvedValue('mock-uuid-1234');
  });

  describe("createUser", () => {
    it("should create a user successfully", async () => {
      const userData = { name: "Test User", email: "test@example.com" };
      const createdUser = {
        id: 1,
        user_id: "mock-uuid-1234",
        name: "Test User",
        email: "test@example.com",
        created_at: new Date(),
        updated_at: new Date(),
      };

      mockRepository.getUserByEmail.mockResolvedValue(null);
      mockRepository.createUser.mockResolvedValue(createdUser);

      const result = await service.createUser(userData);

      expect(mockRepository.getUserByEmail).toHaveBeenCalledWith(
        userData.email
      );
      expect(mockRepository.createUser).toHaveBeenCalledWith({
        ...userData,
        user_id: "mock-uuid-1234",
      });
      expect(result.success).toBe(true);
      expect(result.data).toEqual({
        id: createdUser.id,
        user_id: createdUser.user_id,
        name: createdUser.name,
        email: createdUser.email,
        created_at: createdUser.created_at,
        updated_at: createdUser.updated_at,
      });
      expect(result.message).toBe("User created successfully");
    });

    it("should throw ConflictError if user already exists", async () => {
      const userData = { name: "Test User", email: "test@example.com" };
      const existingUser = {
        id: 1,
        user_id: "existing-uuid",
        name: "Existing User",
        email: "test@example.com",
        created_at: new Date(),
        updated_at: new Date(),
      };

      mockRepository.getUserByEmail.mockResolvedValue(existingUser);

      await expect(service.createUser(userData)).rejects.toThrow(ConflictError);
      await expect(service.createUser(userData)).rejects.toThrow(
        "User with email test@example.com already exists"
      );
      expect(mockRepository.getUserByEmail).toHaveBeenCalledWith(
        userData.email
      );
      expect(mockRepository.createUser).not.toHaveBeenCalled();
    });
  });

  describe("getUserById", () => {
    it("should return a user if found", async () => {
      const userId = 1;
      const user = {
        id: userId,
        user_id: "mock-uuid-1234",
        name: "Test User",
        email: "test@example.com",
        created_at: new Date(),
        updated_at: new Date(),
      };

      mockRepository.getUserById.mockResolvedValue(user);

      const result = await service.getUserById(userId);

      expect(mockRepository.getUserById).toHaveBeenCalledWith(userId);
      expect(result.success).toBe(true);
      expect(result.data).toEqual({
        id: user.id,
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        created_at: user.created_at,
        updated_at: user.updated_at,
      });
      expect(result.message).toBe("User retrieved successfully");
    });

    it("should throw NotFoundError if user is not found", async () => {
      const userId = 1;

      mockRepository.getUserById.mockResolvedValue(null);

      await expect(service.getUserById(userId)).rejects.toThrow(NotFoundError);
      await expect(service.getUserById(userId)).rejects.toThrow(
        "User with ID 1 not found"
      );
      expect(mockRepository.getUserById).toHaveBeenCalledWith(userId);
    });
  });
});
