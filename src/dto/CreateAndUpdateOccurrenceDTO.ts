import { OccurrencePriority } from "../types/TablesEnums";

export interface CreateAndUpdateOccurrenceDTO {
  title: string;
  description: string;
  categoryId: string;
  location: string;
  priority: OccurrencePriority;
  image: Buffer;
}