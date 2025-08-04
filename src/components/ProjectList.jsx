import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [filters, setFilters] = useState({ search: '', skills: '' });

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.skills) params.append('skills_required', filters.skills);
    axios.get(`http://localhost:8000/api/projects/?${params.toString()}`, {
      headers: { Authorization: `Token ${localStorage.getItem('token')}` }
    }).then(res => setProjects(res.data));
  }, [filters]);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Projects</h2>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search projects..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="p-2 border rounded mr-2"
        />
        <input
          type="text"
          placeholder="Filter by skills (comma-separated)"
          value={filters.skills}
          onChange={(e) => setFilters({ ...filters, skills: e.target.value })}
          className="p-2 border rounded"
        />
      </div>
      <Link to="/projects/new" className="bg-blue-600 text-white p-2 rounded mb-4 inline-block">Create Project</Link>
      <div className="grid grid-cols-1 gap-4">
        {projects.map(project => (
          <div key={project.id} className="bg-white p-4 rounded shadow">
            <Link to={`/projects/${project.id}`} className="text-lg font-semibold hover:underline">{project.title}</Link>
            <p className="text-gray-600">{project.description}</p>
            <p className="text-sm">Budget: ${project.budget}</p>
            <p className="text-sm">Skills: {project.skills_required.join(', ')}</p>
            <p className="text-sm">Status: {project.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectList;