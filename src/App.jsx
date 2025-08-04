
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import BidForm from './components/BidForm';
import Chat from './components/Chat';
import PaymentForm from './components/PaymentForm';
import ReviewForm from './components/ReviewForm';
import Login from "./pages/Login"
import Home from './components/Home';
import Announcements from './components/Announcements';
import Register from './pages/Register';
import Profile from './pages/Profile';
import ProjectDetail from './pages/ProjectDetail';
import AdminDashboard from './pages/AdminDashboard';
import Contact from './components/Contact'; // Ajout de Contact

function App() {
  return (
    
    <AuthProvider>
      <Router>
        <Navbar /> 
        <main className="container mx-auto p-6 mt-16"> 
          <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/projects" element={<ProjectList />} />
            <Route path="/projects/new" element={<ProjectForm />} />
            <Route path="/bids/new" element={<BidForm />} />
            <Route path="/chat/:room" element={<Chat />} />
            <Route path="/payments" element={<PaymentForm />} />
            <Route path="/reviews" element={<ReviewForm />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/contact" element={<Contact />} /> 
            <Route path="/announcements" element={<Announcements />} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
}

export default App;