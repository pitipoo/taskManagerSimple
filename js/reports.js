// Reportes
function generateReport(type) {
    let text = `=== REPORTE: ${type.toUpperCase()} ===\n\n`;

    if (type === 'tasks') {
        const tasks = Storage.getTasks();
        const statusCount = {};
        tasks.forEach(task => {
            const status = task.status || 'Pendiente';
            statusCount[status] = (statusCount[status] || 0) + 1;
        });
        Object.keys(statusCount).forEach(status => {
            text += `${status}: ${statusCount[status]} tareas\n`;
        });
    } else if (type === 'projects') {
        const projects = Storage.getProjects();
        const tasks = Storage.getTasks();
        projects.forEach(project => {
            const count = tasks.filter(t => t.projectId === project.id).length;
            text += `${project.name}: ${count} tareas\n`;
        });
    } else if (type === 'users') {
        const users = Storage.getUsers();
        const tasks = Storage.getTasks();
        users.forEach(user => {
            const count = tasks.filter(t => t.assignedTo === user.id).length;
            text += `${user.username}: ${count} tareas asignadas\n`;
        });
    }

    document.getElementById('reportsArea').value = text;
}

function exportCSV() {
    const tasks = Storage.getTasks();
    const projects = Storage.getProjects();
    
    let csv = 'ID,Título,Estado,Prioridad,Proyecto\n';
    
    tasks.forEach(task => {
        const project = projects.find(p => p.id === task.projectId);
        csv += `${task.id},"${task.title}","${task.status || 'Pendiente'}","${task.priority || 'Media'}","${project ? project.name : 'Sin proyecto'}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'export_tasks.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    alert('Exportado a export_tasks.csv');
}
