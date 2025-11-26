import { Component, OnInit, signal, computed } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TaskService } from "../../services/task";
import { Task, CreateTaskDto } from "../../models/task.model";

@Component({
  selector: "app-task-list",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./task-list.html",
  styleUrls: ["./task-list.css"],
})
export class TaskListComponent implements OnInit {
  tasks = signal<Task[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  editingTaskId = signal<number | null>(null);

  // Form models
  newTask: CreateTaskDto = {
    title: "",
    description: "",
    isCompleted: false,
  };

  editingTask: Task | null = null;

  tasksCount = computed(() => this.tasks().length);
  completedCount = computed(
    () => this.tasks().filter((t) => t.isCompleted).length,
  );
  pendingCount = computed(
    () => this.tasks().filter((t) => !t.isCompleted).length,
  );

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading.set(true);
    this.error.set(null);

    this.taskService.getAll().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set("Error al cargar las tareas");
        this.loading.set(false);
        console.error("Error al cargar tareas:", err);
      },
    });
  }

  addTask(): void {
    if (!this.newTask.title.trim()) {
      this.error.set("El título es requerido");
      return;
    }

    this.taskService.create(this.newTask).subscribe({
      next: (task) => {
        this.tasks.update((current) => [...current, task]);
        this.resetForm();
        this.error.set(null);
      },
      error: (err) => {
        this.error.set("Error al crear la tarea");
        console.error("Error al crear tarea:", err);
      },
    });
  }

  toggleComplete(task: Task): void {
    const updatedTask: Task = {
      ...task,
      isCompleted: !task.isCompleted,
    };

    this.taskService.update(task.id, updatedTask).subscribe({
      next: (updated) => {
        this.tasks.update((current) =>
          current.map((t) => (t.id === task.id ? updated : t)),
        );
        this.error.set(null);
      },
      error: (err) => {
        this.error.set("Error al actualizar la tarea");
        console.error("Error al actualizar tarea:", err);
      },
    });
  }

  deleteTask(id: number): void {
    if (!confirm("¿Estás seguro de eliminar esta tarea?")) {
      return;
    }

    this.taskService.delete(id).subscribe({
      next: () => {
        this.tasks.update((current) => current.filter((t) => t.id !== id));
        this.error.set(null);
      },
      error: (err) => {
        this.error.set("Error al eliminar la tarea");
        console.error("Error al eliminar tarea:", err);
      },
    });
  }

  startEdit(task: Task): void {
    this.editingTask = { ...task };
    this.editingTaskId.set(task.id);
  }

  cancelEdit(): void {
    this.editingTask = null;
    this.editingTaskId.set(null);
  }

  saveEdit(): void {
    if (!this.editingTask) return;

    if (!this.editingTask.title.trim()) {
      this.error.set("El título es requerido");
      return;
    }

    this.taskService.update(this.editingTask.id, this.editingTask).subscribe({
      next: (updated) => {
        this.tasks.update((current) =>
          current.map((t) => (t.id === updated.id ? updated : t)),
        );
        this.cancelEdit();
        this.error.set(null);
      },
      error: (err) => {
        this.error.set("Error al actualizar la tarea");
        console.error("Error al actualizar tarea:", err);
      },
    });
  }

  resetForm(): void {
    this.newTask = {
      title: "",
      description: "",
      isCompleted: false,
    };
  }

  isEditing(taskId: number): boolean {
    return this.editingTaskId() === taskId;
  }

  dismissError(): void {
    this.error.set(null);
  }
}
