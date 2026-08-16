import Layout from '../components/Layout';
import { Users, BookOpen, FileText } from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Students', value: '1,240', icon: Users, color: 'bg-blue-500' },
    { label: 'Faculty Members', value: '86', icon: Users, color: 'bg-teal-500' },
    { label: 'Courses', value: '45', icon: BookOpen, color: 'bg-navy-700' },
    { label: 'Departments', value: '8', icon: FileText, color: 'bg-purple-500' },
  ];

  return (
    <Layout title="Admin Dashboard">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-navy-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <p className="text-gray-400 text-center py-8">Activity log content goes here</p>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-navy-900">System Overview</h3>
          </div>
          <div className="p-6">
            <p className="text-gray-400 text-center py-8">Overview charts go here</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;