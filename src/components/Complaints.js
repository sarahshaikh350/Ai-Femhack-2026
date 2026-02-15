import React, { useState } from 'react';

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({ name: '', department: '', text: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setComplaints([...complaints, { ...form, id: Date.now() }]);
    setForm({ name: '', department: '', text: '' });
  };

  return (
    <div className="complaints">
      <h2>Complaints</h2>
      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label>Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Department</label>
          <select name="department" value={form.department} onChange={handleChange} required>
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="Facilities">Facilities</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <div className="form-group">
          <label>Complaint Text</label>
          <textarea name="text" value={form.text} onChange={handleChange} required></textarea>
        </div>
        <button type="submit" className="btn">Submit</button>
      </form>
      <div>
        {complaints.map((complaint) => (
          <div key={complaint.id} className="card">
            <h3>{complaint.name} - {complaint.department}</h3>
            <p>{complaint.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Complaints;