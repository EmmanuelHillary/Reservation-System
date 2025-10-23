import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import { CreateUserDTO } from '../types/user.types';

export class UsersController {
  private service: UserService;

  constructor() {
    this.service = new UserService();
  }

  createUser = async (req: Request, res: Response): Promise<void> => {
    const payload: CreateUserDTO = req.body;
    const result = await this.service.createUser(payload);
    res.status(201).json(result);
  };

  fetchUser = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.service.getUserById(+id);
    res.status(201).json(result);
  };
}