using TaskManager.API.Models;

namespace TaskManager.API.Services
{
    public class TaskService : ITaskService
    {
        private readonly Dictionary<int, TaskItem> _tasks; // Using a map for constant random access.
        private int _nextId;

        public TaskService()
        {
            _tasks = new Dictionary<int, TaskItem>();
            _nextId = 1;

            SeedData(); // seeding data to test.
        }

        private void SeedData()
        {
            var task1 = new TaskItem
            {
                Id = _nextId++,
                Title = "Tarea de ejemplo 1",
                Description = "Esta es una tarea de prueba",
                IsCompleted = false,
                CreationDate = DateTime.Now
            };
            _tasks.Add(task1.Id, task1);

            var task2 = new TaskItem
            {
                Id = _nextId++,
                Title = "Tarea de ejemplo 2",
                Description = "Esta es otra tarea de prueba",
                IsCompleted = true,
                CreationDate = DateTime.Now.AddDays(-1)
            };
            _tasks.Add(task2.Id, task2);
        }

        public List<TaskItem> GetAll()
        {
            return _tasks.Values.ToList();
        }

        public TaskItem? GetById(int id)
        {
            return _tasks.TryGetValue(id, out var task) ? task : null;
        }

        public TaskItem Create(TaskItem task)
        {
            task.Id = _nextId++;
            task.CreationDate = DateTime.Now;
            _tasks.Add(task.Id, task);
            return task;
        }

        public TaskItem? Update(int id, TaskItem task)
        {
            if (!_tasks.ContainsKey(id))
                return null;

            var existingTask = _tasks[id];
            existingTask.Title = task.Title;
            existingTask.Description = task.Description;
            existingTask.IsCompleted = task.IsCompleted;

            return existingTask;
        }

        public bool Delete(int id)
        {
            return _tasks.Remove(id);
        }
    }
}
