import { AppError } from '../../middlewares/errorHandler';
import { occurrenceRepository } from '../../repositories/OccurrenceRepository';
import { isUUID } from '../../utils/functions';

export class GetOccurrenceService {
  async execute(id: string) {
    if (!isUUID(id)) {
      throw new AppError(400, 'ID da ocorrência inválido');
    }

    const occurrence = await occurrenceRepository.findOne({
      where: { id },
      relations: ['requester', 'category', 'assignedEmployee']
    });

    if (!occurrence) {
      throw new AppError(404, 'Ocorrência não encontrada');
    }

    return {
      id: occurrence.id,
      requester: {
        id: occurrence.requester.id,
        name: occurrence.requester.name,
      },
      employee: occurrence.assignedEmployee?.id
        ? {
            id: occurrence.assignedEmployee.id,
            name: occurrence.assignedEmployee.name,
          }
        : null,
      category: {
        id: occurrence.category.id,
        name: occurrence.category.name,
      },
      title: occurrence.title,
      description: occurrence.description,
      status: occurrence.status,
      priority: occurrence.priority,
      location: occurrence.location,
      image: occurrence.image ? `/api/occurrence/${occurrence.id}/image` : null,
      createdAt: occurrence.createdAt,
      rating: occurrence.rating
    };
  }
}

export const getOccurrenceService = new GetOccurrenceService();
