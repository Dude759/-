function formatDate(dateString) {
    return dateString || new Date().toISOString().split('T')[0];
}

function showAlert(container, message, type = 'danger') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    container.prepend(alert);
    setTimeout(() => alert.remove(), 5000);
}