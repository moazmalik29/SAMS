using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models;

public class Faculty
{
    public int Id { get; set; }
    
    public int UserId { get; set; }
    public User User { get; set; } = null!;
    
    [Required]
    public string Name { get; set; } = string.Empty;
    
    public int DepartmentId { get; set; }
    public Department Department { get; set; } = null!;
    
    public List<Section> Sections { get; set; } = new();
}