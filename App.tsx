
import React, { useState, useEffect } from 'react';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Subscription from './pages/Subscription';
import Dashboard from './pages/Dashboard';
import AppointmentList from './pages/AppointmentList';
import ClientList from './pages/ClientList';
import Navbar from './components/Navbar';
import { View, UserProfile } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);

  // Simple Auth Simulation (Persistence)
  useEffect(() => {
    const savedUser = localStorage.getItem('agendafacil_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      if (parsedUser.isSubscribed) {
        setCurrentView('dashboard');
      } else {
        setCurrentView('subscribe');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('agendafacil_user');
    setUser(null);
    setCurrentView('landing');
  };

  const navigateTo = (view: View) => {
    // Basic Auth & Subscription Guard
    if (['dashboard', 'appointments', 'clients'].includes(view)) {
      if (!user) {
        setCurrentView('login');
        return;
      }
      if (!user.isSubscribed) {
        setCurrentView('subscribe');
        return;
      }
    }
    setCurrentView(view);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'landing': return <Landing onStart={() => navigateTo(user ? 'dashboard' : 'register')} />;
      case 'login': return <Login onLogin={(u) => { setUser(u); navigateTo(u.isSubscribed ? 'dashboard' : 'subscribe'); }} />;
      case 'register': return <Register onRegister={(u) => { setUser(u); navigateTo('subscribe'); }} />;
      case 'subscribe': return <Subscription user={user} onPaymentSuccess={(updatedUser) => { setUser(updatedUser); navigateTo('dashboard'); }} />;
      case 'dashboard': return <Dashboard navigateTo={navigateTo} />;
      case 'appointments': return <AppointmentList />;
      case 'clients': return <ClientList />;
      default: return <Landing onStart={() => navigateTo('register')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {currentView !== 'landing' && <Navbar currentView={currentView} onNavigate={navigateTo} onLogout={handleLogout} user={user} />}
      <main className="flex-grow">
        {renderContent()}
      </main>
      <footer className="bg-white border-t py-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} AgendaFácil Pro. Todos los derechos reservados.
      </footer>
    </div>
  );
};

export default App;
