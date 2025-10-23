import { UsersController } from '../../src/controllers/users.controller';
import { UserService } from '../../src/services/user.service';
import { getMockReq, getMockRes } from '@jest-mock/express';

jest.mock('../../src/services/user.service');

describe('UsersController', () => {
  let controller: UsersController;
  let service: jest.Mocked<UserService>;

  beforeEach(() => {
    controller = new UsersController();
    service = new (UserService as any)();
    (controller as any).service = service;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createUser', () => {
    it('should call service.createUser and return 201', async () => {
      const payload = { name: 'Test User', email: 'test@example.com' };
      const req = getMockReq({ body: payload });
      const { res } = getMockRes();
      const serviceResponse = { success: true, data: {}, message: 'User created' };

      service.createUser.mockResolvedValue(serviceResponse as any);

      await controller.createUser(req as any, res as any);

      expect(service.createUser).toHaveBeenCalledWith(payload);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(serviceResponse);
    });
  });

  describe('fetchUser', () => {
    it('should call service.getUserById and return 201', async () => {
      const req = getMockReq({ params: { id: '1' } });
      const { res } = getMockRes();
      const serviceResponse = { success: true, data: {}, message: 'User found' };

      service.getUserById.mockResolvedValue(serviceResponse as any);

      await controller.fetchUser(req as any, res as any);

      expect(service.getUserById).toHaveBeenCalledWith(1);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(serviceResponse);
    });
  });
});
