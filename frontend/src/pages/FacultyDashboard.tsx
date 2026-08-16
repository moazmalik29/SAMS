import Layout from '../components/Layout';
import { Users, CalendarCheck, BookOpen, TrendingUp } from 'lucide-react';

const FacultyDashboard = () => {
  const stats = [
    { label: 'Total Students', value: '156', icon: Users, color: 'bg-blue-500' },
    { label: "Today's Sessions", value: '4', icon: CalendarCheck, color: 'bg-teal-500' },
    { label: 'Courses', value: '3', icon: BookOpen, color: 'bg-navy-700' },
    { label: 'Attendance Rate', value: '92%', icon: TrendingUp, color: 'bg-green-500' },
  ];

  return (
    <Layout title="Faculty Dashboard">
      {/* Stats Row */}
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

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Area */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-navy-900">Recent Sessions</h3>
            <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
              View All
            </button>
          </div>
          <div className="p-6">
            <p className="text-gray-400 text-center py-8">Your sessions content goes here</p>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-bold text-navy-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full btn-primary text-sm">
                Start New Session
              </button>
              <button className="w-full btn-secondary text-sm">
                Generate Report
              </button>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-navy-900 mb-4">Notifications</h3>
            <div className="space-y-3">
              <div className="flex gap-3 p-3 bg-teal-50 rounded-lg border-l-4 border-teal-500">
                <div>
                  <p className="text-sm font-medium text-gray-800">Session Started</p>
                  <p className="text-xs text-gray-500 mt-0.5">CS-101 at 10:00 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FacultyDashboard;