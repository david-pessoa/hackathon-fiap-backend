import { AppError } from '../../middlewares/errorHandler';
import { categoryRepository } from '../../repositories/CategoryRepository';
import { isUUID } from '../../utils/functions';

export class GetCategoryService {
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

    return {
      id: category.id,
      name: category.name,
    };
  }
}

export const getCategoryService = new GetCategoryService();
