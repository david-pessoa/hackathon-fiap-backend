import { AppDataSource } from '../config/data-source';
import { OccurrenceRequest } from '../entities/OccurrenceRequest';

export const occurrenceRequestRepository = AppDataSource.getRepository(OccurrenceRequest);
