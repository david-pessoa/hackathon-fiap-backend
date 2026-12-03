import { AppDataSource } from '../config/data-source';
import { OccurrenceView } from '../entities/OccurrenceView';

export const occurrenceViewRepository = AppDataSource.getRepository(OccurrenceView);
