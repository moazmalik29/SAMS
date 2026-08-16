import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Users, BookOpen, CalendarCheck, 
  FileText, LogOut, ChevronRight, Menu, Bell
} from 'lucide-react';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
}

const Layout = ({ children, title }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const role = user.role || 'Student';

  const menuItems = {
    Admin: [
      { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/admin/students', label: 'Students', icon: Users },
      { path: '/admin/faculty', label: 'Faculty', icon: Users },
      { path: '/admin/departments', label: 'Departments', icon: BookOpen },
      { path: '/admin/courses', label: 'Courses', icon: BookOpen },
      { path: '/admin/timetable', label: 'Timetable', icon: CalendarCheck },
      { path: '/admin/reports', label: 'Reports', icon: FileText },
    ],
    Faculty: [
      { path: '/faculty', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/faculty/sessions', label: 'Attendance Sessions', icon: CalendarCheck },
      { path: '/faculty/students', label: 'My Students', icon: Users },
      { path: '/faculty/courses', label: 'My Courses', icon: BookOpen },
      { path: '/faculty/reports', label: 'Reports', icon: FileText },
    ],
    Student: [
      { path: '/student', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/student/attendance', label: 'My Attendance', icon: CalendarCheck },
      { path: '/student/courses', label: 'My Courses', icon: BookOpen },
      { path: '/student/timetable', label: 'Timetable', icon: CalendarCheck },
    ],
  };

  const currentMenu = menuItems[role as keyof typeof menuItems] || menuItems.Student;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 flex flex-col
        transform transition-transform duration-300 lg:transform-none
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <span className="text-white font-bold text-lg tracking-wide">SAMS</span>
          <span className="ml-2 text-teal-500 text-xs font-medium">Portal</span>
        </div>

        <div className="px-6 py-4 border-b border-white/10">
          <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Welcome</p>
          <p className="text-white font-semibold text-sm truncate">{user.email || user.name || 'User'}</p>
          <span className="inline-block mt-1.5 px-2 py-0.5 bg-teal-500/20 text-teal-400 text-xs rounded font-medium">
            {role}
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {currentMenu.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                  ${active 
                    ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/25' 
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {active && <ChevronRight className="w-4 h-4" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-navy-900">{title}</h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
            </button>
            <div className="w-9 h-9 rounded-full bg-navy-800 flex items-center justify-center text-white font-semibold text-sm">
              {(user.name || user.email || 'U').charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;