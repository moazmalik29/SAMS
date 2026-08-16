import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { Save, ArrowLeft } from 'lucide-react';

export function AttendancePage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState<any>(null);
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSession();
  }, [sessionId]);

  const fetchSession = async () => {
    try {
      const res = await api.get(`/attendance/sessions/${sessionId}`);
      setSession(res.data);
      setRecords(res.data.records || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = (studentId: number, status: string) => {
    setRecords(prev => prev.map(r => 
      r.studentId === studentId ? { ...r, status } : r
    ));
  };

  const saveAttendance = async () => {
    try {
      const payload = {
        sessionId: Number(sessionId),
        records: records.map(r => ({
          studentId: r.studentId || r.id,
          status: r.status || 'Absent'
        }))
      };
      await api.post('/attendance/mark', payload);
      alert('Attendance saved!');
      navigate('/faculty');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error saving attendance');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div>
      <button onClick={() => navigate('/faculty')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {session?.courseName} - {session?.courseCode}
        </h1>
        <p className="text-gray-600 mb-6">
          Date: {new Date(session?.date).toLocaleDateString()} | Status: {session?.status}
        </p>

        <table className="min-w-full divide-y divide-gray-200 mb-6">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registration No</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {records.length === 0 ? (
              <tr><td colSpan={3} className="px-6 py-8 text-center text-gray-500">No students enrolled in this section yet.</td></tr>
            ) : (
              records.map((record: any) => (
                <tr key={record.id || record.studentId}>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{record.studentName}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{record.registrationNo}</td>
                  <td className="px-6 py-4">
                    <select
                      value={record.status || 'Absent'}
                      onChange={(e) => updateStatus(record.studentId || record.id, e.target.value)}
                      disabled={session?.status === 'Locked'}
                      className="block w-32 px-2 py-1 border rounded-md text-sm"
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Late">Late</option>
                      <option value="Excused">Excused</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {session?.status !== 'Locked' && (
          <button onClick={saveAttendance} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            <Save className="h-4 w-4" />
            Save Attendance
          </button>
        )}
      </div>
    </div>
  );
}