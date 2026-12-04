import { AppError } from '../../middlewares/errorHandler';
import { isUUID } from '../../utils/functions';
import { occurrenceRepository } from '../../repositories/OccurrenceRepository';
import { CreateAndUpdateOccurrenceDTO } from '../../dto/CreateAndUpdateOccurrenceDTO';

export class UpdateOccurrenceService {
  async execute(id: string, dados: CreateAndUpdateOccurrenceDTO) {
    if (!isUUID(id)) {
      throw new AppError(400, 'ID da ocorrência inválido');
    }

    const occurrence = await occurrenceRepository.findOne({
      where: { id },
      relations: ['requester', 'category', 'assignedEmployee'],
    });

    if (!occurrence) {
      throw new AppError(404, 'Ocorrência não encontrada');
    }

    if (dados.title) {
      occurrence.title = dados.title;
    }

    if (dados.description) {
      occurrence.description = dados.description;
    }

    if (dados.priority) {
      occurrence.priority = dados.priority;
    }

    if (dados.location) {
      occurrence.location = dados.location;
    }

    if (dados.image) {
      occurrence.image = dados.image;
    }

    await occurrenceRepository.save(occurrence);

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
      rating: occurrence.rating,
    };
  }
}

export const updateOccurrenceService = new UpdateOccurrenceService();
