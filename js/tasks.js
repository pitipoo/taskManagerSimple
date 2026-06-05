// Estado global de tareas
let selectedTaskId = null;

// Cargar usuarios y proyectos en selects
function loadUsers() {
    const users = Storage.getUsers();
    const select = document.getElementById('taskAssigned');
    select.innerHTML = '<option value="0">Sin asignar</option>';
    users.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = user.username;
        select.appendChild(option);
    });
}

function loadProjects() {
    const projects = Storage.getProjects();
    const select = document.getElementById('taskProject');
    const searchSelect = document.getElementById('searchProject');
    
    select.innerHTML = '';
    if (searchSelect) {
        searchSelect.innerHTML = '<option value="0">Todos</option>';
    }

    projects.forEach(project => {
        const option = document.createElement('option');
        option.value = project.id;
        option.textContent = project.name;
        select.appendChild(option);

        if (searchSelect) {
            const searchOption = document.createElement('option');
            searchOption.value = project.id;
            searchOption.textContent = project.name;
            searchSelect.appendChild(searchOption);
        }
    });
}

// Gestión de Tareas
function addTask() {
    if (!currentUser) return;

    const title = document.getElementById('taskTitle').value;
    if (!title) {
        alert('El título es requerido');
        return;
    }

    const task = {
        title: title,
        description: document.getElementById('taskDescription').value || '',
        status: document.getElementById('taskStatus').value || 'Pendiente',
        priority: document.getElementById('taskPriority').value || 'Media',
        projectId: parseInt(document.getElementById('taskProject').value) || 0,
        assignedTo: parseInt(document.getElementById('taskAssigned').value) || 0,
        dueDate: document.getElementById('taskDueDate').value || '',
        estimatedHours: parseFloat(document.getElementById('taskHours').value) || 0,
        actualHours: 0,
        createdBy: currentUser.id
    };

    const taskId = Storage.addTask(task);
    
    Storage.addHistory({
        taskId: taskId,
        userId: currentUser.id,
        action: 'CREATED',
        oldValue: '',
        newValue: task.title
    });

    if (task.assignedTo > 0) {
        Storage.addNotification({
            userId: task.assignedTo,
            message: 'Nueva tarea asignada: ' + task.title,
            type: 'task_assigned'
        });
    }

    loadTasks();
    clearTaskForm();
    updateStats();
    alert('Tarea agregada');
}

function updateTask() {
    if (!selectedTaskId) {
        alert('Selecciona una tarea');
        return;
    }

    const title = document.getElementById('taskTitle').value;
    if (!title) {
        alert('El título es requerido');
        return;
    }

    const oldTask = Storage.getTasks().find(t => t.id === selectedTaskId);
    if (!oldTask) return;

    const task = {
        title: title,
        description: document.getElementById('taskDescription').value || '',
        status: document.getElementById('taskStatus').value || 'Pendiente',
        priority: document.getElementById('taskPriority').value || 'Media',
        projectId: parseInt(document.getElementById('taskProject').value) || 0,
        assignedTo: parseInt(document.getElementById('taskAssigned').value) || 0,
        dueDate: document.getElementById('taskDueDate').value || '',
        estimatedHours: parseFloat(document.getElementById('taskHours').value) || 0,
        actualHours: oldTask.actualHours || 0,
        createdBy: oldTask.createdBy,
        createdAt: oldTask.createdAt
    };

    if (oldTask.status !== task.status) {
        Storage.addHistory({
            taskId: selectedTaskId,
            userId: currentUser.id,
            action: 'STATUS_CHANGED',
            oldValue: oldTask.status,
            newValue: task.status
        });
    }

    if (oldTask.title !== task.title) {
        Storage.addHistory({
            taskId: selectedTaskId,
            userId: currentUser.id,
            action: 'TITLE_CHANGED',
            oldValue: oldTask.title,
            newValue: task.title
        });
    }

    Storage.updateTask(selectedTaskId, task);

    if (task.assignedTo > 0) {
        Storage.addNotification({
            userId: task.assignedTo,
            message: 'Tarea actualizada: ' + task.title,
            type: 'task_updated'
        });
    }

    loadTasks();
    clearTaskForm();
    updateStats();
    alert('Tarea actualizada');
}

