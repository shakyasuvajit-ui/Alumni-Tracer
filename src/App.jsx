import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/auth/Signup';
import Dashboard from './pages/student/Dashboard';
import AlumniDirectory from './pages/student/AlumniDirectory';
import CareerPaths from './pages/student/CareerPaths';
import Questions from './pages/student/Questions';
import QuestionInbox from './pages/alumni/QuestionInbox';
import MyProfile from './pages/alumni/MyProfile';
import AlumniProfile from './pages/student/AlumniProfile';
import Analytics from './pages/admin/Analytics';
import SkillDatabase from './pages/admin/SkillDatabase';
import Reports from './pages/admin/Reports';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/student/dashboard" replace />} />
        <Route path="/auth/signup" element={<Signup />} />
        <Route path="/student/dashboard" element={<Dashboard />} />
        <Route path="/student/alumnidirectory" element={<AlumniDirectory />} />
        <Route path="/student/careerpaths" element={<CareerPaths />} />
        <Route path="/student/questions" element={<Questions />} />
        <Route path="/student/alumniprofile" element={<AlumniProfile/>} />
        <Route path="/alumni/inbox" element={<QuestionInbox />} />
        <Route path="/alumni/my-profile" element={<MyProfile />} />
        <Route path="/admin/analytics" element={<Analytics />} />
        <Route path="/admin/skilldatabase" element={<SkillDatabase />} />
        <Route path="/admin/reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/auth/signup" replace />} />
      </Routes>
    </BrowserRouter>
  );
}