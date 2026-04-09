using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[Route("api/[controller]")]
[ApiController]
public class TasksController : ControllerBase
{
    private readonly TaskContext _context;
    private readonly ILogger<TasksController> _logger;

    public TasksController(TaskContext context, ILogger<TasksController> logger)
    {
        _context = context;
        _logger = logger;
    }

    // GET: api/Tasks
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Task>>> GetTasks()
    {
        _logger.LogInformation("Retrieving all tasks");
        return await _context.Tasks.ToListAsync();
    }

    // GET: api/Tasks/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Task>> GetTask(int id)
    {
        _logger.LogInformation("Retrieving task with ID {Id}", id);
        var task = await _context.Tasks.FindAsync(id);

        if (task == null)
        {
            _logger.LogWarning("Task with ID {Id} not found", id);
            return NotFound();
        }

        return task;
    }

    // POST: api/Tasks
    [HttpPost]
    public async Task<ActionResult<Task>> PostTask(Task task)
    {
        if (!ModelState.IsValid)
        {
            _logger.LogWarning("Invalid model state for POST task");
            return BadRequest(ModelState);
        }

        _logger.LogInformation("Creating new task: {Title}", task.Title);
        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetTask", new { id = task.Id }, task);
    }

    // PUT: api/Tasks/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutTask(int id, Task task)
    {
        if (id != task.Id)
        {
            _logger.LogWarning("ID mismatch for PUT task: URL {UrlId}, Body {BodyId}", id, task.Id);
            return BadRequest("ID mismatch");
        }

        if (!ModelState.IsValid)
        {
            _logger.LogWarning("Invalid model state for PUT task {Id}", id);
            return BadRequest(ModelState);
        }

        _logger.LogInformation("Updating task {Id}: {Title}", id, task.Title);
        _context.Entry(task).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!TaskExists(id))
            {
                _logger.LogWarning("Task {Id} not found during update", id);
                return NotFound();
            }
            else
            {
                _logger.LogError("Concurrency exception updating task {Id}", id);
                throw;
            }
        }

        return NoContent();
    }

    // DELETE: api/Tasks/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        _logger.LogInformation("Deleting task {Id}", id);
        var task = await _context.Tasks.FindAsync(id);
        if (task == null)
        {
            _logger.LogWarning("Task {Id} not found for deletion", id);
            return NotFound();
        }

        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // PATCH: api/Tasks/5/complete
    [HttpPatch("{id}/complete")]
    public async Task<ActionResult<Task>> CompleteTask(int id, [FromBody] CompleteTaskRequest request)
    {
        _logger.LogInformation("Completing task {Id}", id);
        var task = await _context.Tasks.FindAsync(id);
        if (task == null)
        {
            _logger.LogWarning("Task {Id} not found for completion", id);
            return NotFound();
        }

        if (task.Status == "Concluída")
        {
            _logger.LogWarning("Task {Id} is already completed", id);
            return BadRequest("Task is already completed");
        }

        task.Status = request.Status;
        task.CompletedAt = DateTime.Parse(request.CompletedAt);
        task.CompletedBy = request.CompletedBy;

        try
        {
            await _context.SaveChangesAsync();
            _logger.LogInformation("Task {Id} completed by {CompletedBy} at {CompletedAt}", id, task.CompletedBy, task.CompletedAt);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error completing task {Id}", id);
            return StatusCode(500, "Internal server error");
        }

        return task;
    }

    private bool TaskExists(int id)
    {
        return _context.Tasks.Any(e => e.Id == id);
    }
}

public class CompleteTaskRequest
{
    public string Status { get; set; } = "Concluída";
    public string CompletedAt { get; set; } = string.Empty;
    public string CompletedBy { get; set; } = "Usuário";
}