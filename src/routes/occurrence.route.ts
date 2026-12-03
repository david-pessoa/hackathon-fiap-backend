import { Router } from 'express';
import { authMiddleware, authorizeRoles } from '../middlewares/authMiddleware';
import { occurrenceController } from '../controllers/OccurrenceController';

export const occurrenceRouter = Router();

occurrenceRouter.use(authMiddleware);
occurrenceRouter.get('/', occurrenceController.list.bind(occurrenceController));
occurrenceRouter.post(
  '/',
  authorizeRoles('REQUESTER'),
  occurrenceController.create.bind(occurrenceController)
);
