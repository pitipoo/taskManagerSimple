// Comentarios
function addComment() {
    const taskId = parseInt(document.getElementById('commentTaskId').value);
    const text = document.getElementById('commentText').value;

    if (!taskId) {
        alert('ID de tarea requerido');
        return;
    }

    if (!text) {
        alert('El comentario no puede estar vacío');
        return;
    }

    Storage.addComment({
        taskId: taskId,
        userId: currentUser.id,
        commentText: text
    });

    document.getElementById('commentText').value = '';
    loadComments();
    alert('Comentario agregado');
}

function loadComments() {
    const taskId = parseInt(document.getElementById('commentTaskId').value);
    if (!taskId) {
        document.getElementById('commentsArea').value = 'Ingresa un ID de tarea';
        return;
    }

    const comments = Storage.getComments().filter(c => c.taskId === taskId);
    const users = Storage.getUsers();
    
    let text = `=== COMENTARIOS TAREA #${taskId} ===\n\n`;
    
    if (comments.length === 0) {
        text += 'No hay comentarios\n';
    } else {
        comments.forEach(comment => {
            const user = users.find(u => u.id === comment.userId);
            text += `[${comment.createdAt}] ${user ? user.username : 'Usuario'}: ${comment.commentText}\n---\n`;
        });
    }

    document.getElementById('commentsArea').value = text;
}
