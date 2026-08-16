using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models;

public class Student
{
    public int Id { get; set; }
    
    public int UserId { get; set; }
    public User User { get; set; } = null!;
    
    [Required]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    public string RegistrationNo { get; set; } = string.Empty;
    
    public int DepartmentId { get; set; }
    public Department Department { get; set; } = null!;
    
    public List<AttendanceRecord> AttendanceRecords { get; set; } = new();
}