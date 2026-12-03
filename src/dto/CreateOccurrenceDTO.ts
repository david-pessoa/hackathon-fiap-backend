import { OccurrencePriority } from "../types/TablesEnums";

export interface CreateOccurrenceDTO {
  title: string;
  description: string;
  categoryId: string;
  location: string;
  priority: OccurrencePriority;
  image: Buffer;
  requesterId: string; 
}