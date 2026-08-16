import Layout from '../components/Layout';
import { CalendarCheck, BookOpen, TrendingUp, Clock } from 'lucide-react';

const StudentDashboard = () => {
  const stats = [
    { label: 'Attendance %', value: '94%', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Courses', value: '5', icon: BookOpen, color: 'bg-navy-700' },
    { label: 'Present Days', value: '42', icon: CalendarCheck, color: 'bg-teal-500' },
    { label: 'Absent Days', value: '3', icon: Clock, color: 'bg-red-500' },
  ];

  return (
    <Layout title="Student Dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-navy-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-navy-900">My Attendance</h3>
          </div>
          <div className="p-6">
            <p className="text-gray-400 text-center py-8">Attendance table goes here</p>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-bold text-navy-900 mb-4">Today's Classes</h3>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-lg border-l-4 border-teal-500">
              <p className="text-sm font-semibold text-gray-800">CS-301</p>
              <p className="text-xs text-gray-500">10:00 AM - 11:30 AM</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm font-semibold text-gray-800">MATH-201</p>
              <p className="text-xs text-gray-500">01:00 PM - 02:30 PM</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StudentDashboard;