function deleteTask() {
    if (!selectedTaskId) {
        alert('Selecciona una tarea');
        return;
    }

    const task = Storage.getTasks().find(t => t.id === selectedTaskId);
    if (!task) return;

    if (confirm('¿Eliminar tarea: ' + task.title + '?')) {
        Storage.addHistory({
            taskId: selectedTaskId,
            userId: currentUser.id,
            action: 'DELETED',
            oldValue: task.title,
            newValue: ''
        });

        Storage.deleteTask(selectedTaskId);
        loadTasks();
        clearTaskForm();
        updateStats();
        alert('Tarea eliminada');
    }
}

function clearTaskForm() {
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDescription').value = '';
    document.getElementById('taskStatus').selectedIndex = 0;
    document.getElementById('taskPriority').selectedIndex = 1;
    document.getElementById('taskProject').selectedIndex = 0;
    document.getElementById('taskAssigned').selectedIndex = 0;
    document.getElementById('taskDueDate').value = '';
    document.getElementById('taskHours').value = '';
    selectedTaskId = null;
}

function loadTasks() {
    const tasks = Storage.getTasks();
    const projects = Storage.getProjects();
    const users = Storage.getUsers();
    const tbody = document.getElementById('tasksTableBody');
    
    tbody.innerHTML = '';

    tasks.forEach(task => {
        const row = document.createElement('tr');
        row.onclick = () => selectTask(task.id);
        row.className = 'border-b border-white/10 hover:bg-white/5 cursor-pointer transition';

        const project = projects.find(p => p.id === task.projectId);
        const user = users.find(u => u.id === task.assignedTo);

        row.innerHTML = `
            <td class="py-2 pr-2">${task.id}</td>
            <td class="py-2 pr-2">${task.title}</td>
            <td class="py-2 pr-2">${task.status || 'Pendiente'}</td>
            <td class="py-2 pr-2">${task.priority || 'Media'}</td>
            <td class="py-2 pr-2">${project ? project.name : 'Sin proyecto'}</td>
            <td class="py-2">${task.dueDate || 'Sin fecha'}</td>
        `;

        tbody.appendChild(row);
    });
}

function selectTask(id) {
    selectedTaskId = id;
    const task = Storage.getTasks().find(t => t.id === id);
    if (!task) return;

    document.getElementById('taskTitle').value = task.title || '';
    document.getElementById('taskDescription').value = task.description || '';
    
    const statusSelect = document.getElementById('taskStatus');
    for (let i = 0; i < statusSelect.options.length; i++) {
        if (statusSelect.options[i].value === task.status) {
            statusSelect.selectedIndex = i;
            break;
        }
    }

    const prioritySelect = document.getElementById('taskPriority');
    for (let i = 0; i < prioritySelect.options.length; i++) {
        if (prioritySelect.options[i].value === task.priority) {
            prioritySelect.selectedIndex = i;
            break;
        }
    }

    const projectSelect = document.getElementById('taskProject');
    for (let i = 0; i < projectSelect.options.length; i++) {
        if (parseInt(projectSelect.options[i].value) === task.projectId) {
            projectSelect.selectedIndex = i;
            break;
        }
    }

    const assignedSelect = document.getElementById('taskAssigned');
    for (let i = 0; i < assignedSelect.options.length; i++) {
        if (parseInt(assignedSelect.options[i].value) === task.assignedTo) {
            assignedSelect.selectedIndex = i;
            break;
        }
    }

    document.getElementById('taskDueDate').value = task.dueDate || '';
    document.getElementById('taskHours').value = task.estimatedHours || '';
}

function updateStats() {
    const tasks = Storage.getTasks();
    let total = tasks.length;
    let completed = 0;
    let pending = 0;
    let highPriority = 0;
    let overdue = 0;

    tasks.forEach(task => {
        if (task.status === 'Completada') {
            completed++;
        } else {
            pending++;
        }

        if (task.priority === 'Alta' || task.priority === 'Crítica') {
            highPriority++;
        }

        if (task.dueDate && task.status !== 'Completada') {
            const due = new Date(task.dueDate);
            const now = new Date();
            if (due < now) {
                overdue++;
            }
        }
    });

    document.getElementById('statsText').textContent = 
        `Total: ${total} | Completadas: ${completed} | Pendientes: ${pending} | Alta Prioridad: ${highPriority} | Vencidas: ${overdue}`;
}
