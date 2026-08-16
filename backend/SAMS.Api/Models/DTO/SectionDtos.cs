using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models.DTOs;

public class CreateSectionRequest
{
    public int CourseId { get; set; }
    public int FacultyId { get; set; }
    
    [Required]
    public string Semester { get; set; } = string.Empty;
}

public class SectionResponse
{
    public int Id { get; set; }
    public string CourseName { get; set; } = string.Empty;
    public string CourseCode { get; set; } = string.Empty;
    public string FacultyName { get; set; } = string.Empty;
    public string Semester { get; set; } = string.Empty;
}