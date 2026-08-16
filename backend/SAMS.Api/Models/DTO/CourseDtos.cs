using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models.DTOs;

public class CreateCourseRequest
{
    [Required]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    public string Code { get; set; } = string.Empty;
    
    public int CreditHours { get; set; }
    public int DepartmentId { get; set; }
}

public class CourseResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public int CreditHours { get; set; }
    public string DepartmentName { get; set; } = string.Empty;
}