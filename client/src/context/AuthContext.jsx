import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';
import socket from '../services/socket';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [chats, setChats] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const loadUser = async () => {
      const storedUser = localStorage.getItem('user');
      
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        
        try {
          // Verify token is still valid
          const res = await api.get('/auth/me');
          if (res.data) {
             socket.connect();
          }
        } catch (err) {
          console.error('Invalid token', err);
          logout();
        }
      }
      setLoading(false);
    };

    loadUser();

    // Cleanup socket on unmount
    return () => {
      socket.disconnect();
    };
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      setUser(res.data);
      socket.connect();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (username, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/auth/register', { username, email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      setUser(res.data);
      socket.connect();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    socket.disconnect();
  };

  // Merge updated profile fields into user state + localStorage
  const updateUser = (newData) => {
    setUser((prev) => {
      const merged = { ...prev, ...newData };
      localStorage.setItem('user', JSON.stringify(merged));
      return merged;
    });
  };

  return (
    <AuthContext.Provider value={{
      user, loading, error, login, register, logout, updateUser, setError,
      selectedChat, setSelectedChat, chats, setChats,
      notifications, setNotifications
    }}>
      {children}
    </AuthContext.Provider>
  );
};
