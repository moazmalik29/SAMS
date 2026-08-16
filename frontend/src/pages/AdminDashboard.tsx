import { useState, useEffect } from 'react';
import { api } from '../api/client';
import { Plus, Trash2, Users, BookOpen, Building2, School } from 'lucide-react';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'departments' | 'students' | 'faculty' | 'courses'>('departments');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/${activeTab}`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post(`/${activeTab}`, formData);
      setFormData({});
      fetchData();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error creating');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    try {
      await api.delete(`/${activeTab}/${id}`);
      fetchData();
    } catch (err) {
      alert('Error deleting');
    }
  };

  const tabs = [
    { key: 'departments' as const, label: 'Departments', icon: Building2 },
    { key: 'students' as const, label: 'Students', icon: Users },
    { key: 'faculty' as const, label: 'Faculty', icon: School },
    { key: 'courses' as const, label: 'Courses', icon: BookOpen },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
      
      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === tab.key
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50 border'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Add New {activeTab.slice(0, -1)}</h3>
          <form onSubmit={handleCreate} className="space-y-4">
            {activeTab === 'departments' && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  required
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 block w-full px-3 py-2 border rounded-md"
                  placeholder="Computer Science"
                />
              </div>
            )}
            
            {activeTab === 'students' && (
              <>
                <input required placeholder="Name" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Email" type="email" value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Password" type="password" value={formData.password || ''} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Registration No" value={formData.registrationNo || ''} onChange={(e) => setFormData({ ...formData, registrationNo: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Department ID" type="number" value={formData.departmentId || ''} onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
              </>
            )}

            {activeTab === 'faculty' && (
              <>
                <input required placeholder="Name" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Email" type="email" value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Password" type="password" value={formData.password || ''} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Department ID" type="number" value={formData.departmentId || ''} onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
              </>
            )}

            {activeTab === 'courses' && (
              <>
                <input required placeholder="Name" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Code" value={formData.code || ''} onChange={(e) => setFormData({ ...formData, code: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Credit Hours" type="number" value={formData.creditHours || ''} onChange={(e) => setFormData({ ...formData, creditHours: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
                <input required placeholder="Department ID" type="number" value={formData.departmentId || ''} onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })} className="block w-full px-3 py-2 border rounded-md" />
              </>
            )}

            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 flex items-center justify-center gap-2">
              <Plus className="h-4 w-4" />
              Create
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {data.length > 0 && Object.keys(data[0]).map((key) => (
                  <th key={key} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{key}</th>
                ))}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan={10} className="px-6 py-4 text-center text-gray-500">Loading...</td></tr>
              ) : data.length === 0 ? (
                <tr><td colSpan={10} className="px-6 py-4 text-center text-gray-500">No data</td></tr>
              ) : (
                data.map((item: any) => (
                  <tr key={item.id}>
                    {Object.values(item).map((val: any, i) => (
                      <td key={i} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{val}</td>
                    ))}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}