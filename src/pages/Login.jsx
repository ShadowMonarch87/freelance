/*import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      navigate('/');
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="max-w-md">
        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">Login</button>
        <p className="mt-2">
          <a href="/password-reset" className="text-blue-600 hover:underline">Forgot Password?</a>
        </p>
      </form>
    </div>
  );
}

export default Login;*/
/*
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaUser, FaLock } from 'react-icons/fa'; // Import des icônes

function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Réinitialise l'erreur lors de la saisie
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/login/', {
        username: formData.username,
        password: formData.password,
      });
      localStorage.setItem('token', response.data.key); // Stocke le token
      localStorage.setItem('user_id', response.data.user_id || '1'); // Stocke l'ID (par défaut 1 si absent)
      navigate('/'); // Redirige vers le tableau de bord
    } catch (err) {
      setError('Identifiants invalides. Veuillez réessayer.');
      console.error('Erreur login:', err.response?.data || err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 hover:shadow-3xl">
        <div className="text-center mb-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Connexion</h2>
          <p className="text-gray-600">Connectez-vous pour commencer</p>
        </div>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <FaUser className="w-5 h-5 mr-2 text-gray-500" />
              Nom d'utilisateur
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              placeholder="Entrez votre nom d'utilisateur"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <FaLock className="w-5 h-5 mr-2 text-gray-500" />
              Mot de passe
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              placeholder="Entrez votre mot de passe"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-primary text-white p-3 rounded-lg hover:bg-primary/90 transition-all font-semibold"
          >
            Se connecter
          </button>
        </form>
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Pas de compte ?{' '}
            <a href="/register" className="text-secondary hover:underline font-medium">
              Inscrivez-vous
            </a>
          </p>
          <a href="#" className="text-xs text-gray-500 mt-2 inline-block hover:text-gray-700">
            Mot de passe oublié ?
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;*/

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaEnvelope, FaLock, FaGoogle, FaFacebook, FaTwitter, FaCheckCircle } from 'react-icons/fa'; // Icônes
import loginImage from '../assets/login-image.jpg'; // Ajustez le chemin de votre illustration vectorielle

function Login() {
  const [formData, setFormData] = useState({ username: '', password: '', remember: false });
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState({ username: false, password: false });
  const navigate = useNavigate();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('user_id', '1'); // À adapter selon l'API
      navigate('/');
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    setFormData({ ...formData, [name]: newValue });

    if (name === 'username') {
      setIsValid({ ...isValid, username: value.length > 0 });
    } else if (name === 'password') {
      setIsValid({ ...isValid, password: value.length >= 6 });
    }
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid.username || !isValid.password) {
      setError('Veuillez remplir correctement tous les champs.');
      return;
    }
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/login/', {
        username: formData.username,
        password: formData.password,
      });
      localStorage.setItem('token', response.data.key);
      localStorage.setItem('user_id', response.data.user_id || '1');
      if (formData.remember) {
        localStorage.setItem('remembered_user', formData.username);
      }
      navigate('/');
    } catch (err) {
      setError('Identifiants invalides. Veuillez réessayer.');
      console.error('Erreur login:', err.response?.data || err.message);
    }
  };

  const handleSocialLogin = (provider) => {
    const redirectUrls = {
      google: 'http://127.0.0.1:8000/accounts/google/login/?next=/',
      facebook: 'http://127.0.0.1:8000/accounts/facebook/login/?next=/',
      twitter: 'http://127.0.0.1:8000/accounts/twitter/login/?next=/',
    };
    window.location.href = redirectUrls[provider];
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-5xl flex flex-col md:flex-row rounded-lg overflow-hidden shadow-2xl">
        {/* Section formulaire (blanc avec texte noir) */}
        <div className="w-full md:w-1/2 p-10 bg-white text-black">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2">Bienvenue sur votre plateforme</h1>
            <p className="text-sm">Connectez-vous pour accéder à vos opportunités</p>
          </div>
          {error && <p className="text-red-500 text-center mb-4">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium mb-1 flex items-center">
                <FaEnvelope className="w-5 h-5 mr-2" />
                Email ou nom d'utilisateur
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={`w-full p-3 rounded-lg border ${isValid.username ? 'border-green-500' : 'border-red-500'} focus:outline-none focus:ring-2 focus:ring-primary`}
                placeholder="Entrez votre email ou nom d'utilisateur"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-1 flex items-center">
                <FaLock className="w-5 h-5 mr-2" />
                Mot de passe
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full p-3 rounded-lg border ${isValid.password ? 'border-green-500' : 'border-red-500'} focus:outline-none focus:ring-2 focus:ring-primary`}
                placeholder="Entrez votre mot de passe"
                required
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  className="mr-2"
                />
                Remember me
              </label>
              <a href="/forgot-password" className="text-accent hover:underline font-medium">
                Mot de passe oublié ?
              </a>
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-white p-3 rounded-lg hover:bg-primary/90 transition-all font-semibold"
            >
              Se connecter
            </button>
          </form>
          <div className="mt-6 space-y-3">
            <button
              onClick={() => handleSocialLogin('google')}
              className="w-full bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 flex items-center justify-center border border-red-700"
            >
              <FaGoogle className="w-5 h-5 mr-2" /> Continuer avec Google
            </button>
            <button
              onClick={() => handleSocialLogin('facebook')}
              className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 flex items-center justify-center"
            >
              <FaFacebook className="w-5 h-5 mr-2" /> Continuer avec Facebook
            </button>
            <button
              onClick={() => handleSocialLogin('twitter')}
              className="w-full bg-blue-400 text-white p-2 rounded-lg hover:bg-blue-500 flex items-center justify-center"
            >
              <FaTwitter className="w-5 h-5 mr-2" /> Continuer avec Twitter
            </button>
          </div>
          <div className="text-center mt-6">
            <p className="text-sm">
              Pas de compte ?{' '}
              <a href="/register" className="text-primary hover:underline font-medium">
                Create one now
              </a>
            </p>
          </div>
        </div>

        {/* Section illustrative (bleu foncé) */}
        <div className="w-full md:w-1/2 relative bg-blue-900">
          <img
            src={loginImage}
            alt="Illustration professionnelle"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center p-6 text-white">
            <div className="text-center">
              <p className="text-2xl font-bold mb-4">Rejoignez la révolution freelance</p>
              <p className="text-2xl font-bold mb-5">FReework</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;