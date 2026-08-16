namespace SAMS.Api.Models;

public enum SessionStatus
{
    Scheduled,
    Active,
    Locked,
    Archived
}

public class AttendanceSession
{
    public int Id { get; set; }
    
    public int SectionId { get; set; }
    public Section Section { get; set; } = null!;
    
    public DateTime Date { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    
    public SessionStatus Status { get; set; } = SessionStatus.Scheduled;
    
    public List<AttendanceRecord> AttendanceRecords { get; set; } = new();
}