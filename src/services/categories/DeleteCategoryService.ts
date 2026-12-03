import { AppError } from '../../middlewares/errorHandler';
import { categoryRepository } from '../../repositories/CategoryRepository';
import { occurrenceRepository } from '../../repositories/OccurrenceRepository';
import { userRepository } from '../../repositories/UserRepository';
import { hasItems, isUUID } from '../../utils/functions';

export class DeleteCategoryService {
  async execute(id: string) {
    if (!isUUID(id)) {
      throw new AppError(400, 'ID da categoria inválido');
    }

    const category = await categoryRepository.findOne({
      where: { id },
    });

    if (!category) {
      throw new AppError(404, 'Categoria não encontrada');
    }

    const occurrencesWithCategory = await occurrenceRepository.find({
      where: {
        category,
      },
    });

    if (hasItems(occurrencesWithCategory)) {
      throw new AppError(409, 'Esta categoria possuí vínculos ativos');
    }

    const employeesWithCategory = await userRepository.find({
      where: {
        categories: category,
      },
    });

    if (hasItems(employeesWithCategory)) {
      throw new AppError(409, 'Esta categoria possuí vínculos ativos');
    }

    await categoryRepository.remove(category);

    return { message: 'Categoria excluída com sucesso' };
  }
}

export const deleteCategoryService = new DeleteCategoryService();
