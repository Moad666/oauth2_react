import React, { useEffect } from 'react';

const GoogleLogin = ({ onSuccess, onError }) => {
  useEffect(() => {
    // Initialize Google Sign-In
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: '327353475364-0n11kbfg66k48ress1n64p6kt6p2enn8.apps.googleusercontent.com',
        callback: handleCredentialResponse,
      });

      window.google.accounts.id.renderButton(
        document.getElementById('googleSignInButton'),
        { 
          theme: 'outline', 
          size: 'large',
          width: 250
        }
      );
    }
  }, []);

const handleCredentialResponse = async (response) => {
    try {
      console.log('Google response:', response);
      console.log('Token received:', response.credential);
      
      const token = response.credential;
      
      // Send token to Django backend
      const backendResponse = await fetch('http://localhost:8000/auth/google/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ token }),
      });
  
      console.log('Backend response status:', backendResponse.status);
      
      const data = await backendResponse.json();
      console.log('Backend response data:', data);
      
      if (data.success) {
        onSuccess(data);
      } else {
        console.error('Backend error:', data.error);
        onError(data.error);
      }
    } catch (error) {
      console.error('Network error:', error);
      onError('Network error: ' + error.message);
    }
  };

  return (
    <div>
      <div id="googleSignInButton"></div>
    </div>
  );
};

export default GoogleLogin;