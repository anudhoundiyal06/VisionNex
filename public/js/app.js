// API Configuration
const API_BASE_URL = 'http://localhost:3001/api';

// Global state
let tasks = [];
let currentEditId = null;

// DOM Elements
const taskForm = document.getElementById('taskForm');
const editForm = document.getElementById('editForm');
const tasksContainer = document.getElementById('tasksContainer');
const alertContainer = document.getElementById('alertContainer');
const editModal = document.getElementById('editModal');

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Task Manager Application Started');
    
    // Set default due date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('dueDate').value = formatDateForInput(tomorrow);
    
    // Load initial data
    loadTasks();
    loadStats();
    
    // Set up event listeners
    setupEventListeners();
    
    // Set up auto-refresh
    setInterval(() => {
        loadStats();
    }, 30000); // Refresh stats every 30 seconds
});

// Event Listeners Setup
function setupEventListeners() {
    // Task form submission
    taskForm.addEventListener('submit', handleTaskSubmit);
    
    // Edit form submission
    editForm.addEventListener('submit', handleEditSubmit);
    
    // Filter changes
    document.getElementById('statusFilter').addEventListener('change', applyFilters);
    document.getElementById('priorityFilter').addEventListener('change', applyFilters);
    document.getElementById('sortBy').addEventListener('change', applyFilters);
    
    // Cancel button
    document.getElementById('cancelBtn').addEventListener('click', resetForm);
    
    // Close modal on outside click
    editModal.addEventListener('click', function(e) {
        if (e.target === editModal) {
            closeEditModal();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeEditModal();
            resetForm();
        }
    });
}

