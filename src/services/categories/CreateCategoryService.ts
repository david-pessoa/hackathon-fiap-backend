import { CreateAndUpdateCategoryDTO } from '../../dto/CreateAndUpdateCategoryDTO';
import { AppError } from '../../middlewares/errorHandler';
import { categoryRepository } from '../../repositories/CategoryRepository';
import { isEmpty } from '../../utils/functions';

export class CreateCategoryService {
  async execute(dados: CreateAndUpdateCategoryDTO) {
    if (!dados.name) {
      throw new AppError(400, 'Dados inválidos');
    }

    const existingCategories = await categoryRepository.find({
      where: {
        name: dados.name,
      },
    });

    if (isEmpty(existingCategories)) {
      throw new AppError(409, 'Já existe uma categoria com esse nome!');
    }

    const newCategory = categoryRepository.create({
      name: dados.name,
    });

    await categoryRepository.save(newCategory);

    return newCategory;
  }
}
export const createCategoryService = new CreateCategoryService();
