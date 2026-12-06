// For local development use http://localhost:5000.
// After deploying, replace this with your API URL.
const API_BASE_URL = 'http://localhost:5000';
const API_URL = "/api/students";

const form = document.getElementById('student-form');
const list = document.getElementById('student-list');
const message = document.getElementById('message');

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? '#b42318' : '#167647';
}

async function loadStudents() {
  list.innerHTML = '<tr><td colspan="4">Loading students...</td></tr>';
  try {
    const response = await fetch(`${API_BASE_URL}/api/students`);
    if (!response.ok) throw new Error('Could not connect to the API.');
    const students = await response.json();
    list.innerHTML = '';
    if (students.length === 0) {
      list.innerHTML = '<tr><td colspan="4">No students yet. Add the first student above.</td></tr>';
      return;
    }
    students.forEach(student => {
      const row = document.createElement('tr');
      [student.name, student.email, student.course].forEach(value => {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.appendChild(cell);
      });
      const actionCell = document.createElement('td');
      const deleteButton = document.createElement('button');
      deleteButton.className = 'delete';
      deleteButton.textContent = 'Delete';
      deleteButton.type = 'button';
      deleteButton.addEventListener('click', () => deleteStudent(student._id));
      actionCell.appendChild(deleteButton);
      row.appendChild(actionCell);
      list.appendChild(row);
    });
  } catch (error) {
    list.innerHTML = '<tr><td colspan="4">Unable to load students. Check the API URL and server.</td></tr>';
    showMessage(error.message, true);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const student = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    course: document.getElementById('course').value.trim()
  };
  try {
    const response = await fetch(`${API_BASE_URL}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Could not add student.');
    form.reset();
    showMessage('Student added successfully.');
    await loadStudents();
  } catch (error) {
    showMessage(error.message, true);
  }
});

async function deleteStudent(id) {
  if (!confirm('Delete this student?')) return;
  try {
    const response = await fetch(`${API_BASE_URL}/api/students/${id}`, { method: 'DELETE' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Could not delete student.');
    showMessage('Student deleted successfully.');
    await loadStudents();
  } catch (error) {
    showMessage(error.message, true);
  }
}

document.getElementById('refresh').addEventListener('click', loadStudents);
loadStudents();
