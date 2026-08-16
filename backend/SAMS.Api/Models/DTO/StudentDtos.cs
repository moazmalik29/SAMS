using System.ComponentModel.DataAnnotations;

namespace SAMS.Api.Models.DTOs;

public class CreateStudentRequest
{
    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;
    
    [Required, MinLength(6)]
    public string Password { get; set; } = string.Empty;
    
    [Required]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    public string RegistrationNo { get; set; } = string.Empty;
    
    public int DepartmentId { get; set; }
}

public class StudentResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string RegistrationNo { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string DepartmentName { get; set; } = string.Empty;
}