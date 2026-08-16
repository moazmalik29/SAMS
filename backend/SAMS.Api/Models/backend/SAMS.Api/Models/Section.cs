using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models;

public class Section
{
    public int Id { get; set; }
    
    public int CourseId { get; set; }
    public Course Course { get; set; } = null!;
    
    public int FacultyId { get; set; }
    public Faculty Faculty { get; set; } = null!;
    
    [Required]
    public string Semester { get; set; } = string.Empty;
    
    public List<AttendanceSession> AttendanceSessions { get; set; } = new();
}