import { NextFunction, Request, Response } from 'express';
import { listOccurrencesService } from '../services/occurrences/ListOccurrencesService';
import { createOccurrenceService } from '../services/occurrences/CreateOccurrenceService';
import { getOccurrenceService } from '../services/occurrences/GetOccurrenceService';
import { updateOccurrenceService } from '../services/occurrences/UpdateOccurrenceService';
import { deleteOccurrenceService } from '../services/occurrences/DeleteOccurrenceService';
import { getOccurrenceImageService } from '../services/occurrences/GetOccurrenceImageService';
import { getImageMimeType } from '../services/imageMimeType';
import { assignOccurrenceToEmployeeService } from '../services/occurrences/AssignOccurrenceToEmployee';

export class OccurrenceController {
  async getById(request: Request, response: Response, next: NextFunction) {
    try {
      const id = String(request.params.id);
      const occurrence = await getOccurrenceService.execute(id);
      return response.status(200).json(occurrence);
    } catch (error) {
      return next(error);
    }
  }

  async list(request: Request, response: Response, next: NextFunction) {
    try {
      const page = Number(request.query.page ?? 1);
      const limit = Number(request.query.limit ?? 10);
      const status = String(request.query.status ?? '');
      const priority = String(request.query.priority ?? '');
      const categoryId = String(request.query.categoryId ?? '');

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

  async update(request: Request, response: Response, next: NextFunction) {
    try {
      const id = String(request.params.id);
      const updatedCategory = await updateOccurrenceService.execute(id, {
        ...request.body,
        image: request.file?.buffer,
      });
      return response.status(200).json(updatedCategory);
    } catch (error) {
      return next(error);
    }
  }

  async delete(request: Request, response: Response, next: NextFunction) {
    try {
      const id = String(request.params.id);
      const result = await deleteOccurrenceService.execute(id);
      return response.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  }

  async assignToEmployee(request: Request, response: Response, next: NextFunction) {
    try {
      const occurrenceId = String(request.params.id);
      const occurrence = await assignOccurrenceToEmployeeService.execute(
        occurrenceId,
        request.body.employeeId
      );
      return response.status(200).json(occurrence);
    } catch (error) {
      return next(error);
    }
  }

  async getImage(request: Request, response: Response, next: NextFunction) {
    try {
      const id = String(request.params.id);
      const userImage = await getOccurrenceImageService.execute(id);

      if (!userImage) {
        return response.status(404).json({
          message: 'Imagem não encontrada',
        });
      }

      const mimeType = getImageMimeType(userImage);

      if (!mimeType) {
        return response.status(415).json({
          message: 'Tipo de imagem não identificado',
        });
      }

      response.type(mimeType);
      return response.send(userImage);
    } catch (error) {
      return next(error);
    }
  }
}

export const occurrenceController = new OccurrenceController();
