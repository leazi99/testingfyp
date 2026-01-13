import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Landing/Home';

import ClientDashboard from './pages/Client/ClientDashboard';
import FreelancerDashboard from './pages/Freelancer/FreelancerDashboard';
import AdminDashboard from './pages/Admin/AdminDashboard';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Client Routes */}
        <Route path="/client/*" element={<ClientDashboard />} />

        {/* Freelancer Routes */}
        <Route path="/freelancer/*" element={<FreelancerDashboard />} />

        {/* Admin Routes */}
        <Route path="/admin/*" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
