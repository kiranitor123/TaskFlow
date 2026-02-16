// src/app/shared/models/task.model.ts
export interface Task {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
  priority?: 'low' | 'medium' | 'high';
  dueDate?: Date;
}