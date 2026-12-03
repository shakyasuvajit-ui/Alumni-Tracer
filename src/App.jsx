import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import Login from './pages/login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
export default function App() {
  return(
          <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />

        <Route element={<ProtectedRoute roles={['student']} />}>
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/alumni" element={<AlumniDirectory/>} />
          <Route path="/alumni/:id" element={<AlumniProfile/>} />
          <Route path="/career-paths" element={<CareerPaths/>} />
          <Route path="/questions" element={<Questions/>}/>
        </Route>

        <Route element={<ProtectedRoute roles={['alumni']} />}>
          <Route path="/me" element={<MyProfile/>} />
        </Route>

        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path="/admin" element={<Analytics/>} />
          <Route path="/admin/registrations" element={<Registrations/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}