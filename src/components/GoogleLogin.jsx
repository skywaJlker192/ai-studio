import { GoogleOAuthProvider, GoogleLogin as GoogleButton } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { useState } from 'react';
import './GoogleLogin.css';

const GoogleLogin = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const handleSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log('User info:', decoded);
      setUser(decoded);
      setError(null);
      
      // Здесь можно сохранить токен в localStorage или отправить на сервер
      localStorage.setItem('google_token', credentialResponse.credential);
      localStorage.setItem('user_info', JSON.stringify(decoded));
      
      // Перенаправление после успешного входа (опционально)
      // window.location.href = '/dashboard';
    } catch (err) {
      console.error('Error decoding token:', err);
      setError('Ошибка при обработке данных пользователя');
    }
  };

  const handleError = () => {
    console.error('Login Failed');
    setError('Не удалось войти через Google. Попробуйте снова.');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('google_token');
    localStorage.removeItem('user_info');
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <div className="google-login-container">
        {!user ? (
          <>
            <h2>Войти через Google</h2>
            {error && <div className="error-message">{error}</div>}
            <GoogleButton
              onSuccess={handleSuccess}
              onError={handleError}
              useOneTap
              theme="outline"
              size="large"
              text="signin_with"
              shape="rectangular"
            />
          </>
        ) : (
          <div className="user-profile">
            <h2>Добро пожаловать!</h2>
            <img src={user.picture} alt="Profile" className="profile-picture" />
            <p><strong>Имя:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <button onClick={handleLogout} className="logout-button">
              Выйти
            </button>
          </div>
        )}
      </div>
    </GoogleOAuthProvider>
  );
};

export default GoogleLogin;