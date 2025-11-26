using Microsoft.AspNetCore.Mvc;
using TaskManager.API.Models;
using TaskManager.API.Services;

namespace TaskManager.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        private readonly ITaskService _taskService;

        public TasksController(ITaskService taskService)
        {
            _taskService = taskService;
        }

        // GET: api/tasks
        [HttpGet]
        public ActionResult<List<TaskItem>> GetAll()
        {
            var tasks = _taskService.GetAll();
            return Ok(tasks);
        }

        // GET: api/tasks/{id}
        [HttpGet("{id}")]
        public ActionResult<TaskItem> GetById(int id)
        {
            var task = _taskService.GetById(id);

            if (task == null)
                return NotFound(new { message = $"Tarea con ID {id} no encontrada" });

            return Ok(task);
        }

        // POST: api/tasks
        [HttpPost]
        public ActionResult<TaskItem> Create([FromBody] TaskItem task)
        {
            if (string.IsNullOrWhiteSpace(task.Title))
                return BadRequest(new { message = "El título es requerido" });

            var createdTask = _taskService.Create(task);
            return CreatedAtAction(nameof(GetById), new { id = createdTask.Id }, createdTask);
        }

        // PUT: api/tasks/{id}
        [HttpPut("{id}")]
        public ActionResult<TaskItem> Update(int id, [FromBody] TaskItem task)
        {
            if (string.IsNullOrWhiteSpace(task.Title))
                return BadRequest(new { message = "El título es requerido" });

            var updatedTask = _taskService.Update(id, task);

            if (updatedTask == null)
                return NotFound(new { message = $"Tarea con ID {id} no encontrada" });

            return Ok(updatedTask);
        }

        // DELETE: api/tasks/{id}
        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            var deleted = _taskService.Delete(id);

            if (!deleted)
                return NotFound(new { message = $"Tarea con ID {id} no encontrada" });

            return NoContent();
        }
    }
}
