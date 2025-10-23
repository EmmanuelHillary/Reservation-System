import { Router } from 'express';
import { UsersController } from '../controllers/users.controller';
import { createUserValidator } from '../validators/user.validator';

const router = Router();
const controller = new UsersController();

router.post('/', createUserValidator, controller.createUser);
router.get('/:id', controller.fetchUser )

export default router;