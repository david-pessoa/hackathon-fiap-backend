import { hasItems, isUUID } from '../../utils/functions';
import { AppError } from '../../middlewares/errorHandler';
import { Occurrence } from '../../entities/Occurrence';
import { OccurrencePriority, OccurrenceStatus } from '../../types/TablesEnums';
import { occurrenceRepository } from '../../repositories/OccurrenceRepository';

export class ListOccurrencesService {
  async execute(
    currentPage: number = 1,
    pageLength: number = 10,
    categoryId: string = '',
    priority: string = '',
    status: string = ''
  ) {
    // Realiza tratamento dos dados
    if (currentPage < 1) currentPage = 1;
    if (pageLength < 1) pageLength = 10;

    const priorityUpper = priority.toUpperCase();
    const statusUpper = status.toUpperCase();

    let filters: string[] = [];
    let prioritySQL = '';
    if (priority) {
      console.log(typeof priority)
      if (!Object.values(OccurrencePriority).includes(priorityUpper as OccurrencePriority)) {
        throw new AppError(404, 'Prioridade inválida');
      }
      prioritySQL = `priority = ${priority}`;
      filters.push(prioritySQL);
    }

    let statusSQL = '';
    if (status) {
      if (!Object.values(OccurrenceStatus).includes(statusUpper as OccurrenceStatus)) {
        throw new AppError(404, 'Status inválido');
      }
      statusSQL = `status = ${status}`;
      filters.push(statusSQL);
    }

    let categorySQL = '';
    if (categoryId) {
      if (!isUUID(categoryId)) {
        throw new AppError(400, 'ID da categoria inválido');
      }
      categorySQL = `category_id = ${categoryId}`;
      filters.push(categorySQL);
    } else {
      // Senão, retorna todas as ocorrências
    }

    let filterSQL = '';
    if (hasItems(filters)) {
      filterSQL = 'WHERE';

      for (let i = 0; i < filters.length; i++) {
        if (i > 0) {
          filterSQL = filterSQL + 'AND';
        }
        filterSQL = filterSQL + filters[i];
      }
    }

    // Paginação
    let skip = (currentPage - 1) * pageLength; //OFFSET: determina a página atual através dos registros que devem ser pulados

    const occurrences: Occurrence[] = await occurrenceRepository.query(`
      SELECT o.id, o.title, o.description, o.status, o.priority, o.location, o.image, o.created_at, o.rating, o.requester_id, r.name, o.employee_id, e.name, o.category_id, c.name
      FROM occurrences AS o
      JOIN categories AS c ON o.category_id = c.id
      JOIN users AS r ON o.requester_id = r.id
      JOIN users AS e ON o.employee_id = e.id
      ${filterSQL}
      ORDER BY
        CASE o.priority
          WHEN 'HIGH' THEN 1
          WHEN 'MEDIUM' THEN 2
          WHEN 'LOW' THEN 3
          ELSE 4
        END ASC
      LIMIT ${pageLength}
      OFFSET ${skip};
      `);
    const totalPages = Math.ceil(occurrences.length / pageLength);

    return {
      occurrences: occurrences.map(occurrence => ({
        id: occurrence.id,
        requester: {
          id: occurrence.requester.id,
          name: occurrence.requester.name,
        },
        employee: occurrence.assignedEmployee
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
      })),
      pagination: {
        currentPage,
        totalPages,
        pageLength,
        totalItems: occurrences.length,
      },
    };
  }
}

export const listOccurrencesService = new ListOccurrencesService();
