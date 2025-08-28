class TodoApp {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
        this.apiUrl = 'http://localhost:3001/api';
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadTodos();
    }

    bindEvents() {
        // Ajouter une nouvelle tâche
        document.getElementById('addTodoBtn').addEventListener('click', () => this.addTodo());
        document.getElementById('todoInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });

        // Filtres
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });
    }

    async loadTodos() {
        try {
            this.showLoading(true);
            const response = await fetch(`${this.apiUrl}/todos`);
            if (!response.ok) throw new Error('Erreur lors du chargement');
            
            this.todos = await response.json();
            this.renderTodos();
            this.updateStats();
        } catch (error) {
            this.showMessage('Erreur lors du chargement des tâches', 'error');
            console.error('Erreur:', error);
        } finally {
            this.showLoading(false);
        }
    }

    async addTodo() {
        const input = document.getElementById('todoInput');
        const title = input.value.trim();
        
        if (!title) {
            this.showMessage('Veuillez saisir un titre', 'error');
            return;
        }

        try {
            this.showLoading(true);
            const response = await fetch(`${this.apiUrl}/todos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title })
            });

            if (!response.ok) throw new Error('Erreur lors de l\'ajout');
            
            const newTodo = await response.json();
            this.todos.unshift(newTodo);
            this.renderTodos();
            this.updateStats();
            
            input.value = '';
            this.showMessage('Tâche ajoutée avec succès !', 'success');
        } catch (error) {
            this.showMessage('Erreur lors de l\'ajout de la tâche', 'error');
            console.error('Erreur:', error);
        } finally {
            this.showLoading(false);
        }
    }

    async toggleTodo(id, completed) {
        try {
            const response = await fetch(`${this.apiUrl}/todos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    title: this.todos.find(t => t.id === id).title,
                    completed: !completed 
                })
            });

            if (!response.ok) throw new Error('Erreur lors de la modification');
            
            const todo = this.todos.find(t => t.id === id);
            if (todo) {
                todo.completed = !completed;
                this.renderTodos();
                this.updateStats();
            }
        } catch (error) {
            this.showMessage('Erreur lors de la modification', 'error');
            console.error('Erreur:', error);
        }
    }

    async editTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (!todo) return;

        const newTitle = prompt('Modifier la tâche:', todo.title);
        if (newTitle === null || newTitle.trim() === '') return;

        try {
            const response = await fetch(`${this.apiUrl}/todos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    title: newTitle.trim(),
                    completed: todo.completed 
                })
            });

            if (!response.ok) throw new Error('Erreur lors de la modification');
            
            todo.title = newTitle.trim();
            this.renderTodos();
            this.showMessage('Tâche modifiée avec succès !', 'success');
        } catch (error) {
            this.showMessage('Erreur lors de la modification', 'error');
            console.error('Erreur:', error);
        }
    }

    async deleteTodo(id) {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) return;

        try {
            const response = await fetch(`${this.apiUrl}/todos/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) throw new Error('Erreur lors de la suppression');
            
            this.todos = this.todos.filter(t => t.id !== id);
            this.renderTodos();
            this.updateStats();
            this.showMessage('Tâche supprimée avec succès !', 'success');
        } catch (error) {
            this.showMessage('Erreur lors de la suppression', 'error');
            console.error('Erreur:', error);
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Mettre à jour les boutons de filtre
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });

        this.renderTodos();
    }

    renderTodos() {
        const todoList = document.getElementById('todoList');
        const emptyState = document.getElementById('emptyState');
        
        // Filtrer les todos selon le filtre actuel
        let filteredTodos = this.todos;
        if (this.currentFilter === 'pending') {
            filteredTodos = this.todos.filter(t => !t.completed);
        } else if (this.currentFilter === 'completed') {
            filteredTodos = this.todos.filter(t => t.completed);
        }

        if (filteredTodos.length === 0) {
            todoList.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        todoList.style.display = 'block';
        emptyState.style.display = 'none';

        todoList.innerHTML = filteredTodos.map(todo => `
            <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" 
                     onclick="todoApp.toggleTodo(${todo.id}, ${todo.completed})">
                    ${todo.completed ? '<i class="fas fa-check"></i>' : ''}
                </div>
                <div class="todo-content">
                    <div class="todo-title">${this.escapeHtml(todo.title)}</div>
                    <div class="todo-date">${this.formatDate(todo.created_at)}</div>
                </div>
                <div class="todo-actions">
                    <button class="action-btn edit-btn" onclick="todoApp.editTodo(${todo.id})" title="Modifier">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" onclick="todoApp.deleteTodo(${todo.id})" title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const pending = total - completed;

        document.getElementById('totalTodos').textContent = total;
        document.getElementById('completedTodos').textContent = completed;
        document.getElementById('pendingTodos').textContent = pending;
    }

    showLoading(show) {
        const container = document.querySelector('.container');
        if (show) {
            container.classList.add('loading');
        } else {
            container.classList.remove('loading');
        }
    }

    showMessage(text, type = 'success') {
        // Supprimer les messages existants
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Créer le nouveau message
        const message = document.createElement('div');
        message.className = `message ${type}`;
        message.textContent = text;
        document.body.appendChild(message);

        // Supprimer le message après 3 secondes
        setTimeout(() => {
            if (message.parentNode) {
                message.remove();
            }
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}

// Initialiser l'application quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    window.todoApp = new TodoApp();
});

// Gestion des erreurs globales
window.addEventListener('error', (e) => {
    console.error('Erreur globale:', e.error);
});

// Gestion des promesses rejetées
window.addEventListener('unhandledrejection', (e) => {
    console.error('Promesse rejetée:', e.reason);
});