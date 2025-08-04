import { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    Promise.all([
      axios.get('http://localhost:8000/api/admin/stats/', {
        headers: { Authorization: `Token ${localStorage.getItem('token')}` }
      }),
      axios.get('http://localhost:8000/api/admin/reports/', {
        headers: { Authorization: `Token ${localStorage.getItem('token')}` }
      })
    ]).then(([statsRes, reportsRes]) => {
      setStats(statsRes.data);
      setReports(reportsRes.data);
    });
  }, []);

  if (!stats) return <div className="container mx-auto p-4">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Total Users</h3>
          <p className="text-2xl">{stats.total_users}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Total Projects</h3>
          <p className="text-2xl">{stats.total_projects}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Total Payments</h3>
          <p className="text-2xl">{stats.total_payments}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Total Revenue</h3>
          <p className="text-2xl">${stats.total_revenue}</p>
        </div>
      </div>
      <h3 className="text-xl font-bold mb-2">Reports</h3>
      <div className="bg-white p-4 rounded shadow">
        {reports.map(report => (
          <div key={report.id} className="border-b py-2">
            <p><strong>User:</strong> {report.reported_user.username}</p>
            <p><strong>Reason:</strong> {report.reason}</p>
            <p><strong>Date:</strong> {new Date(report.created_at).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;