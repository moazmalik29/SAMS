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
public class SectionsController : ControllerBase
{
    private readonly AppDbContext _db;
    public SectionsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var sections = await _db.Sections
            .Include(s => s.Course)
            .Include(s => s.Faculty)
            .Select(s => new SectionResponse
            {
                Id = s.Id,
                CourseName = s.Course.Name,
                CourseCode = s.Course.Code,
                FacultyName = s.Faculty.Name,
                Semester = s.Semester
            })
            .ToListAsync();
        return Ok(sections);
    }

    [HttpGet("faculty/{facultyId}")]
    public async Task<IActionResult> GetByFaculty(int facultyId)
    {
        var sections = await _db.Sections
            .Include(s => s.Course)
            .Where(s => s.FacultyId == facultyId)
            .Select(s => new SectionResponse
            {
                Id = s.Id,
                CourseName = s.Course.Name,
                CourseCode = s.Course.Code,
                FacultyName = s.Faculty.Name,
                Semester = s.Semester
            })
            .ToListAsync();
        return Ok(sections);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create(CreateSectionRequest req)
    {
        var section = new Section
        {
            CourseId = req.CourseId,
            FacultyId = req.FacultyId,
            Semester = req.Semester
        };
        _db.Sections.Add(section);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Section created", id = section.Id });
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var s = await _db.Sections.FindAsync(id);
        if (s == null) return NotFound();
        _db.Sections.Remove(s);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Deleted" });
    }
}