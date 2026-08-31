import React, { useState, useContext } from 'react';
import { ChildContext } from '../context/ChildContext';
import api from '../services/api';
import { FaUserPlus, FaTrash, FaChild } from 'react-icons/fa';

const ManageChildrenPage = () => {
  const { childrenList, createChild, fetchChildren } = useContext(ChildContext);
  const [name, setName] = useState('');
  const [age, setAge] = useState(4);
  const [preferredLanguage, setPreferredLanguage] = useState('en');
  const [learningLevel, setLearningLevel] = useState('beginner');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleAddChild = async (e) => {
    e.preventDefault();
    if (!name) return;
    setLoading(true);
    try {
      await createChild({
        name,
        age: parseInt(age, 10),
        preferred_language: preferredLanguage,
        learning_level: learningLevel,
      });
      setMessage('Child profile created successfully! 🎉');
      setName('');
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleDeleteChild = async (id) => {
    if (window.confirm('Are you sure you want to delete this child profile?')) {
      try {
        await api.delete(`/children/${id}`);
        await fetchChildren();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="glass-card p-4 mb-4 glow-purple">
        <h2 className="text-white fw-bold mb-1" style={{ fontFamily: 'Fredoka' }}>
          Manage Child Profiles 👧👦
        </h2>
        <p className="text-muted mb-0">Create and manage profiles for your children</p>
      </div>

      <div className="row g-4">
        {/* Add Child Form */}
        <div className="col-12 col-md-5">
          <div className="glass-card p-4">
            <h4 className="text-white fw-bold mb-3" style={{ fontFamily: 'Fredoka' }}>
              Add New Child
            </h4>
            {message && <div className="alert alert-success py-2 small">{message}</div>}
            <form onSubmit={handleAddChild}>
              <div className="mb-3">
                <label className="form-label text-light small fw-bold">Child Name</label>
                <input
                  type="text"
                  className="form-control bg-dark border-secondary text-white"
                  placeholder="e.g. Leo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-light small fw-bold">Age (Years)</label>
                <input
                  type="number"
                  min="2"
                  max="8"
                  className="form-control bg-dark border-secondary text-white"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-light small fw-bold">Preferred Language</label>
                <select
                  className="form-select bg-dark border-secondary text-white"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="ta">Tamil</option>
                  <option value="bilingual">Bilingual / Tanglish</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="form-label text-light small fw-bold">Learning Level</label>
                <select
                  className="form-select bg-dark border-secondary text-white"
                  value={learningLevel}
                  onChange={(e) => setLearningLevel(e.target.value)}
                >
                  <option value="beginner">Beginner (Ages 3-4)</option>
                  <option value="intermediate">Intermediate (Ages 4-5)</option>
                  <option value="advanced">Advanced (Ages 5-6)</option>
                </select>
              </div>
              <button type="submit" className="btn btn-purple w-100" disabled={loading}>
                <FaUserPlus /> Add Child Profile
              </button>
            </form>
          </div>
        </div>

        {/* Children List */}
        <div className="col-12 col-md-7">
          <div className="glass-card p-4">
            <h4 className="text-white fw-bold mb-3" style={{ fontFamily: 'Fredoka' }}>
              Child Profiles List ({childrenList.length})
            </h4>
            <div className="row g-3">
              {childrenList.map((c) => (
                <div key={c.id} className="col-12">
                  <div className="p-3 border border-secondary rounded-3 d-flex justify-content-between align-items-center bg-dark">
                    <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle p-3 bg-purple text-white fs-4">
                        <FaChild />
                      </div>
                      <div>
                        <h5 className="text-white fw-bold mb-0">{c.name}</h5>
                        <div className="text-muted small">
                          Age: {c.age} yrs | Language: {c.preferred_language?.toUpperCase()} | Level: {c.learning_level}
                        </div>
                      </div>
                    </div>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDeleteChild(c.id)}
                      title="Delete profile"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageChildrenPage;
