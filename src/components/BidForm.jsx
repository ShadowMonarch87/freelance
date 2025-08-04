import { useState } from 'react';
import axios from 'axios';

function BidForm({ projectId }) {
  const [formData, setFormData] = useState({ amount: '', proposal: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8000/api/projects/bids/', {
        project: projectId,
        ...formData
      }, {
        headers: { Authorization: `Token ${localStorage.getItem('token')}` }
      });
      alert('Bid submitted!');
      setFormData({ amount: '', proposal: '' });
    } catch (error) {
      console.error('Error submitting bid:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mt-4">
      <div className="mb-4">
        <label className="block text-gray-700">Bid Amount</label>
        <input
          type="number"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Proposal</label>
        <textarea
          value={formData.proposal}
          onChange={(e) => setFormData({ ...formData, proposal: e.target.value })}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-600 text-white p-2 rounded">Submit Bid</button>
    </form>
  );
}

export default BidForm;