import React, { useState } from 'react';

function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', role: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setVolunteers([...volunteers, { ...form, id: Date.now() }]);
    setForm({ name: '', email: '', role: '' });
  };

  return (
    <div className="volunteers">
      <h2>Volunteers</h2>
      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Role / Interest</label>
          <input type="text" name="role" value={form.role} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn">Register</button>
      </form>
      <div className="grid">
        {volunteers.map((volunteer) => (
          <div key={volunteer.id} className="card">
            <h3>{volunteer.name}</h3>
            <p>{volunteer.email}</p>
            <p><strong>Role:</strong> {volunteer.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Volunteers;