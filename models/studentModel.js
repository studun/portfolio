// models/studentModel.js
const pool = require('../db');

async function createStudent({ name, email, phone, image }) {
  const [result] = await pool.query(
    'INSERT INTO students (name, email, phone, image) VALUES (?, ?, ?, ?)',
    [name, email, phone, image]
  );
  return result.insertId;
}

async function getAllStudents() {
  const [rows] = await pool.query('SELECT * FROM students ORDER BY created_at DESC');
  return rows;
}

async function getStudentById(id) {
  const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [id]);
  return rows[0];
}

async function updateStudent(id, { name, email, phone, image }) {
  const [result] = await pool.query(
    'UPDATE students SET name = ?, email = ?, phone = ?, image = ? WHERE id = ?',
    [name, email, phone, image, id]
  );
  return result.affectedRows;
}

async function deleteStudent(id) {
  const [result] = await pool.query('DELETE FROM students WHERE id = ?', [id]);
  return result.affectedRows;
}

module.exports = { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent };