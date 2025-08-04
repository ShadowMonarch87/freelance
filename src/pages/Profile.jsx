/*import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

function Profile() {
  const { user, loading } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    bio: '',
    skills: [],
    portfolio: null
  });

  useEffect(() => {
    if (user) {
      setFormData({
        bio: user.bio || '',
        skills: user.skills || [],
        portfolio: null
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('bio', formData.bio);
    data.append('skills', JSON.stringify(formData.skills.split(',').map(s => s.trim())));
    if (formData.portfolio) data.append('portfolio', formData.portfolio);

    try {
      await axios.put('http://localhost:8000/api/users/profile/', data, {
        headers: {
          Authorization: `Token ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      alert('Profile updated!');
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) return <div className="container mx-auto p-4">Loading...</div>;
  if (!user) return <div className="container mx-auto p-4">Please login</div>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <div className="bg-white p-4 rounded shadow mb-4">
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Type:</strong> {user.user_type}</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-md">
        <div className="mb-4">
          <label className="block text-gray-700">Bio</label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Skills (comma-separated)</label>
          <input
            type="text"
            value={formData.skills.join(',')}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Portfolio</label>
          <input
            type="file"
            onChange={(e) => setFormData({ ...formData, portfolio: e.target.files[0] })}
            className="w-full p-2 border rounded"
            accept=".pdf,.jpg,.png"
          />
        </div>
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">Update</button>
      </form>
    </div>
  );
}

export default Profile;*/



import { useEffect, useState } from 'react';
import axios from 'axios';

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/users/profile/', {
      headers: { Authorization: `Token ${localStorage.getItem('token')}` }
    })
      .then(res => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur chargement profil:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Mon Profil</h2>
      {loading ? (
        <p className="text-gray-500">Chargement...</p>
      ) : user ? (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-medium text-gray-800 mb-4">{user.username}</h3>
          <p className="text-gray-600 mb-2"><strong>Email:</strong> {user.email}</p>
          <p className="text-gray-600 mb-4"><strong>Skills:</strong> {user.skills || 'Non spécifié'}</p>
          <button className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors">
            Modifier profil
          </button>
        </div>
      ) : (
        <p className="text-red-500">Erreur de chargement du profil.</p>
      )}
    </div>
  );
}

export default Profile;