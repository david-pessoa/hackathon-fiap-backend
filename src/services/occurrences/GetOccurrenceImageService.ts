import { AppError } from '../../middlewares/errorHandler';
import { occurrenceRequestRepository } from '../../repositories/OccurenceRequestRepository';
import { occurrenceRepository } from '../../repositories/OccurrenceRepository';
import { isUUID } from '../../utils/functions';

export class GetOccurrenceImageService {
  async execute(id: string) {

    if (!isUUID(id)) {
      throw new AppError(400, 'ID da ocorrência inválido');
    }

    const occurrence = await occurrenceRepository.findOne({
      where: { id },
    });

    if (!occurrence) {
      throw new AppError(404, 'Ocorrência não encontrado');
    }

    return occurrence.image ? occurrence.image : null;
  }
}

export const getOccurrenceImageService = new GetOccurrenceImageService();
