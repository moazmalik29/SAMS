import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';

// Import your dashboard pages here
// Change these paths to match your actual file names
import FacultyDashboard from './pages/FacultyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';

// Import other pages as needed
// import Students from './pages/Students';
// import Faculty from './pages/Faculty';
// import Departments from './pages/Departments';
// import Courses from './pages/Courses';
// import Sessions from './pages/Sessions';
// import Reports from './pages/Reports';
// import Timetable from './pages/Timetable';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Faculty Routes */}
        <Route path="/faculty" element={<FacultyDashboard />} />
        {/* <Route path="/faculty/sessions" element={<Sessions />} />
        <Route path="/faculty/students" element={<Students />} />
        <Route path="/faculty/courses" element={<Courses />} />
        <Route path="/faculty/reports" element={<Reports />} /> */}
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        {/* <Route path="/admin/students" element={<Students />} />
        <Route path="/admin/faculty" element={<Faculty />} />
        <Route path="/admin/departments" element={<Departments />} />
        <Route path="/admin/courses" element={<Courses />} />
        <Route path="/admin/timetable" element={<Timetable />} />
        <Route path="/admin/reports" element={<Reports />} /> */}
        
        {/* Student Routes */}
        <Route path="/student" element={<StudentDashboard />} />
        {/* <Route path="/student/attendance" element={<Attendance />} />
        <Route path="/student/courses" element={<Courses />} />
        <Route path="/student/timetable" element={<Timetable />} /> */}
      </Routes>
    </Router>
  );
}

export default App;