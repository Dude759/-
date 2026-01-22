window.auth = {
    login(email, password) {
        if (!email || !password) return false;
        warehouseData.currentUser = {
            id: 1,
            name: 'Иван Кладовщик',
            email: email,
            role: 'storekeeper'
        };
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', JSON.stringify(warehouseData.currentUser));
        return true;
    },

    logout() {
        warehouseData.currentUser = null;
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    },

    checkAuth() {
        const saved = localStorage.getItem('user');
        if (saved) {
            warehouseData.currentUser = JSON.parse(saved);
            return true;
        }
        return false;
    },

    requireAuth() {
        if (!this.checkAuth()) {
            window.location.href = 'index.html';
        }
    },

    userInitials() {
        if (!warehouseData.currentUser) return '';
        return warehouseData.currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
    }
};