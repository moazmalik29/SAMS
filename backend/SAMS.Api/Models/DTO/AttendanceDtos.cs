using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models.DTOs;

public class StartSessionRequest
{
    public int SectionId { get; set; }
    public DateTime Date { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
}

public class MarkAttendanceRequest
{
    public int StudentId { get; set; }
    public AttendanceStatus Status { get; set; }
}

public class BulkAttendanceRequest
{
    public int SessionId { get; set; }
    public List<MarkAttendanceRequest> Records { get; set; } = new();
}

public class AttendanceSessionResponse
{
    public int Id { get; set; }
    public string CourseName { get; set; } = string.Empty;
    public string CourseCode { get; set; } = string.Empty;
    public string FacultyName { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    public string Status { get; set; } = string.Empty;
}

public class AttendanceRecordResponse
{
    public int Id { get; set; }
    public string StudentName { get; set; } = string.Empty;
    public string RegistrationNo { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public DateTime Timestamp { get; set; }
}