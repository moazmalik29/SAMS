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
public class StudentsController : ControllerBase
{
    private readonly AppDbContext _db;
    public StudentsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var students = await _db.Students
            .Include(s => s.User)
            .Include(s => s.Department)
            .Select(s => new StudentResponse
            {
                Id = s.Id,
                Name = s.Name,
                RegistrationNo = s.RegistrationNo,
                Email = s.User.Email,
                DepartmentName = s.Department.Name
            })
            .ToListAsync();
        return Ok(students);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
    {
        var s = await _db.Students
            .Include(s => s.User)
            .Include(s => s.Department)
            .Where(s => s.Id == id)
            .Select(s => new StudentResponse
            {
                Id = s.Id,
                Name = s.Name,
                RegistrationNo = s.RegistrationNo,
                Email = s.User.Email,
                DepartmentName = s.Department.Name
            })
            .FirstOrDefaultAsync();
        if (s == null) return NotFound();
        return Ok(s);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create(CreateStudentRequest req)
    {
        if (await _db.Users.AnyAsync(u => u.Email == req.Email))
            return BadRequest(new { message = "Email already exists" });

        var user = new User
        {
            Email = req.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password),
            Role = "Student"
        };
        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        var student = new Student
        {
            UserId = user.Id,
            Name = req.Name,
            RegistrationNo = req.RegistrationNo,
            DepartmentId = req.DepartmentId
        };
        _db.Students.Add(student);
        await _db.SaveChangesAsync();

        return Ok(new { message = "Student created", id = student.Id });
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var student = await _db.Students.FindAsync(id);
        if (student == null) return NotFound();
        _db.Students.Remove(student);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Deleted" });
    }
}