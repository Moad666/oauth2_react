// src/App.js
import React, { useState, useEffect } from 'react';
import GoogleLogin from './components/GoogleLogin';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await fetch('http://localhost:8000/auth/profile/', {
        credentials: 'include',
      });
      
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = (data) => {
    setUser(data.user);
    if (data.created) {
      alert('Welcome! Your account has been created successfully.');
    } else {
      alert('Welcome back!');
    }
  };

  const handleLoginError = (error) => {
    console.error('Login error:', error);
    alert('Login failed: ' + error);
  };

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:8000/auth/logout/', {
        method: 'POST',
        credentials: 'include',
      });
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return <div className="App">Loading...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        {user ? (
          <div>
            <h2>Welcome, {user.first_name || user.email}!</h2>
            {user.profile_picture && (
              <img 
                src={user.profile_picture} 
                alt="Profile" 
                style={{ width: '100px', height: '100px', borderRadius: '50%' }}
              />
            )}
            <p>Email: {user.email}</p>
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div>
            <h2>Please Login</h2>
            <GoogleLogin 
              onSuccess={handleLoginSuccess}
              onError={handleLoginError}
            />
          </div>
        )}
      </header>
    </div>
  );
}

export default App;