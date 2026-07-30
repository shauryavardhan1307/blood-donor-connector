import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { 
  auth as firebaseAuthService, 
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from '../config/firebase';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const refreshProfile = async () => {
    if (token) {
      try {
        const res = await api.get('/auth/profile');
        setUser(res.data.data);
        return res.data.data;
      } catch (error) {
        console.error("Error fetching profile", error);
        logout();
      }
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        await refreshProfile();
      }
      setLoading(false);
    };
    fetchUser();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token: newToken, user: newUser } = res.data.data;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(newUser);
      navigate('/dashboard');
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const googleLogin = async (googleData) => {
    try {
      const res = await api.post('/auth/google', googleData);
      const { token: newToken, user: newUser } = res.data.data;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(newUser);
      navigate('/dashboard');
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Google Login failed'
      };
    }
  };

  // Firebase Authentication methods
  const firebaseGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(firebaseAuthService, googleProvider);
      const fbUser = result.user;

      const res = await api.post('/auth/firebase', {
        email: fbUser.email,
        name: fbUser.displayName || fbUser.email.split('@')[0],
        firebaseUid: fbUser.uid,
        photoURL: fbUser.photoURL
      });

      const { token: newToken, user: newUser } = res.data.data;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(newUser);
      navigate('/dashboard');
      return { success: true };
    } catch (error) {
      console.error("Firebase Google Auth error:", error);
      return {
        success: false,
        message: error.message || 'Firebase Google Sign-In failed'
      };
    }
  };

  const register = async (name, email, phone, password, role) => {
    try {
      const res = await api.post('/auth/register', { name, email, phone, password, role });
      const { token: newToken, user: newUser } = res.data.data;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(newUser);
      navigate('/dashboard');
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      loading, 
      login, 
      googleLogin, 
      firebaseGoogleLogin,
      register, 
      logout, 
      refreshProfile 
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
