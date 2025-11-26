export interface Task {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  creationDate: Date;
}

export interface CreateTaskDto {
  title: string;
  description: string;
  isCompleted: boolean;
}
