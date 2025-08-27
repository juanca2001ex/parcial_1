import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // {name, email}
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem('user');
      if (raw) setUser(JSON.parse(raw));
      setLoading(false);
    })();
  }, []);

  const register = async ({ name, email, password }) => {
    // Guardamos "usuarios" de demo
    const raw = await AsyncStorage.getItem('users');
    const users = raw ? JSON.parse(raw) : [];
    if (users.find(u => u.email === email)) {
      throw new Error('Ya existe una cuenta con este correo.');
    }
    users.push({ name, email, password });
    await AsyncStorage.setItem('users', JSON.stringify(users));
    return true;
  };

  const login = async ({ email, password }) => {
    const raw = await AsyncStorage.getItem('users');
    const users = raw ? JSON.parse(raw) : [];
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Credenciales incorrectas.');
    setUser({ name: found.name, email: found.email });
    await AsyncStorage.setItem('user', JSON.stringify({ name: found.name, email: found.email }));
    return true;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
