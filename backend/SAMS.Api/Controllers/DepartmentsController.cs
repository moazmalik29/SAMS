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
public class DepartmentsController : ControllerBase
{
    private readonly AppDbContext _db;
    public DepartmentsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var depts = await _db.Departments
            .Select(d => new DepartmentResponse { Id = d.Id, Name = d.Name })
            .ToListAsync();
        return Ok(depts);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
    {
        var d = await _db.Departments.FindAsync(id);
        if (d == null) return NotFound();
        return Ok(new DepartmentResponse { Id = d.Id, Name = d.Name });
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create(CreateDepartmentRequest req)
    {
        var dept = new Department { Name = req.Name };
        _db.Departments.Add(dept);
        await _db.SaveChangesAsync();
        return Ok(new DepartmentResponse { Id = dept.Id, Name = dept.Name });
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, CreateDepartmentRequest req)
    {
        var dept = await _db.Departments.FindAsync(id);
        if (dept == null) return NotFound();
        dept.Name = req.Name;
        await _db.SaveChangesAsync();
        return Ok(new DepartmentResponse { Id = dept.Id, Name = dept.Name });
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var dept = await _db.Departments.FindAsync(id);
        if (dept == null) return NotFound();
        _db.Departments.Remove(dept);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Deleted" });
    }
}