// API Functions with Error Handling
async function apiRequest(url, options = {}) {
    try {
        showLoading(true);
        
        const response = await fetch(`${API_BASE_URL}${url}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || `HTTP error! status: ${response.status}`);
        }

        return data;
    } catch (error) {
        console.error('API Request failed:', error);
        
        // Check if it's a network error
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            showAlert('Network error: Unable to connect to server. Please check your connection.', 'error');
        } else {
            showAlert(error.message || 'An unexpected error occurred', 'error');
        }
        
        throw error;
    } finally {
        showLoading(false);
    }
}

// CRUD Operations
async function createTask(taskData) {
    try {
        const response = await apiRequest('/tasks', {
            method: 'POST',
            body: JSON.stringify(taskData)
        });
        
        showAlert('Task created successfully!', 'success');
        resetForm();
        loadTasks();
        loadStats();
        
        return response.data;
    } catch (error) {
        console.error('Create task failed:', error);
    }
}

async function loadTasks() {
    try {
        const response = await apiRequest('/tasks?limit=50');
        tasks = response.data.tasks || [];
        renderTasks(tasks);
    } catch (error) {
        console.error('Load tasks failed:', error);
        renderEmptyState('Failed to load tasks. Please try again.');
    }
}

async function updateTask(id, taskData) {
    try {
        const response = await apiRequest(`/tasks/${id}`, {
            method: 'PUT',
            body: JSON.stringify(taskData)
        });
        
        showAlert('Task updated successfully!', 'success');
        closeEditModal();
        loadTasks();
        loadStats();
        
        return response.data;
    } catch (error) {
        console.error('Update task failed:', error);
    }
}

async function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }
    
    try {
        await apiRequest(`/tasks/${id}`, {
            method: 'DELETE'
        });
        
        showAlert('Task deleted successfully!', 'success');
        loadTasks();
        loadStats();
    } catch (error) {
        console.error('Delete task failed:', error);
    }
}

async function loadStats() {
    try {
        const response = await apiRequest('/tasks/stats');
        const stats = response.data;
        
        document.getElementById('totalTasks').textContent = stats.total || 0;
        document.getElementById('completedTasks').textContent = stats.completed || 0;
        document.getElementById('pendingTasks').textContent = stats.pending || 0;
        document.getElementById('overdueTasks').textContent = stats.overdue || 0;
        
    } catch (error) {
        console.error('Load stats failed:', error);
    }
}

// Form Handlers
async function handleTaskSubmit(e) {
    e.preventDefault();
    
    if (!validateForm(taskForm)) {
        return;
    }
    
    const formData = new FormData(taskForm);
    const taskData = {
        title: formData.get('title').trim(),
        description: formData.get('description').trim(),
        status: formData.get('status'),
        priority: formData.get('priority'),
        dueDate: formData.get('dueDate'),
        category: formData.get('category').trim()
    };
    
    await createTask(taskData);
}

async function handleEditSubmit(e) {
    e.preventDefault();
    
    if (!validateForm(editForm)) {
        return;
    }
    
    const taskId = document.getElementById('editTaskId').value;
    const taskData = {
        title: document.getElementById('editTitle').value.trim(),
        description: document.getElementById('editDescription').value.trim(),
        status: document.getElementById('editStatus').value,
        priority: document.getElementById('editPriority').value,
        dueDate: document.getElementById('editDueDate').value,
        category: document.getElementById('editCategory').value.trim()
    };
    
    await updateTask(taskId, taskData);
}

// Validation
function validateForm(form) {
    const title = form.querySelector('[name="title"], #editTitle').value.trim();
    const description = form.querySelector('[name="description"], #editDescription').value.trim();
    const category = form.querySelector('[name="category"], #editCategory').value.trim();
    const dueDate = form.querySelector('[name="dueDate"], #editDueDate').value;
    
    if (!title) {
        showAlert('Title is required', 'error');
        return false;
    }
    
    if (title.length > 100) {
        showAlert('Title cannot exceed 100 characters', 'error');
        return false;
    }
    
    if (!description) {
        showAlert('Description is required', 'error');
        return false;
    }
    
    if (description.length > 500) {
        showAlert('Description cannot exceed 500 characters', 'error');
        return false;
    }
    
    if (!category) {
        showAlert('Category is required', 'error');
        return false;
    }
    
    if (!dueDate) {
        showAlert('Due date is required', 'error');
        return false;
    }
    
    // Check if due date is in the past
    const selectedDate = new Date(dueDate);
    const now = new Date();
    if (selectedDate < now) {
        showAlert('Due date cannot be in the past', 'error');
        return false;
    }
    
    return true;
}

// Rendering Functions
function renderTasks(tasksToRender) {
    if (!tasksToRender || tasksToRender.length === 0) {
        renderEmptyState();
        return;
    }
    
    const html = tasksToRender.map(task => createTaskCard(task)).join('');
    tasksContainer.innerHTML = html;
    
    // Add fade-in animation
    tasksContainer.classList.add('fade-in');
    setTimeout(() => tasksContainer.classList.remove('fade-in'), 500);
}

function createTaskCard(task) {
    const dueDate = new Date(task.dueDate);
    const now = new Date();
    const isOverdue = dueDate < now && task.status !== 'completed';
    const isDueSoon = dueDate - now < 24 * 60 * 60 * 1000 && dueDate > now; // Due within 24 hours
    
    const cardClass = isOverdue ? 'task-card overdue' : isDueSoon ? 'task-card due-soon' : 'task-card';
    
    return `
        <div class="${cardClass}" data-task-id="${task._id}">
            <div class="task-header">
                <div>
                    <div class="task-title">${escapeHtml(task.title)}</div>
                    <div class="task-category">${escapeHtml(task.category)}</div>
                </div>
                <div class="priority-badge priority-${task.priority}">
                    ${task.priority.toUpperCase()}
                </div>
            </div>
            
            <div class="task-description">
                ${escapeHtml(task.description)}
            </div>
            
            <div class="task-meta">
                <div class="task-due">
                    <i class="fas fa-calendar-alt"></i>
                    <span>${formatDate(dueDate)}</span>
                    ${isOverdue ? '<i class="fas fa-exclamation-triangle" style="color: #ff4b2b; margin-left: 5px;"></i>' : ''}
                </div>
                <div class="status-badge status-${task.status}">
                    ${task.status.replace('-', ' ').toUpperCase()}
                </div>
            </div>
            
            <div class="task-actions">
                <button class="btn btn-success btn-sm" onclick="toggleTaskStatus('${task._id}', '${task.status}')">
                    <i class="fas fa-check"></i> 
                    ${task.status === 'completed' ? 'Reopen' : 'Complete'}
                </button>
                <button class="btn btn-warning btn-sm" onclick="editTask('${task._id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteTask('${task._id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `;
}

function renderEmptyState(message = 'No tasks found. Create your first task above!') {
    tasksContainer.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-inbox"></i>
            <h3>${message}</h3>
            <p>Tasks you create will appear here</p>
        </div>
    `;
}

// Task Actions
async function toggleTaskStatus(id, currentStatus) {
    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    const task = tasks.find(t => t._id === id);
    
    if (task) {
        const taskData = {
            ...task,
            status: newStatus
        };
        await updateTask(id, taskData);
    }
}

function editTask(id) {
    const task = tasks.find(t => t._id === id);
    if (!task) {
        showAlert('Task not found', 'error');
        return;
    }
    
    // Populate edit form
    document.getElementById('editTaskId').value = task._id;
    document.getElementById('editTitle').value = task.title;
    document.getElementById('editDescription').value = task.description;
    document.getElementById('editCategory').value = task.category;
    document.getElementById('editPriority').value = task.priority;
    document.getElementById('editStatus').value = task.status;
    document.getElementById('editDueDate').value = formatDateForInput(new Date(task.dueDate));
    
    // Show modal
    editModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeEditModal() {
    editModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    editForm.reset();
}

// Filtering and Sorting
function applyFilters() {
    const statusFilter = document.getElementById('statusFilter').value;
    const priorityFilter = document.getElementById('priorityFilter').value;
    const sortBy = document.getElementById('sortBy').value;
    
    let filteredTasks = [...tasks];
    
    // Apply filters
    if (statusFilter) {
        filteredTasks = filteredTasks.filter(task => task.status === statusFilter);
    }
    
    if (priorityFilter) {
        filteredTasks = filteredTasks.filter(task => task.priority === priorityFilter);
    }
    
    // Apply sorting
    filteredTasks.sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];
        
        // Handle date sorting
        if (sortBy === 'dueDate' || sortBy === 'createdAt') {
            aValue = new Date(aValue);
            bValue = new Date(bValue);
        }
        
        // Handle priority sorting
        if (sortBy === 'priority') {
            const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
            aValue = priorityOrder[aValue];
            bValue = priorityOrder[bValue];
        }
        
        if (aValue < bValue) return -1;
        if (aValue > bValue) return 1;
        return 0;
    });
    
    renderTasks(filteredTasks);
}

function clearFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('priorityFilter').value = '';
    document.getElementById('sortBy').value = 'createdAt';
    renderTasks(tasks);
}

// Form Management
function resetForm() {
    taskForm.reset();
    document.getElementById('taskId').value = '';
    document.getElementById('formTitle').textContent = 'Add New Task';
    document.getElementById('submitText').textContent = 'Create Task';
    document.getElementById('cancelBtn').style.display = 'none';
    
    // Reset due date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('dueDate').value = formatDateForInput(tomorrow);
}

// Utility Functions
function showAlert(message, type = 'info') {
    const alertId = 'alert-' + Date.now();
    const iconMap = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle'
    };
    
    const alertHtml = `
        <div class="alert alert-${type}" id="${alertId}">
            <i class="${iconMap[type]}"></i>
            <span>${escapeHtml(message)}</span>
        </div>
    `;
    
    alertContainer.insertAdjacentHTML('beforeend', alertHtml);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        const alertElement = document.getElementById(alertId);
        if (alertElement) {
            alertElement.style.opacity = '0';
            alertElement.style.transform = 'translateY(-20px)';
            setTimeout(() => alertElement.remove(), 300);
        }
    }, 5000);
}

function showLoading(show) {
    const submitBtn = document.getElementById('submitBtn');
    const editSubmitBtn = editForm.querySelector('button[type="submit"]');
    
    if (show) {
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<div class="spinner" style="width: 20px; height: 20px; margin-right: 10px;"></div> Processing...';
        }
        if (editSubmitBtn) {
            editSubmitBtn.disabled = true;
            editSubmitBtn.innerHTML = '<div class="spinner" style="width: 20px; height: 20px; margin-right: 10px;"></div> Updating...';
        }
    } else {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-save"></i> <span id="submitText">Create Task</span>';
        }
        if (editSubmitBtn) {
            editSubmitBtn.disabled = false;
            editSubmitBtn.innerHTML = '<i class="fas fa-save"></i> Update Task';
        }
    }
}

function formatDate(date) {
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(date).toLocaleDateString('en-US', options);
}

function formatDateForInput(date) {
    const d = new Date(date);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Advanced Features
function bulkAction(action) {
    const selectedTasks = Array.from(document.querySelectorAll('.task-card input[type="checkbox"]:checked'))
        .map(checkbox => checkbox.closest('.task-card').dataset.taskId);
    
    if (selectedTasks.length === 0) {
        showAlert('Please select tasks to perform bulk action', 'error');
        return;
    }
    
    if (confirm(`Are you sure you want to ${action} ${selectedTasks.length} task(s)?`)) {
        apiRequest('/tasks/bulk', {
            method: 'POST',
            body: JSON.stringify({
                action,
                taskIds: selectedTasks
            })
        }).then(() => {
            showAlert(`Bulk ${action} completed successfully!`, 'success');
            loadTasks();
            loadStats();
        }).catch(error => {
            console.error('Bulk action failed:', error);
        });
    }
}

// Search functionality
function searchTasks(query) {
    if (!query.trim()) {
        renderTasks(tasks);
        return;
    }
    
    const filteredTasks = tasks.filter(task => 
        task.title.toLowerCase().includes(query.toLowerCase()) ||
        task.description.toLowerCase().includes(query.toLowerCase()) ||
        task.category.toLowerCase().includes(query.toLowerCase())
    );
    
    renderTasks(filteredTasks);
}

// Export functionality
function exportTasks() {
    const csvContent = "data:text/csv;charset=utf-8," 
        + "Title,Description,Category,Priority,Status,Due Date,Created Date\n"
        + tasks.map(task => 
            `"${task.title}","${task.description}","${task.category}","${task.priority}","${task.status}","${formatDate(task.dueDate)}","${formatDate(task.createdAt)}"`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `tasks-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showAlert('Tasks exported successfully!', 'success');
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'n':
                e.preventDefault();
                document.getElementById('title').focus();
                break;
            case 's':
                e.preventDefault();
                if (document.activeElement.closest('#taskForm')) {
                    taskForm.dispatchEvent(new Event('submit'));
                }
                break;
        }
    }
});

