import React, { useState } from 'react';
import AppLayout from './components/Layout/AppLayout';
import AuthModal from './components/Auth/AuthModal';
import AmbientBackground from './components/Layout/AmbientBackground';
import ChatInterface from './components/Chat/ChatInterface';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  if (!user) {
    return (
      <>
        <AmbientBackground />
        <AuthModal onLogin={handleLogin} />
      </>
    );
  }

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <AppLayout user={user} onLogout={handleLogout}>
      <ChatInterface currentUser={user} />
    </AppLayout>
  )
}

export default App;
