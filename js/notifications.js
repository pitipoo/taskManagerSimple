// Notificaciones
function loadNotifications() {
    if (!currentUser) return;

    const notifications = Storage.getNotifications().filter(n => 
        n.userId === currentUser.id && !n.read
    );
    
    let text = '=== NOTIFICACIONES ===\n\n';
    
    if (notifications.length === 0) {
        text += 'No hay notificaciones nuevas\n';
    } else {
        notifications.forEach(notif => {
            text += `• [${notif.type}] ${notif.message} (${notif.createdAt})\n`;
        });
    }

    document.getElementById('notificationsArea').value = text;
}

function markNotificationsRead() {
    if (!currentUser) return;

    Storage.markNotificationsRead(currentUser.id);
    loadNotifications();
    alert('Notificaciones marcadas como leídas');
}
