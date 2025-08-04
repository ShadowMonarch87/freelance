/*import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

function Dashboard() {
  const { user, loading } = useContext(AuthContext);
  const [stats, setStats] = useState({ projects: 0, earnings: 0, payments: 0 });

  useEffect(() => {
    if (user) {
      Promise.all([
        axios.get('http://localhost:8000/api/projects/', {
          headers: { Authorization: `Token ${localStorage.getItem('token')}` }
        }),
        axios.get('http://localhost:8000/api/payments/', {
          headers: { Authorization: `Token ${localStorage.getItem('token')}` }
        })
      ]).then(([projectsRes, paymentsRes]) => {
        const projects = projectsRes.data.filter(p => p.client.id === user.id);
        const earnings = paymentsRes.data
          .filter(p => p.status === 'completed' && p.freelancer?.id === user.id)
          .reduce((sum, p) => sum + parseFloat(p.amount), 0);
        setStats({
          projects: projects.length,
          earnings,
          payments: paymentsRes.data.length
        });
      });
    }
  }, [user]);

  if (loading) return <div className="container mx-auto p-4">Loading...</div>;
  if (!user) return <div className="container mx-auto p-4">Please login</div>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Projects</h3>
          <p className="text-2xl">{stats.projects}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Earnings</h3>
          <p className="text-2xl">${stats.earnings.toFixed(2)}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Payments</h3>
          <p className="text-2xl">{stats.payments}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;*/

import { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/projects/', {
      headers: { Authorization: `Token ${localStorage.getItem('token')}` }
    })
      .then(res => {
        setProjects(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur chargement projets:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Tableau de bord</h2>
      {loading ? (
        <p className="text-gray-500">Chargement...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200">
              <h3 className="text-xl font-medium text-primary mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-3">{project.description.substring(0, 100)}...</p>
              <p className="text-sm text-gray-500">Budget: ${project.budget}</p>
              <button className="mt-4 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                Voir détails
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;