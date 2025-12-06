import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getAllStudents, updateStudent } from '../services/api';

const EditStudent = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    studentName: '',
    grade: '',
    subject: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchStudentData();
  }, [id]);

  const fetchStudentData = async () => {
    try {
      setFetching(true);
      const students = await getAllStudents();
      const student = students.find(s => s._id === id);
      
      if (student) {
        setFormData({
          studentName: student.studentName,
          grade: student.grade,
          subject: student.subject
        });
      } else {
        setErrors({ submit: 'Student not found' });
      }
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setFetching(false);
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    } else if (formData.studentName.trim().length < 2) {
      newErrors.studentName = 'Student name must be at least 2 characters';
    }

    if (!formData.grade.trim()) {
      newErrors.grade = 'Grade is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (formData.subject.trim().length < 2) {
      newErrors.subject = 'Subject must be at least 2 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await updateStudent(id, formData);
      setSuccess('Student updated successfully!');
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="card">
        <div className="loading-state">Loading student data...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>✏️ Edit Student</h2>

      {success && <div className="success-message">{success}</div>}
      {errors.submit && <div className="error-alert">{errors.submit}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name *</label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Enter student name"
            className={errors.studentName ? 'error' : ''}
          />
          {errors.studentName && (
            <div className="error-message">{errors.studentName}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="grade">Grade *</label>
          <input
            type="text"
            id="grade"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            placeholder="Enter grade (e.g., A, B, 10th, 12th)"
            className={errors.grade ? 'error' : ''}
          />
          {errors.grade && (
            <div className="error-message">{errors.grade}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject *</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Enter subject name"
            className={errors.subject ? 'error' : ''}
          />
          {errors.subject && (
            <div className="error-message">{errors.subject}</div>
          )}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-success"
            disabled={loading}
          >
            {loading ? 'Updating...' : '💾 Update Student'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditStudent;

