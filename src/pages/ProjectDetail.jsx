import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import BidForm from '../../../frontend-new/src/components/BidForm';

function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/projects/${id}/`, {
      headers: { Authorization: `Token ${localStorage.getItem('token')}` }
    }).then(res => setProject(res.data));
  }, [id]);

  if (!project) return <div className="container mx-auto p-4">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{project.title}</h2>
      <div className="bg-white p-4 rounded shadow mb-4">
        <p className="text-gray-600">{project.description}</p>
        <p className="text-sm">Budget: ${project.budget}</p>
        <p className="text-sm">Deadline: {project.deadline}</p>
        <p className="text-sm">Skills: {project.skills_required.join(', ')}</p>
        <p className="text-sm">Status: {project.status}</p>
        <p className="text-sm">Client: {project.client.username}</p>
      </div>
      <BidForm projectId={id} />
    </div>
  );
}

export default ProjectDetail;