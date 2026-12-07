import { AppError } from '../../middlewares/errorHandler';
import { occurrenceRepository } from '../../repositories/OccurrenceRepository';
import { userRepository } from '../../repositories/UserRepository';
import { isUUID } from '../../utils/functions';

export class AssignOccurrenceToEmployeeService {
  async execute(occurrenceId: string, employeeId: string) {

    if (!isUUID(occurrenceId)) {
      throw new AppError(400, 'ID de ocorrência inválido');
    }
    if (!isUUID(employeeId)) {
      throw new AppError(400, 'ID de funcionário inválido');
    }

    const employee = await userRepository.findOne({
      where: { id: employeeId },
      relations: ['role', 'categories'],
    });

    if (!employee) {
      throw new AppError(404, 'Funcionário não encontrado');
    }

    if(employee.role.name !== 'EMPLOYEE') {
      throw new AppError(403, 'Usuário encontrado não é funcionário');
    }

    const occurrence = await occurrenceRepository.findOne({
      where: { id: occurrenceId },
      relations: ['category', 'requester', 'assignedEmployee'],
    });

    if (!occurrence) {
      throw new AppError(404, 'Ocorrência não encontrada');
    }

    if(!employee.categories?.some(category => category.id === occurrence?.category.id)) {
      throw new AppError(403, 'Funcionário não está habilitado para a categoria desta ocorrência');
    }

    occurrence.assignedEmployee = employee
    await occurrenceRepository.save(occurrence)

    return {
      id: occurrence.id,
      requester: {
        id: occurrence.requester.id,
        name: occurrence.requester.name,
      },
      employee: occurrence.assignedEmployee?.id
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
      rating: occurrence.rating
    };
  }
}

export const assignOccurrenceToEmployeeService = new AssignOccurrenceToEmployeeService();