// Auto-save draft functionality
let draftTimer;
function saveDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => {
        const formData = new FormData(taskForm);
        const draft = {
            title: formData.get('title'),
            description: formData.get('description'),
            category: formData.get('category'),
            priority: formData.get('priority'),
            status: formData.get('status'),
            dueDate: formData.get('dueDate')
        };
        localStorage.setItem('taskDraft', JSON.stringify(draft));
    }, 1000);
}

// Load draft on page load
function loadDraft() {
    const draft = localStorage.getItem('taskDraft');
    if (draft) {
        try {
            const draftData = JSON.parse(draft);
            Object.keys(draftData).forEach(key => {
                const element = document.getElementById(key);
                if (element && draftData[key]) {
                    element.value = draftData[key];
                }
            });
        } catch (error) {
            console.error('Failed to load draft:', error);
        }
    }
}

// Clear draft when form is submitted
taskForm.addEventListener('submit', () => {
    localStorage.removeItem('taskDraft');
});

// Add input listeners for auto-save
['title', 'description', 'category'].forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
        field.addEventListener('input', saveDraft);
    }
});

// Load draft when page loads
document.addEventListener('DOMContentLoaded', loadDraft);

// Error boundary for unhandled errors
window.addEventListener('error', function(e) {
    console.error('Unhandled error:', e.error);
    showAlert('An unexpected error occurred. Please refresh the page.', 'error');
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    showAlert('A network error occurred. Please check your connection.', 'error');
});

console.log('✅ Task Manager JavaScript loaded successfully');