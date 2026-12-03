import { AppDataSource } from '../config/data-source';
import { Occurrence } from '../entities/Occurrence';

export const occurrenceRepository = AppDataSource.getRepository(Occurrence);
