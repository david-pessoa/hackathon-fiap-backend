import { NextFunction, Request, Response } from 'express';
import { getCategoryService } from '../services/categories/GetCategoryService';
import { listCategoriesService } from '../services/categories/ListCategoriesService';
import { createCategoryService } from '../services/categories/CreateCategoryService';
import { updateCategoryService } from '../services/categories/UpdateCategoryService';
import { deleteCategoryService } from '../services/categories/DeleteCategoryService';

export class CategoryController {
  async getById(request: Request, response: Response, next: NextFunction) {
    try {
      const id = String(request.params.id);
      const category = await getCategoryService.execute(id);
      return response.status(200).json(category);
    } catch (error) {
      return next(error);
    }
  }

  async list(request: Request, response: Response, next: NextFunction) {
    try {
      const categoriesList = await listCategoriesService.execute();
      return response.status(200).json(categoriesList);
    } catch (error) {
      return next(error);
    }
  }

  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const newCategory = await createCategoryService.execute(request.body);
      return response.status(201).json(newCategory);
    } catch (error) {
      return next(error);
    }
  }

  async update(request: Request, response: Response, next: NextFunction) {
    try {
      const id = String(request.params.id);
      const updatedCategory = await updateCategoryService.execute(id, request.body);
      return response.status(200).json(updatedCategory);
    } catch (error) {
      return next(error);
    }
  }

  async delete(request: Request, response: Response, next: NextFunction) {
    try {
      const id = String(request.params.id)
      const result = await deleteCategoryService.execute(id)
      return response.status(200).json(result);
    } catch (error) {
      return next(error)
    }
  }
}

export const categoryController = new CategoryController()
