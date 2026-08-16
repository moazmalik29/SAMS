import Layout from '../components/Layout';
import { useState } from 'react';
import { 
  Play, Lock, Save, Users, Clock, Calendar, CheckCircle, 
  XCircle, AlertCircle, ChevronDown, Search 
} from 'lucide-react';

interface Student {
  id: number;
  name: string;
  regNo: string;
  status: 'Present' | 'Absent' | 'Late' | 'Excused' | '';
}

const Sessions = () => {
  const [sessionActive, setSessionActive] = useState(true);
  const [sessionLocked, setSessionLocked] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: 'Ahmad Ali', regNo: 'FA22-BCS-001', status: 'Present' },
    { id: 2, name: 'Sara Khan', regNo: 'FA22-BCS-002', status: 'Present' },
    { id: 3, name: 'Usman Farooq', regNo: 'FA22-BCS-003', status: '' },
    { id: 4, name: 'Aisha Malik', regNo: 'FA22-BCS-004', status: 'Absent' },
    { id: 5, name: 'Bilal Ahmed', regNo: 'FA22-BCS-005', status: 'Late' },
    { id: 6, name: 'Fatima Zahra', regNo: 'FA22-BCS-006', status: 'Present' },
    { id: 7, name: 'Hamza Tariq', regNo: 'FA22-BCS-007', status: '' },
    { id: 8, name: 'Zainab Bibi', regNo: 'FA22-BCS-008', status: 'Excused' },
    { id: 9, name: 'Omar Khalid', regNo: 'FA22-BCS-009', status: 'Present' },
    { id: 10, name: 'Noor Fatima', regNo: 'FA22-BCS-010', status: '' },
  ]);

  const updateStatus = (id: number, status: Student['status']) => {
    if (sessionLocked) return;
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Present': return 'bg-green-100 text-green-700 border-green-200';
      case 'Absent': return 'bg-red-100 text-red-700 border-red-200';
      case 'Late': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Excused': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Present': return <CheckCircle className="w-4 h-4" />;
      case 'Absent': return <XCircle className="w-4 h-4" />;
      case 'Late': return <Clock className="w-4 h-4" />;
      case 'Excused': return <AlertCircle className="w-4 h-4" />;
      default: return <div className="w-4 h-4 rounded-full border-2 border-gray-300" />;
    }
  };

  const presentCount = students.filter(s => s.status === 'Present').length;
  const absentCount = students.filter(s => s.status === 'Absent').length;
  const lateCount = students.filter(s => s.status === 'Late').length;
  const unmarkedCount = students.filter(s => s.status === '').length;

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.regNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout title="Attendance Sessions">
      {/* Session Info Bar */}
      <div className="card p-5 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-500 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-navy-900">CS-301: Object Oriented Programming</h2>
              <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> 10:00 AM - 11:30 AM
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" /> Section A
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> August 17, 2026
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!sessionActive ? (
              <button 
                onClick={() => setSessionActive(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Play className="w-4 h-4" /> Start Session
              </button>
            ) : (
              <>
                <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${sessionLocked ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                  <span className={`w-2 h-2 rounded-full ${sessionLocked ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`} />
                  {sessionLocked ? 'Locked' : 'Active'}
                </span>
                {!sessionLocked && (
                  <button 
                    onClick={() => setSessionLocked(true)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors"
                  >
                    <Lock className="w-4 h-4" /> Lock Session
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-navy-900">{presentCount}</p>
            <p className="text-xs text-gray-500 font-medium">Present</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
            <XCircle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-navy-900">{absentCount}</p>
            <p className="text-xs text-gray-500 font-medium">Absent</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-navy-900">{lateCount}</p>
            <p className="text-xs text-gray-500 font-medium">Late</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-gray-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-navy-900">{unmarkedCount}</p>
            <p className="text-xs text-gray-500 font-medium">Unmarked</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Roster */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-navy-900 text-lg">Student Roster</h3>
              <p className="text-sm text-gray-500 mt-0.5">Mark attendance for each student</p>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search student..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 py-2 text-sm w-64"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">#</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Reg No</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-right px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredStudents.map((student, index) => (
                  <tr 
                    key={student.id} 
                    className={`transition-colors ${sessionLocked ? 'opacity-70' : 'hover:bg-blue-50/40'}`}
                  >
                    <td className="px-6 py-4 text-sm text-gray-400 font-medium">{index + 1}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-navy-800/10 flex items-center justify-center text-navy-800 font-semibold text-sm">
                          {student.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-mono">{student.regNo}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(student.status)}`}>
                        {getStatusIcon(student.status)}
                        {student.status || 'Unmarked'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="relative inline-block">
                        <select
                          value={student.status}
                          onChange={(e) => updateStatus(student.id, e.target.value as Student['status'])}
                          disabled={sessionLocked}
                          className={`appearance-none bg-white border border-gray-200 text-gray-700 text-sm rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 cursor-pointer ${sessionLocked ? 'cursor-not-allowed opacity-60' : ''}`}
                        >
                          <option value="">Select</option>
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                          <option value="Late">Late</option>
                          <option value="Excused">Excused</option>
                        </select>
                        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No students found matching "{searchTerm}"</p>
            </div>
          )}

          {/* Save Bar */}
          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              {students.filter(s => s.status !== '').length} of {students.length} marked
            </p>
            <button 
              disabled={sessionLocked}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold transition-colors ${sessionLocked ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-teal-500 hover:bg-teal-600 text-white'}`}
            >
              <Save className="w-4 h-4" /> Save Attendance
            </button>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Session Controls */}
          <div className="card p-6">
            <h3 className="font-bold text-navy-900 mb-4">Session Controls</h3>
            <div className="space-y-3">
              <button 
                onClick={() => {
                  const allPresent = students.map(s => ({ ...s, status: 'Present' as const }));
                  if (!sessionLocked) setStudents(allPresent);
                }}
                disabled={sessionLocked}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-green-200 bg-green-50 text-green-700 hover:bg-green-100 font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckCircle className="w-4 h-4" /> Mark All Present
              </button>
              <button 
                disabled={sessionLocked}
                className="w-full btn-primary text-sm"
              >
                <Save className="w-4 h-4 inline mr-1" /> Save & Continue
              </button>
            </div>
            {sessionLocked && (
              <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg">
                <p className="text-sm text-red-700 font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4" /> Session is locked
                </p>
                <p className="text-xs text-red-500 mt-1">Attendance can no longer be modified.</p>
              </div>
            )}
          </div>

          {/* Recent Sessions */}
          <div className="card p-6">
            <h3 className="font-bold text-navy-900 mb-4">Recent Sessions</h3>
            <div className="space-y-3">
              {[
                { course: 'CS-301', date: 'Aug 16, 2026', status: 'Locked', present: 18, total: 20 },
                { course: 'CS-302', date: 'Aug 15, 2026', status: 'Locked', present: 19, total: 20 },
                { course: 'CS-301', date: 'Aug 14, 2026', status: 'Locked', present: 17, total: 20 },
              ].map((session, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-teal-200 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-gray-800">{session.course}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-navy-800/10 text-navy-800 font-medium">
                      {session.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{session.date}</span>
                    <span>{session.present}/{session.total} Present</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card p-6">
            <h3 className="font-bold text-navy-900 mb-4">Today's Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Sessions</span>
                <span className="text-sm font-bold text-navy-900">3</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Completed</span>
                <span className="text-sm font-bold text-green-600">2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">In Progress</span>
                <span className="text-sm font-bold text-teal-600">1</span>
              </div>
              <div className="h-px bg-gray-100" />
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-800">Avg. Attendance</span>
                <span className="text-sm font-bold text-navy-900">91%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Sessions;