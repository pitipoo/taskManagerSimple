// Historial
function loadHistory() {
    const taskId = parseInt(document.getElementById('historyTaskId').value);
    if (!taskId) {
        document.getElementById('historyArea').value = 'Ingresa un ID de tarea';
        return;
    }

    const history = Storage.getHistory().filter(h => h.taskId === taskId);
    const users = Storage.getUsers();
    
    let text = `=== HISTORIAL TAREA #${taskId} ===\n\n`;
    
    if (history.length === 0) {
        text += 'No hay historial\n';
    } else {
        history.forEach(entry => {
            const user = users.find(u => u.id === entry.userId);
            text += `${entry.timestamp} - ${entry.action}\n`;
            text += `  Usuario: ${user ? user.username : 'Desconocido'}\n`;
            text += `  Antes: ${entry.oldValue || '(vacío)'}\n`;
            text += `  Después: ${entry.newValue || '(vacío)'}\n---\n`;
        });
    }

    document.getElementById('historyArea').value = text;
}

function loadAllHistory() {
    const history = Storage.getHistory();
    const users = Storage.getUsers();
    
    let text = '=== HISTORIAL COMPLETO ===\n\n';
    
    if (history.length === 0) {
        text += 'No hay historial\n';
    } else {
        history.slice(-100).reverse().forEach(entry => {
            const user = users.find(u => u.id === entry.userId);
            text += `Tarea #${entry.taskId} - ${entry.action} - ${entry.timestamp}\n`;
            text += `  Usuario: ${user ? user.username : 'Desconocido'}\n`;
            text += `  Antes: ${entry.oldValue || '(vacío)'}\n`;
            text += `  Después: ${entry.newValue || '(vacío)'}\n---\n`;
        });
    }

    document.getElementById('historyArea').value = text;
}
