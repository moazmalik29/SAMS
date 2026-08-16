namespace SAMS.Api.Models;

public enum AttendanceStatus
{
    Present,
    Absent,
    Late,
    Excused
}

public class AttendanceRecord
{
    public int Id { get; set; }
    
    public int SessionId { get; set; }
    public AttendanceSession Session { get; set; } = null!;
    
    public int StudentId { get; set; }
    public Student Student { get; set; } = null!;
    
    public AttendanceStatus Status { get; set; }
    
    public DateTime Timestamp { get; set; } = DateTime.UtcNow;
}