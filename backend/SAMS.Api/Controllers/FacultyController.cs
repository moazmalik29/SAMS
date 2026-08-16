using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SAMS.Api.Data;
using SAMS.Api.Models;
using SAMS.Api.Models.DTOs;

namespace SAMS.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class FacultyController : ControllerBase
{
    private readonly AppDbContext _db;
    public FacultyController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var faculty = await _db.Faculty
            .Include(f => f.User)
            .Include(f => f.Department)
            .Select(f => new FacultyResponse
            {
                Id = f.Id,
                Name = f.Name,
                Email = f.User.Email,
                DepartmentName = f.Department.Name
            })
            .ToListAsync();
        return Ok(faculty);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create(CreateFacultyRequest req)
    {
        if (await _db.Users.AnyAsync(u => u.Email == req.Email))
            return BadRequest(new { message = "Email already exists" });

        var user = new User
        {
            Email = req.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password),
            Role = "Faculty"
        };
        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        var faculty = new Faculty
        {
            UserId = user.Id,
            Name = req.Name,
            DepartmentId = req.DepartmentId
        };
        _db.Faculty.Add(faculty);
        await _db.SaveChangesAsync();

        return Ok(new { message = "Faculty created", id = faculty.Id });
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var f = await _db.Faculty.FindAsync(id);
        if (f == null) return NotFound();
        _db.Faculty.Remove(f);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Deleted" });
    }
}