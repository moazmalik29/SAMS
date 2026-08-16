import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { Calendar, Play, Lock, ClipboardList } from 'lucide-react';

export function FacultyDashboard() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [sections, setSections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSessions();
    fetchSections();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await api.get('/attendance/sessions');
      setSessions(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSections = async () => {
    try {
      const res = await api.get('/sections');
      setSections(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const startSession = async (sectionId: number) => {
    const today = new Date();
    try {
      await api.post('/attendance/sessions', {
        sectionId,
        date: today.toISOString().split('T')[0],
        startTime: today.toISOString(),
        endTime: new Date(today.getTime() + 90 * 60000).toISOString(),
      });
      fetchSessions();
      alert('Session started!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error starting session');
    }
  };

  const lockSession = async (id: number) => {
    try {
      await api.post(`/attendance/sessions/${id}/lock`);
      fetchSessions();
    } catch (err) {
      alert('Error locking session');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Faculty Dashboard</h1>

      <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Play className="h-5 w-5 text-green-600" />
          Start New Session
        </h3>
        <div className="flex gap-4">
          <select id="sectionSelect" className="flex-1 px-3 py-2 border rounded-md">
            <option value="">Select Section...</option>
            {sections.map((s) => (
              <option key={s.id} value={s.id}>
                {s.courseCode} - {s.courseName} ({s.semester})
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              const select = document.getElementById('sectionSelect') as HTMLSelectElement;
              if (select.value) startSession(Number(select.value));
            }}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Start Session
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <h3 className="text-lg font-semibold p-6 pb-2 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-600" />
          My Sessions
        </h3>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={4} className="px-6 py-4 text-center">Loading...</td></tr>
            ) : sessions.length === 0 ? (
              <tr><td colSpan={4} className="px-6 py-4 text-center text-gray-500">No sessions yet</td></tr>
            ) : (
              sessions.map((session) => (
                <tr key={session.id}>
                  <td className="px-6 py-4 text-sm">{session.courseCode} - {session.courseName}</td>
                  <td className="px-6 py-4 text-sm">{new Date(session.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      session.status === 'Active' ? 'bg-green-100 text-green-800' :
                      session.status === 'Locked' ? 'bg-gray-100 text-gray-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {session.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    {session.status === 'Active' && (
                      <>
                        <button onClick={() => navigate(`/attendance/${session.id}`)} className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700">
                          <ClipboardList className="h-3 w-3" />
                          Mark
                        </button>
                        <button onClick={() => lockSession(session.id)} className="flex items-center gap-1 px-3 py-1 bg-gray-600 text-white text-sm rounded-md hover:bg-gray-700">
                          <Lock className="h-3 w-3" />
                          Lock
                        </button>
                      </>
                    )}
                    {session.status === 'Locked' && <span className="text-sm text-gray-500">Read-only</span>}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}