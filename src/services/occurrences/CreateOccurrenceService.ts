
import { CreateAndUpdateOccurrenceDTO } from '../../dto/CreateAndUpdateOccurrenceDTO';
import { User } from '../../entities/User';
import { AppError } from '../../middlewares/errorHandler';
import { categoryRepository } from '../../repositories/CategoryRepository';
import { occurrenceRepository } from '../../repositories/OccurrenceRepository';
import { OccurrencePriority, OccurrenceStatus } from '../../types/TablesEnums';
import { isUUID } from '../../utils/functions';

export class CreateOccurrenceService {
  async execute(dados: CreateAndUpdateOccurrenceDTO, loggedUser: User) {
    if (
      !dados.title ||
      !dados.description ||
      !dados.categoryId ||
      !dados.location ||
      !dados.priority ||
      !dados.image
    ) {
      throw new AppError(400, 'Dados inválidos');
    }

    const priorityUpper = dados.priority.toUpperCase();

    if (!Object.values(OccurrencePriority).includes(priorityUpper as OccurrencePriority)) {
      throw new AppError(404, 'Prioridade inválida');
    }

    if (!isUUID(dados.categoryId)) {
      throw new AppError(400, 'ID da categoria inválido');
    }

    const category = await categoryRepository.findOne({
      where: {
        id: dados.categoryId,
      },
    });

    if (!category) {
      throw new AppError(404, 'ID de Categoria inexistente');
    }

    const newOccurrence = occurrenceRepository.create({
      title: dados.title,
      description: dados.description,
      category: category,
      location: dados.location,
      priority: dados.priority,
      image: dados.image ?? null,
      status: OccurrenceStatus.OPEN,
      rating: null,
      assignedEmployee: null,
      requester: loggedUser,
    });

    await occurrenceRepository.save(newOccurrence);

    return {
      message: 'Ocorrência regsitrada com sucesso!',
      occurrence: {
        id: newOccurrence.id,
        requester: {
          id: newOccurrence.requester.id,
          name: newOccurrence.requester.name,
        },
        employee: newOccurrence.assignedEmployee
          ? {
              id: newOccurrence.assignedEmployee.id,
              name: newOccurrence.assignedEmployee.name,
            }
          : null,
        category: {
          id: newOccurrence.category.id,
          name: newOccurrence.category.name,
        },
        title: newOccurrence.title,
        description: newOccurrence.description,
        status: newOccurrence.status,
        priority: newOccurrence.priority,
        location: newOccurrence.location,
        image: newOccurrence.image ? `/api/occurrence/${newOccurrence.id}/image` : null,
        createdAt: newOccurrence.createdAt,
        rating: newOccurrence.rating,
      },
    };
  }
}
export const createOccurrenceService = new CreateOccurrenceService();
