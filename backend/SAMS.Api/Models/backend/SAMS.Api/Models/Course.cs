using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models;

public class Course
{
    public int Id { get; set; }
    
    [Required]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    public string Code { get; set; } = string.Empty;
    
    public int CreditHours { get; set; }
    
    public int DepartmentId { get; set; }
    public Department Department { get; set; } = null!;
    
    public List<Section> Sections { get; set; } = new();
}