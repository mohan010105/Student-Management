import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Auth/Register';
import ResetPassword from './pages/Auth/ResetPassword';
import DashboardLayout from './layouts/DashboardLayout';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminManagement from './pages/AdminManagement';
import SeatingManagerDashboard from './pages/SeatingManagerDashboard';
import ClubCoordinatorDashboard from './pages/ClubCoordinatorDashboard';
import ModuleMindMap from './pages/ModuleMindMap';
import ModuleHallTicket from './pages/ModuleHallTicket';
import ModuleSeating from './pages/ModuleSeating';
import ModuleClubEvent from './pages/ModuleClubEvent';
import ModuleClubs from './pages/ModuleClubs';
import ModuleEventSubmit from './pages/ModuleEventSubmit';
import ModuleCalendar from './pages/ModuleCalendar';
import ModuleIntervention from './pages/ModuleIntervention';
import FacultyManagement from './pages/Admin/FacultyManagement';
import EventManagement from './pages/Admin/EventManagement';
import SystemSettings from './pages/Admin/SystemSettings';
import Notifications from './pages/Admin/Notifications';
import AdminProfile from './pages/Admin/AdminProfile';
import FacultyDashboard from './pages/Faculty/FacultyDashboard';
import FacultyAttendance from './pages/Faculty/FacultyAttendance';
import FacultyReports from './pages/Faculty/FacultyReports';
import FacultyProfile from './pages/Faculty/FacultyProfile';
import StudentAttendance from './pages/Student/Attendance';
import StudentProfile from './pages/Student/Profile';
import FeeDetails from './pages/Student/FeeDetails';
import StudentAnnouncements from './pages/Student/Announcements';
import FacultyAnnouncements from './pages/Faculty/FacultyAnnouncements';
import StudentStudyMaterial from './pages/Student/StudyMaterial';
import FacultyStudyMaterial from './pages/Faculty/FacultyStudyMaterial';
import Library from './pages/Student/Library';

// Shared Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, role, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
          <p className="text-slate-500 text-sm font-medium tracking-wide">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    if (role === 'admin') return <Navigate to="/admin-dashboard" replace />;
    if (role === 'faculty') return <Navigate to="/faculty-dashboard" replace />;
    return <Navigate to="/student" replace />;
  }

  return children;
};



function App() {
  return (
    <AuthProvider>
      <div className="app-wrapper min-h-screen">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected Layout Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            {/* Automatic Redirect based on root */}
            <Route index element={<Navigate to="/student" replace />} />

            {/* Student Domain */}
            <Route path="student" element={
              <ProtectedRoute allowedRoles={['student', 'admin']}>
                <StudentDashboard />
              </ProtectedRoute>
            } />
            <Route path="student/attendance" element={
              <ProtectedRoute allowedRoles={['student', 'admin']}>
                <StudentAttendance />
              </ProtectedRoute>
            } />
            <Route path="student/profile" element={
              <ProtectedRoute allowedRoles={['student', 'faculty']}>
                <StudentProfile />
              </ProtectedRoute>
            } />
            <Route path="student/fees" element={
              <ProtectedRoute allowedRoles={['student', 'admin']}>
                <FeeDetails />
              </ProtectedRoute>
            } />
            <Route path="student/announcements" element={
              <ProtectedRoute allowedRoles={['student', 'admin', 'faculty']}>
                <StudentAnnouncements />
              </ProtectedRoute>
            } />
            <Route path="student/study-materials" element={
              <ProtectedRoute allowedRoles={['student', 'admin']}>
                <StudentStudyMaterial />
              </ProtectedRoute>
            } />
            <Route path="student/library" element={
              <ProtectedRoute allowedRoles={['student', 'admin']}>
                <Library />
              </ProtectedRoute>
            } />

            {/* Faculty Domain */}
            <Route path="faculty-dashboard" element={
              <ProtectedRoute allowedRoles={['faculty', 'admin']}>
                <FacultyDashboard />
              </ProtectedRoute>
            } />
            <Route path="faculty/attendance" element={
              <ProtectedRoute allowedRoles={['faculty', 'admin']}>
                <FacultyAttendance />
              </ProtectedRoute>
            } />
            <Route path="faculty/reports" element={
              <ProtectedRoute allowedRoles={['faculty', 'admin']}>
                <FacultyReports />
              </ProtectedRoute>
            } />
            <Route path="faculty/profile" element={
              <ProtectedRoute allowedRoles={['faculty', 'admin']}>
                <FacultyProfile />
              </ProtectedRoute>
            } />
            <Route path="faculty/announcements" element={
              <ProtectedRoute allowedRoles={['faculty', 'admin']}>
                <FacultyAnnouncements />
              </ProtectedRoute>
            } />
            <Route path="faculty/study-materials" element={
              <ProtectedRoute allowedRoles={['faculty', 'admin']}>
                <FacultyStudyMaterial />
              </ProtectedRoute>
            } />

            {/* Admin Domain */}
            <Route path="admin-dashboard" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminManagement />
              </ProtectedRoute>
            } />
            <Route path="admin/profile" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminProfile />
              </ProtectedRoute>
            } />
            <Route path="admin/faculty" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <FacultyManagement />
              </ProtectedRoute>
            } />
            <Route path="admin/events" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <EventManagement />
              </ProtectedRoute>
            } />
            <Route path="admin/settings" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <SystemSettings />
              </ProtectedRoute>
            } />
            <Route path="admin/notifications" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Notifications />
              </ProtectedRoute>
            } />

            {/* Academic Modules */}
            <Route path="module/calendar" element={<ModuleCalendar />} />
            <Route path="module/hall-ticket" element={<ModuleHallTicket />} />
            <Route path="module/seating" element={<ModuleSeating />} />
            <Route path="module/mind-map" element={<ModuleMindMap />} />
            <Route path="module/clubs" element={<ModuleClubs />} />
            <Route path="module/club-event" element={<ModuleClubEvent />} />
            <Route path="module/event-submit" element={<ModuleEventSubmit />} />
            <Route path="module/intervention" element={<ModuleIntervention />} />

            {/* Manager Dashboards */}
            <Route path="seating-manager" element={
              <ProtectedRoute allowedRoles={['seating_manager', 'admin']}>
                <SeatingManagerDashboard />
              </ProtectedRoute>
            } />
            <Route path="club-coordinator" element={
              <ProtectedRoute allowedRoles={['club_coordinator', 'admin']}>
                <ClubCoordinatorDashboard />
              </ProtectedRoute>
            } />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
