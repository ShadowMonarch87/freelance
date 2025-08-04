/*import { useEffect, useState } from 'react';
import axios from 'axios';

function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/projects/?category=${category}`, {
      headers: { Authorization: `Token ${localStorage.getItem('token')}` }
    })
      .then(res => {
        setAnnouncements(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur chargement annonces:', err);
        setLoading(false);
      });
  }, [category]);

  return (
    <div>
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Annonces</h2>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="mb-4 p-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <option value="">Toutes les catégories</option>
        <option value="design">Design</option>
        <option value="development">Développement</option>
        <option value="writing">Rédaction</option>
      </select>
      {loading ? (
        <p className="text-gray-500">Chargement...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {announcements.map((ann) => (
            <div key={ann.id} className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200">
              <h3 className="text-xl font-medium text-secondary mb-2">{ann.title}</h3>
              <p className="text-gray-600 mb-3">{ann.description.substring(0, 100)}...</p>
              <p className="text-sm text-gray-500 mb-3">Budget: ${ann.budget}</p>
              <button className="mt-4 bg-secondary text-white px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors">
                Postuler
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Announcements;*/
/*

import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Announcements() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handlePostAnnouncement = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      // Logique pour poster une annonce
      console.log('Poster une annonce...');
    }
  };

  const handleApplyJob = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      // Logique pour postuler
      console.log('Postuler à un travail...');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Annonces</h2>
      <button
        onClick={handlePostAnnouncement}
        className="bg-primary text-white p-2 rounded-lg hover:bg-primary/90"
      >
        Poster une annonce
      </button>
      <button
        onClick={handleApplyJob}
        className="ml-4 bg-secondary text-white p-2 rounded-lg hover:bg-secondary/90"
      >
        Postuler à un travail
      </button>
    </div>
  );
}

export default Announcements;*/

import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Announcements() {
  const { user, loading } = useAuth(); // Utilise user au lieu de isAuthenticated
  const navigate = useNavigate();

  const handlePostAnnouncement = () => {
    if (loading || !user) {
      navigate('/login');
    } else {
      // Logique pour poster une annonce
      console.log('Poster une annonce...');
    }
  };

  const handleApplyJob = () => {
    if (loading || !user) {
      navigate('/login');
    } else {
      // Logique pour postuler
      console.log('Postuler à un travail...');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Annonces</h2>
      <button
        onClick={handlePostAnnouncement}
        className="bg-primary text-white p-2 rounded-lg hover:bg-primary/90"
      >
        Poster une annonce
      </button>
      <button
        onClick={handleApplyJob}
        className="ml-4 bg-secondary text-white p-2 rounded-lg hover:bg-secondary/90"
      >
        Postuler à un travail
      </button>
    </div>
  );
}

export default Announcements;