using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.WithOrigins("http://localhost:4200").AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();
app.UseCors();

app.MapPost("/api/reminders", async (Reminder reminder, AppDbContext db) =>
{
    db.Reminders.Add(reminder);
    await db.SaveChangesAsync();
    return Results.Ok(reminder);
});

app.Run();
