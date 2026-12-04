import { AppError } from '../../middlewares/errorHandler';

import { hasItems, isUUID } from '../../utils/functions';
import { CreateAndUpdateCategoryDTO } from '../../dto/CreateAndUpdateCategoryDTO';
import { categoryRepository } from '../../repositories/CategoryRepository';

export class UpdateCategoryService {
  async execute(id: string, dados: CreateAndUpdateCategoryDTO) {
    if (!isUUID(id)) {
      throw new AppError(400, 'ID da categoria inválido');
    }

    const category = await categoryRepository.findOne({
      where: { id },
    });

    if (!category) {
      throw new AppError(404, 'Categoria não encontrada');
    }

    const existingCategory = await categoryRepository.find({
      where: {
        name: dados.name,
      },
    });

    if (hasItems(existingCategory)) {
      throw new AppError(409, 'Já existe uma categoria com esse nome!');
    }

    if (dados.name) {
      category.name = dados.name;
    }

    await categoryRepository.save(category);

    return category;
  }
}

export const updateCategoryService = new UpdateCategoryService();
