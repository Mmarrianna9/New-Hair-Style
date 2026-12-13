import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import api from './api';

// Componenti
import Navbar from './components/Navbar'; 
import Footer from './components/Footer';
import BookingForm from './components/BookingForm';
import AdminDashboard from './components/AdminDashboard';
import ServiceList from './components/ServiceList';
import Recensioni from './components/Recensioni';
import Login from './components/Login';
import Register from './components/Register';
import BookingSidebar from './components/BookingSidebar';

// Asset 
import sfondo from './assets/images/sfondo.jpg';
import sfondo2 from './assets/images/sfondo2.jpg';

// Componente Sfondo Globale
const GlobalBackground = () => {
  const images = [sfondo, sfondo2];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(intervalId);
  }, [images.length]);

  return (
    <div className="fixed inset-0 z-0 w-full h-[60vh]"> 
      {images.map((img, i) => (
        <img 
          key={i} 
          src={img} 
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === currentImageIndex ? 'opacity-100' : 'opacity-0'}`} 
          alt={`background-${i}`} 
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
    </div>
  );
};


import Hero from './components/Hero';
import Team from './components/Team';
import catalog from './catalog.json';
import { useLocation } from 'react-router-dom';
import './Salone.css';

function PageStart() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function HomeView({onOpenSidebar}) {
  const [masters, setMasters] = useState(catalog.masters);
  useEffect(() => {
    const controller = new AbortController();
    api.get('/admin/barbers', {signal: controller.signal})
      .then(({data}) => { if (Array.isArray(data) && data.length) setMasters(data); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return <>
    <Hero onOpenSidebar={onOpenSidebar}/>
    <Team masters={masters} onOpenSidebar={onOpenSidebar}/>
    
  </>;
}

// Componente Login Admin
const AdminLogin = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      onLoginSuccess(true);
      navigate('/admin/dashboard');
    } else {
      setError('Credenziali non valide.');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-black/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl text-black z-10 my-32">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-black uppercase text-accent-gold">Area Admin</h2>
        <p className="text-zinc-400 text-[10px] uppercase tracking-widest mt-1">Accesso riservato</p>
      </div>
      {error && <div className="bg-rose-500/20 border border-rose-500 text-rose-300 p-3 rounded-xl text-xs font-bold mb-4 text-center">{error}</div>}
      <form onSubmit={handleLogin} className="flex flex-col gap-4 text-white">
        <div>
          <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1">Username</label>
          <input type="text" required value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400"/>
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1">Password</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400"/>
        </div>
        <button type="submit" className="mt-2 w-full bg-accent-gold text-black font-black uppercase tracking-widest text-xs py-3 rounded-xl shadow-lg hover:scale-105 transition-transform">
          Accedi
        </button>
      </form>
    </div>
  );
};

// Componente App Principale
export default function App() {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="relative min-h-screen flex flex-col font-sans text-white overflow-x-hidden bg-black">
        <PageStart /><GlobalBackground />
        
        <Navbar onOpenSidebar={() => setIsSidebarOpen(true)} />

        <main className="relative z-10 flex-grow flex flex-col items-center justify-center">
          <Routes>
            <Route path="/" element={<HomeView onOpenSidebar={() => setIsSidebarOpen(true)} />} />
            <Route path="/services" element={<ServiceList />} />
            <Route path="/booking" element={<BookingForm />} />
            <Route path="/reviews" element={<Recensioni />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<AdminLogin onLoginSuccess={setIsAdminAuthenticated} />} />
            <Route path="/admin/dashboard" element={isAdminAuthenticated ? <AdminDashboard /> : <AdminLogin onLoginSuccess={setIsAdminAuthenticated} />} />
          </Routes>
        </main>

        <BookingSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <Footer onOpenSidebar={() => setIsSidebarOpen(true)} />
      </div>
    </Router>
  );
}