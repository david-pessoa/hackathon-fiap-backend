import { categoryRepository } from '../../repositories/CategoryRepository';

export class ListCategoriesService {
  async execute() {
    const categoriesList = await categoryRepository.find({
      order: {
        name: 'ASC',
      },
    });

    return categoriesList;
  }
}

export const listCategoriesService = new ListCategoriesService();
