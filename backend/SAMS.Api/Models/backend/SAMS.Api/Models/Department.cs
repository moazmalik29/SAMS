using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models;

public class Department
{
    public int Id { get; set; }
    
    [Required]
    public string Name { get; set; } = string.Empty;
    
    public List<Student> Students { get; set; } = new();
    public List<Faculty> Faculty { get; set; } = new();
    public List<Course> Courses { get; set; } = new();
}