using System.Security.Claims;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services
    .AddAuthentication("SimpleBearer")
    .AddScheme<AuthenticationSchemeOptions, SimpleBearerAuthenticationHandler>(
        "SimpleBearer", options => { });

builder.Services.AddAuthorization();

builder.Services.AddControllers();

var app = builder.Build();

app.UseCors("AngularApp");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();

public class SimpleBearerAuthenticationHandler : AuthenticationHandler<AuthenticationSchemeOptions>
{
    public SimpleBearerAuthenticationHandler(
        IOptionsMonitor<AuthenticationSchemeOptions> options,
        ILoggerFactory logger,
        UrlEncoder encoder)
        : base(options, logger, encoder)
    {
    }

    protected override Task<AuthenticateResult> HandleAuthenticateAsync()
    {
        if (!Request.Headers.TryGetValue("Authorization", out var authHeader))
        {
            return Task.FromResult(AuthenticateResult.Fail("Missing Authorization header"));
        }

        if (authHeader.ToString() != "Bearer ABC")
        {
            return Task.FromResult(AuthenticateResult.Fail("Invalid token"));
        }

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, "DemoUser")
        };

        var identity = new ClaimsIdentity(claims, Scheme.Name);
        var principal = new ClaimsPrincipal(identity);
        var ticket = new AuthenticationTicket(principal, Scheme.Name);

        return Task.FromResult(AuthenticateResult.Success(ticket));
    }
}

[ApiController]
[Route("posts")]
public class PostsController : ControllerBase
{
    private static readonly List<Post> Posts = new()
    {
        new Post
        {
            Id = 1,
            User = "Alice",
            Content = "Hello world",
            Comments = new List<string> { "Nice!", "Welcome!" }
        }
    };

    [Authorize]
    [HttpGet]
    public IActionResult GetAll() => Ok(Posts);

    [Authorize]
    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var post = Posts.FirstOrDefault(p => p.Id == id);
        return post is null ? NotFound() : Ok(post);
    }

    [Authorize]
    [HttpPost]
    public IActionResult Create(CreatePostRequest request)
    {
        var post = new Post
        {
            Id = Posts.Count == 0 ? 1 : Posts.Max(x => x.Id) + 1,
            User = request.User,
            Content = request.Content,
            Comments = request.Comments ?? new List<string>()
        };

        Posts.Add(post);
        return Created($"/posts/{post.Id}", post);
    }

    [Authorize]
    [HttpPut("{id}")]
    public IActionResult Update(int id, UpdatePostRequest request)
    {
        var post = Posts.FirstOrDefault(p => p.Id == id);
        if (post is null) return NotFound();

        post.User = request.User ?? post.User;
        post.Content = request.Content ?? post.Content;
        post.Comments = request.Comments ?? post.Comments;

        return Ok(post);
    }

    [Authorize]
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var post = Posts.FirstOrDefault(p => p.Id == id);
        if (post is null) return NotFound();

        Posts.Remove(post);
        return NoContent();
    }
}

public class Post
{
    public int Id { get; set; }
    public string User { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public List<string> Comments { get; set; } = new();
}

public class CreatePostRequest
{
    public string User { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public List<string>? Comments { get; set; }
}

public class UpdatePostRequest
{
    public string? User { get; set; }
    public string? Content { get; set; }
    public List<string>? Comments { get; set; }
}

// Role management is not implemented in the controller, but we can define a simple Role class for future use.

public class Role
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}

[ApiController]
[Route("roles")]
public class RolesController : ControllerBase
{
    private static readonly List<Role> Roles = new()
    {
        new Role { Id = 1, Name = "Admin" },
        new Role { Id = 2, Name = "User" }
    };

    // Return all the roles
    [HttpGet]
    public IActionResult GetRoles() => Ok(Roles);
}

[ApiController]
[Route("todos")]
public class TodosController : ControllerBase
{
    private static readonly List<Todo> Todos = new()
    {
        new Todo { Id = 1, Title = "Learn C#", IsCompleted = true },
        new Todo { Id = 2, Title = "Build an API", IsCompleted = false }
    };

    // Return all the todos
    [HttpGet]
    public IActionResult GetTodos() => Ok(Todos);

    // Create a new Todo item
    [HttpPost]
    public IActionResult CreateTodo(Todo todo)
    { 
        todo.Id = Todos.Count == 0 ? 1 : Todos.Max(t => t.Id) + 1;

        Todos.Add(todo);
        return Created($"/todos/{todo.Id}", todo);
    }

    // Update a Todo item by ID
    [HttpPut("{id}")]
    public IActionResult UpdateTodo(int id, Todo updatedTodo)
    {
        var todo = Todos.FirstOrDefault(t => t.Id == id);
        if (todo is null) return NotFound();

        todo.Title = updatedTodo.Title;
        todo.IsCompleted = updatedTodo.IsCompleted;

        return Ok(todo);
    }

    // Delete a Todo item by ID
    [HttpDelete("{id}")]
    public IActionResult DeleteTodo(int id)
    {
        var todo = Todos.FirstOrDefault(t => t.Id == id);
        if (todo is null) return NotFound();

        Todos.Remove(todo);
        return NoContent();
    }
}

public class Todo
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public bool IsCompleted { get; set; } = false;
}