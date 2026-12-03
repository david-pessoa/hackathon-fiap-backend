import { NextFunction, Request, Response } from 'express';
import { listOccurrencesService } from '../services/occurrences/ListOccurrencesService';
import { createOccurrenceService } from '../services/occurrences/CreateOccurrenceService';

export class OccurrenceController {
  // async getById(request: Request, response: Response, next: NextFunction) {
  //   try {
  //     const id = String(request.params.id);
  //     const category = await getCategoryService.execute(id);
  //     return response.status(200).json(category);
  //   } catch (error) {
  //     return next(error);
  //   }
  // }

  async list(request: Request, response: Response, next: NextFunction) {
    try {
      const page = Number(request.params.page ?? 1);
      const limit = Number(request.params.limit ?? 10);
      const status = String(request.params.status ?? '');
      const priority = String(request.params.priority ?? '');
      const categoryId = String(request.params.categoryId ?? '');

      const occurrencesList = await listOccurrencesService.execute(
        page,
        limit,
        categoryId,
        priority,
        status
      );
      return response.status(200).json(occurrencesList);
    } catch (error) {
      return next(error);
    }
  }

  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const newCategory = await createOccurrenceService.execute(
        { ...request.body, image: request.file?.buffer },
        request.user
      );
      return response.status(201).json(newCategory);
    } catch (error) {
      return next(error);
    }
  }

  // async update(request: Request, response: Response, next: NextFunction) {
  //   try {
  //     const id = String(request.params.id);
  //     const updatedCategory = await updateCategoryService.execute(id, request.body);
  //     return response.status(200).json(updatedCategory);
  //   } catch (error) {
  //     return next(error);
  //   }
  // }

  // async delete(request: Request, response: Response, next: NextFunction) {
  //   try {
  //     const id = String(request.params.id)
  //     const result = await deleteCategoryService.execute(id)
  //     return response.status(200).json(result);
  //   } catch (error) {
  //     return next(error)
  //   }
  // }
}

export const occurrenceController = new OccurrenceController();
