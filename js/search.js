// Búsqueda
function searchTasks() {
    const searchText = document.getElementById('searchText').value.toLowerCase();
    const statusFilter = document.getElementById('searchStatus').value;
    const priorityFilter = document.getElementById('searchPriority').value;
    const projectFilter = parseInt(document.getElementById('searchProject').value) || 0;

    const tasks = Storage.getTasks();
    const projects = Storage.getProjects();
    const tbody = document.getElementById('searchTableBody');
    
    tbody.innerHTML = '';

    const filtered = tasks.filter(task => {
        if (searchText && !task.title.toLowerCase().includes(searchText) && 
            !task.description.toLowerCase().includes(searchText)) {
            return false;
        }
        if (statusFilter && task.status !== statusFilter) {
            return false;
        }
        if (priorityFilter && task.priority !== priorityFilter) {
            return false;
        }
        if (projectFilter > 0 && task.projectId !== projectFilter) {
            return false;
        }
        return true;
    });

    filtered.forEach(task => {
        const row = document.createElement('tr');
        const project = projects.find(p => p.id === task.projectId);
        row.className = 'border-b border-white/10 hover:bg-white/5 cursor-pointer transition';

        row.innerHTML = `
            <td class="py-2 pr-2">${task.id}</td>
            <td class="py-2 pr-2">${task.title}</td>
            <td class="py-2 pr-2">${task.status || 'Pendiente'}</td>
            <td class="py-2 pr-2">${task.priority || 'Media'}</td>
            <td class="py-2">${project ? project.name : 'Sin proyecto'}</td>
        `;

        tbody.appendChild(row);
    });
}
