// API Base URL
const API_BASE_URL = '/api/students';

// Global variable to store students data
let studentsData = [];

// Load all students on page load
document.addEventListener('DOMContentLoaded', function() {
    loadStudents();
});

// Load all students
function loadStudents() {
    showLoading();
    
    fetch(API_BASE_URL, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': getAuthHeader()
        }
    })
    .then(response => {
        if (response.status === 401) {
            window.location.href = '/login.html';
            return;
        }
        return response.json();
    })
    .then(data => {
        hideLoading();
        studentsData = data;
        renderStudents(data);
    })
    .catch(error => {
        hideLoading();
        console.error('Error loading students:', error);
        showAlert('Error loading students. Please try again.', 'error');
    });
}

// Render students table
function renderStudents(students) {
    const tbody = document.getElementById('studentTableBody');
    
    if (!students || students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">No students found</td></tr>';
        return;
    }
    
    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.id}</td>
            <td>${escapeHtml(student.firstName)}</td>
            <td>${escapeHtml(student.lastName)}</td>
            <td>${escapeHtml(student.email)}</td>
            <td>${escapeHtml(student.phone || 'N/A')}</td>
            <td>${student.age || 'N/A'}</td>
            <td>${escapeHtml(student.course || 'N/A')}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-edit" onclick="editStudent(${student.id})">Edit</button>
                    <button class="btn btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Search students
function searchStudents() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (query === '') {
        renderStudents(studentsData);
        return;
    }
    
    const filteredStudents = studentsData.filter(student => 
        student.firstName.toLowerCase().includes(query.toLowerCase()) ||
        student.lastName.toLowerCase().includes(query.toLowerCase()) ||
        student.email.toLowerCase().includes(query.toLowerCase())
    );
    
    renderStudents(filteredStudents);
}

// Show add student form
function showSection(section) {
    const studentsSection = document.getElementById('students-section');
    const addStudentSection = document.getElementById('add-student-section');
    
    if (section === 'students') {
        studentsSection.style.display = 'block';
        addStudentSection.style.display = 'none';
        loadStudents();
    } else if (section === 'addStudent') {
        studentsSection.style.display = 'none';
        addStudentSection.style.display = 'block';
        resetForm();
        document.getElementById('formTitle').textContent = 'Add New Student';
        document.getElementById('submitBtn').textContent = 'Add Student';
    }
}

// Handle form submission
document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('studentId').value;
    const studentData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        age: parseInt(document.getElementById('age').value) || null,
        course: document.getElementById('course').value.trim()
    };
    
    if (studentId) {
        // Update existing student
        updateStudent(studentId, studentData);
    } else {
        // Create new student
        createStudent(studentData);
    }
});

// Create new student
function createStudent(studentData) {
    fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': getAuthHeader()
        },
        body: JSON.stringify(studentData)
    })
    .then(response => {
        if (response.status === 401) {
            window.location.href = '/login.html';
            return;
        }
        return response.json();
    })
    .then(data => {
        if (data.message) {
            showAlert(data.message, 'error');
        } else {
            showAlert('Student added successfully!', 'success');
            resetForm();
            showSection('students');
        }
    })
    .catch(error => {
        console.error('Error creating student:', error);
        showAlert('Error creating student. Please try again.', 'error');
    });
}

// Edit student - open modal
function editStudent(id) {
    fetch(`${API_BASE_URL}/${id}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': getAuthHeader()
        }
    })
    .then(response => {
        if (response.status === 401) {
            window.location.href = '/login.html';
            return;
        }
        return response.json();
    })
    .then(student => {
        document.getElementById('editStudentId').value = student.id;
        document.getElementById('editFirstName').value = student.firstName;
        document.getElementById('editLastName').value = student.lastName;
        document.getElementById('editEmail').value = student.email;
        document.getElementById('editPhone').value = student.phone || '';
        document.getElementById('editAge').value = student.age || '';
        document.getElementById('editCourse').value = student.course || '';
        
        document.getElementById('editModal').style.display = 'block';
    })
    .catch(error => {
        console.error('Error loading student:', error);
        showAlert('Error loading student details. Please try again.', 'error');
    });
}

// Handle edit form submission
document.getElementById('editForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('editStudentId').value;
    const studentData = {
        firstName: document.getElementById('editFirstName').value.trim(),
        lastName: document.getElementById('editLastName').value.trim(),
        email: document.getElementById('editEmail').value.trim(),
        phone: document.getElementById('editPhone').value.trim(),
        age: parseInt(document.getElementById('editAge').value) || null,
        course: document.getElementById('editCourse').value.trim()
    };
    
    updateStudent(studentId, studentData);
});

// Update student
function updateStudent(id, studentData) {
    fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': getAuthHeader()
        },
        body: JSON.stringify(studentData)
    })
    .then(response => {
        if (response.status === 401) {
            window.location.href = '/login.html';
            return;
        }
        return response.json();
    })
    .then(data => {
        if (data.message) {
            showAlert(data.message, 'error');
        } else {
            showAlert('Student updated successfully!', 'success');
            closeModal();
            showSection('students');
        }
    })
    .catch(error => {
        console.error('Error updating student:', error);
        showAlert('Error updating student. Please try again.', 'error');
    });
}

// Delete student
function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }
    
    fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': getAuthHeader()
        }
    })
    .then(response => {
        if (response.status === 401) {
            window.location.href = '/login.html';
            return;
        }
        return response.json();
    })
    .then(data => {
        showAlert('Student deleted successfully!', 'success');
        loadStudents();
    })
    .catch(error => {
        console.error('Error deleting student:', error);
        showAlert('Error deleting student. Please try again.', 'error');
    });
}

// Close modal
function closeModal() {
    document.getElementById('editModal').style.display = 'none';
}

// Cancel form
function cancelForm() {
    resetForm();
    showSection('students');
}

// Reset form
function resetForm() {
    document.getElementById('studentForm').reset();
    document.getElementById('studentId').value = '';
}

// Show loading
function showLoading() {
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '<tr><td colspan="8" class="loading">Loading</td></tr>';
}

// Hide loading
function hideLoading() {
    // Loading will be replaced by renderStudents
}

// Show alert
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Get authorization header for basic auth
function getAuthHeader() {
    // This will use the session cookie from Spring Security
    return '';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        closeModal();
    }
}
