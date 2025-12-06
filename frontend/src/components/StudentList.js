import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllStudents, deleteStudent } from '../services/api';
import './StudentList.css';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      setStudents(students.filter(student => student._id !== id));
      setDeleteConfirm(null);
    } catch (err) {
      setError(err.message);
      setDeleteConfirm(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="card">
        <div className="loading-state">Loading students...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2>📋 Student Records</h2>
        <Link to="/add" className="btn btn-primary">
          ➕ Add New Student
        </Link>
      </div>

      {error && <div className="error-alert">{error}</div>}

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3>No students found</h3>
          <p>Get started by adding your first student record.</p>
          <Link to="/add" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Add Student
          </Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Grade</th>
                <th>Subject</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>{student.studentName}</td>
                  <td>{student.grade}</td>
                  <td>{student.subject}</td>
                  <td>{formatDate(student.createdAt)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => navigate(`/edit/${student._id}`)}
                        className="btn btn-warning"
                      >
                        ✏️ Edit
                      </button>
                      {deleteConfirm === student._id ? (
                        <div className="delete-confirm">
                          <button
                            onClick={() => handleDelete(student._id)}
                            className="btn btn-danger"
                            style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                          >
                            ✓ Confirm
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(null)}
                            className="btn btn-secondary"
                            style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                          >
                            ✕ Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirm(student._id)}
                          className="btn btn-danger"
                        >
                          🗑️ Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;

