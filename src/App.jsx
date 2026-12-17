import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/auth/Signup';
import Dashboard from './pages/student/Dashboard';
import AlumniDirectory from './pages/student/AlumniDirectory';
import CareerPaths from './pages/student/CareerPaths';
import Questions from './pages/student/Questions';
import QuestionInbox from './pages/alumni/QuestionInbox';
import AlumniProfile from './pages/student/AlumniProfile';
import MyProfile from './pages/alumni/MyProfile';
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/alumnidirectory" element={<AlumniDirectory />} />
        <Route path="/careerpaths" element={<CareerPaths />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/inbox" element={<QuestionInbox />} />
        <Route path="/alumniprofile" element={<AlumniProfile />} />
        <Route path="/myprofile" element={<MyProfile />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}