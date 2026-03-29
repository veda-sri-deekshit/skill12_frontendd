import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:8080/students';

function StudentApp() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', course: '' });
  const [editId, setEditId] = useState(null);

  const fetchStudents = () => {
    axios.get(API).then(res => setStudents(res.data));
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.course) {
      alert('Please fill all fields!');
      return;
    }
    if (editId) {
      axios.put(`${API}/${editId}`, form).then(() => {
        fetchStudents();
        setForm({ name: '', email: '', course: '' });
        setEditId(null);
      });
    } else {
      axios.post(API, form).then(() => {
        fetchStudents();
        setForm({ name: '', email: '', course: '' });
      });
    }
  };

  const handleEdit = (s) => {
    setForm({ name: s.name, email: s.email, course: s.course });
    setEditId(s.id);
  };

  const handleDelete = (id) => {
    axios.delete(`${API}/${id}`).then(() => fetchStudents());
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Student Management System</h1>

      {/* Form */}
      <div style={styles.form}>
        <input style={styles.input} name="name" placeholder="Name"
          value={form.name} onChange={handleChange} />
        <input style={styles.input} name="email" placeholder="Email"
          value={form.email} onChange={handleChange} />
        <input style={styles.input} name="course" placeholder="Course"
          value={form.course} onChange={handleChange} />
        <button style={styles.addBtn} onClick={handleSubmit}>
          {editId ? 'Update Student' : 'Add Student'}
        </button>
        {editId && (
          <button style={styles.cancelBtn} onClick={() => {
            setEditId(null);
            setForm({ name: '', email: '', course: '' });
          }}>Cancel</button>
        )}
      </div>

      {/* Table */}
      {students.length === 0 ? (
        <p style={styles.empty}>No students found</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Course</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} style={styles.tr}>
                <td style={styles.td}>{s.id}</td>
                <td style={styles.td}>{s.name}</td>
                <td style={styles.td}>{s.email}</td>
                <td style={styles.td}>{s.course}</td>
                <td style={styles.td}>
                  <button style={styles.editBtn} onClick={() => handleEdit(s)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '900px', margin: '30px auto', fontFamily: 'Arial', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  title: { textAlign: 'center', color: '#003087' },
  form: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
  input: { padding: '8px 12px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px', flex: 1 },
  addBtn: { padding: '8px 20px', backgroundColor: '#003087', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  cancelBtn: { padding: '8px 20px', backgroundColor: '#888', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { backgroundColor: '#003087' },
  th: { padding: '10px', color: 'white', textAlign: 'left' },
  tr: { borderBottom: '1px solid #ddd', backgroundColor: 'white' },
  td: { padding: '10px' },
  editBtn: { padding: '5px 12px', backgroundColor: '#f0a500', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '6px' },
  deleteBtn: { padding: '5px 12px', backgroundColor: '#C0001A', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  empty: { textAlign: 'center', color: '#888' },
};

export default StudentApp;