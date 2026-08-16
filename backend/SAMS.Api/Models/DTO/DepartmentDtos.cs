using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models.DTOs;

public class CreateDepartmentRequest
{
    [Required]
    public string Name { get; set; } = string.Empty;
}

public class DepartmentResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}