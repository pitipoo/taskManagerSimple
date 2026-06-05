// Gestión de Proyectos
function addProject() {
    const name = document.getElementById('projectName').value;
    if (!name) {
        alert('El nombre es requerido');
        return;
    }

    const project = {
        name: name,
        description: document.getElementById('projectDescription').value || ''
    };

    Storage.addProject(project);
    loadProjects();
    loadProjectsTable();
    document.getElementById('projectName').value = '';
    document.getElementById('projectDescription').value = '';
    alert('Proyecto agregado');
}

function updateProject() {
    const name = document.getElementById('projectName').value;
    if (!name) {
        alert('Selecciona un proyecto de la tabla');
        return;
    }

    const projects = Storage.getProjects();
    const project = projects.find(p => p.name === name);
    if (!project) {
        alert('Proyecto no encontrado');
        return;
    }

    project.name = name;
    project.description = document.getElementById('projectDescription').value || '';

    Storage.updateProject(project.id, project);
    loadProjects();
    loadProjectsTable();
    alert('Proyecto actualizado');
}

function deleteProject() {
    const name = document.getElementById('projectName').value;
    if (!name) {
        alert('Selecciona un proyecto de la tabla');
        return;
    }

    const projects = Storage.getProjects();
    const project = projects.find(p => p.name === name);
    if (!project) {
        alert('Proyecto no encontrado');
        return;
    }

    if (confirm('¿Eliminar proyecto: ' + project.name + '?')) {
        Storage.deleteProject(project.id);
        loadProjects();
        loadProjectsTable();
        document.getElementById('projectName').value = '';
        document.getElementById('projectDescription').value = '';
        alert('Proyecto eliminado');
    }
}

function loadProjectsTable() {
    const projects = Storage.getProjects();
    const tbody = document.getElementById('projectsTableBody');
    
    tbody.innerHTML = '';

    projects.forEach(project => {
        const row = document.createElement('tr');
        row.onclick = () => {
            document.getElementById('projectName').value = project.name;
            document.getElementById('projectDescription').value = project.description || '';
        };
        row.className = 'border-b border-white/10 hover:bg-white/5 cursor-pointer transition';

        row.innerHTML = `
            <td class="py-2 pr-2">${project.id}</td>
            <td class="py-2 pr-2">${project.name}</td>
            <td class="py-2">${project.description || ''}</td>
        `;

        tbody.appendChild(row);
    });
}
