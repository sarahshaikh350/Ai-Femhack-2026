import React, { useState } from 'react';

function LostFound() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', location: '', date: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setItems([...items, { ...form, id: Date.now() }]);
    setForm({ name: '', description: '', location: '', date: '' });
  };

  return (
    <div className="lost-found">
      <h2>Lost & Found</h2>
      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label>Item Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} required></textarea>
        </div>
        <div className="form-group">
          <label>Location</label>
          <input type="text" name="location" value={form.location} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn">Submit</button>
      </form>
      <div className="grid">
        {items.map((item) => (
          <div key={item.id} className="card">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p><strong>Location:</strong> {item.location}</p>
            <p><strong>Date:</strong> {item.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LostFound;