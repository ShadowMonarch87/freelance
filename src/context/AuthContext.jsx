/*import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.get('http://localhost:8000/api/users/profile/', {
        headers: { Authorization: `Token ${token}` }
      }).then(res => {
        setUser(res.data);
        localStorage.setItem('user_id', res.data.id);
      }).catch(() => {
        localStorage.removeItem('token');
      }).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const res = await axios.post('http://localhost:8000/api/users/auth/login/', { email, password });
    localStorage.setItem('token', res.data.key);
    const profile = await axios.get('http://localhost:8000/api/users/profile/', {
      headers: { Authorization: `Token ${res.data.key}` }
    });
    setUser(profile.data);
    localStorage.setItem('user_id', profile.data.id);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_id');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};*/

import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios
        .get('http://localhost:8000/api/users/profile/', {
          headers: { Authorization: `Token ${token}` },
        })
        .then((res) => {
          setUser(res.data);
          localStorage.setItem('user_id', res.data.id);
        })
        .catch(() => {
          localStorage.removeItem('token');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const res = await axios.post('http://localhost:8000/api/users/auth/login/', { email, password });
    localStorage.setItem('token', res.data.key);
    const profile = await axios.get('http://localhost:8000/api/users/profile/', {
      headers: { Authorization: `Token ${res.data.key}` },
    });
    setUser(profile.data);
    localStorage.setItem('user_id', profile.data.id);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_id');
    setUser(null);
  };

  const value = { user, login, logout, loading, isAuthenticated: !!user }; // Ajout de isAuthenticated

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}