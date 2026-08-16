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
public class CoursesController : ControllerBase
{
    private readonly AppDbContext _db;
    public CoursesController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var courses = await _db.Courses
            .Include(c => c.Department)
            .Select(c => new CourseResponse
            {
                Id = c.Id,
                Name = c.Name,
                Code = c.Code,
                CreditHours = c.CreditHours,
                DepartmentName = c.Department.Name
            })
            .ToListAsync();
        return Ok(courses);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create(CreateCourseRequest req)
    {
        var course = new Course
        {
            Name = req.Name,
            Code = req.Code,
            CreditHours = req.CreditHours,
            DepartmentId = req.DepartmentId
        };
        _db.Courses.Add(course);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Course created", id = course.Id });
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var c = await _db.Courses.FindAsync(id);
        if (c == null) return NotFound();
        _db.Courses.Remove(c);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Deleted" });
    }
}