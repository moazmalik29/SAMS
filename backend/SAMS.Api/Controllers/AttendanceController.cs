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
public class AttendanceController : ControllerBase
{
    private readonly AppDbContext _db;
    public AttendanceController(AppDbContext db) => _db = db;

    [HttpGet("sessions")]
    public async Task<IActionResult> GetSessions()
    {
        var sessions = await _db.AttendanceSessions
            .Include(s => s.Section).ThenInclude(s => s.Course)
            .Include(s => s.Section).ThenInclude(s => s.Faculty)
            .Select(s => new AttendanceSessionResponse
            {
                Id = s.Id,
                CourseName = s.Section.Course.Name,
                CourseCode = s.Section.Course.Code,
                FacultyName = s.Section.Faculty.Name,
                Date = s.Date,
                Status = s.Status.ToString()
            })
            .ToListAsync();
        return Ok(sessions);
    }

    [HttpGet("sessions/{id}")]
    public async Task<IActionResult> GetSession(int id)
    {
        var session = await _db.AttendanceSessions
            .Include(s => s.Section).ThenInclude(s => s.Course)
            .Include(s => s.AttendanceRecords).ThenInclude(r => r.Student)
            .FirstOrDefaultAsync(s => s.Id == id);
        
        if (session == null) return NotFound();

        var records = session.AttendanceRecords.Select(r => new AttendanceRecordResponse
        {
            Id = r.Id,
            StudentName = r.Student.Name,
            RegistrationNo = r.Student.RegistrationNo,
            Status = r.Status.ToString(),
            Timestamp = r.Timestamp
        }).ToList();

        return Ok(new
        {
            session.Id,
            session.Date,
            session.Status,
            CourseName = session.Section.Course.Name,
            Records = records
        });
    }

    [HttpPost("sessions")]
    [Authorize(Roles = "Faculty,Admin")]
    public async Task<IActionResult> StartSession(StartSessionRequest req)
    {
        var section = await _db.Sections.FindAsync(req.SectionId);
        if (section == null) return NotFound(new { message = "Section not found" });

        var session = new AttendanceSession
        {
            SectionId = req.SectionId,
            Date = req.Date,
            StartTime = req.StartTime,
            EndTime = req.EndTime,
            Status = SessionStatus.Active
        };
        _db.AttendanceSessions.Add(session);
        await _db.SaveChangesAsync();

        return Ok(new { message = "Session started", id = session.Id });
    }

    [HttpPost("sessions/{id}/lock")]
    [Authorize(Roles = "Faculty,Admin")]
    public async Task<IActionResult> LockSession(int id)
    {
        var session = await _db.AttendanceSessions.FindAsync(id);
        if (session == null) return NotFound();
        if (session.Status == SessionStatus.Locked)
            return BadRequest(new { message = "Already locked" });

        session.Status = SessionStatus.Locked;
        await _db.SaveChangesAsync();
        return Ok(new { message = "Session locked" });
    }

    [HttpPost("mark")]
    [Authorize(Roles = "Faculty,Admin")]
    public async Task<IActionResult> MarkAttendance(BulkAttendanceRequest req)
    {
        var session = await _db.AttendanceSessions.FindAsync(req.SessionId);
        if (session == null) return NotFound(new { message = "Session not found" });
        if (session.Status == SessionStatus.Locked)
            return BadRequest(new { message = "Session is locked" });

        foreach (var record in req.Records)
        {
            var existing = await _db.AttendanceRecords
                .FirstOrDefaultAsync(r => r.SessionId == req.SessionId && r.StudentId == record.StudentId);

            if (existing != null)
            {
                existing.Status = record.Status;
                existing.Timestamp = DateTime.UtcNow;
            }
            else
            {
                _db.AttendanceRecords.Add(new AttendanceRecord
                {
                    SessionId = req.SessionId,
                    StudentId = record.StudentId,
                    Status = record.Status
                });
            }
        }
        await _db.SaveChangesAsync();
        return Ok(new { message = "Attendance saved" });
    }

    [HttpGet("my-records")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> GetMyRecords()
    {
        var userId = int.Parse(User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)!.Value);
        var student = await _db.Students.FirstOrDefaultAsync(s => s.UserId == userId);
        if (student == null) return NotFound();

        var records = await _db.AttendanceRecords
            .Where(r => r.StudentId == student.Id)
            .Include(r => r.Session).ThenInclude(s => s.Section).ThenInclude(s => s.Course)
            .Select(r => new
            {
                r.Id,
                CourseName = r.Session.Section.Course.Name,
                CourseCode = r.Session.Section.Course.Code,
                Date = r.Session.Date,
                Status = r.Status.ToString(),
                r.Timestamp
            })
            .ToListAsync();

        return Ok(records);
    }
}