import { AppError } from '../../middlewares/errorHandler';
import { occurrenceRepository } from '../../repositories/OccurrenceRepository';
import { userRepository } from '../../repositories/UserRepository';
import { hasItems, isUUID } from '../../utils/functions';

export class DeleteOccurrenceService {
  async execute(id: string) {
    if (!isUUID(id)) {
      throw new AppError(400, 'ID da ocorrência inválido');
    }

    const occurrence = await occurrenceRepository.findOne({
      where: { id },
    });

    if (!occurrence) {
      throw new AppError(404, 'Ocorrência não encontrada');
    }

    await occurrenceRepository.remove(occurrence);

    return { message: 'Ocorrência excluída com sucesso' };
  }
}

export const deleteOccurrenceService = new DeleteOccurrenceService();
