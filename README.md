# Backend Todo App

API backend pour l'application Todo utilisant Express.js et SQLite.

## Installation

1. Cloner le repository
2. Installer les dépendances :
```bash
npm install
```

## Démarrage

Pour démarrer le serveur :
```bash
node server.js
```

Le serveur démarrera sur le port 3001 par défaut.

## API Endpoints

### GET /api/todos
Récupère toutes les todos
- Réponse : Liste des todos avec leurs détails (id, title, completed, created_at)

### POST /api/todos
Crée une nouvelle todo
- Body : `{ "title": "Ma nouvelle todo" }`
- Réponse : La todo créée avec son id et sa date de création

### PUT /api/todos/:id
Met à jour une todo existante
- Body : `{ "title": "Todo modifiée", "completed": true }`
- Réponse : La todo mise à jour

### DELETE /api/todos/:id
Supprime une todo
- Réponse : Message de confirmation

### PATCH /api/todos/:id/complete
Marque une todo comme terminée
- Réponse : Message de confirmation

### PATCH /api/todos/:id/uncomplete
Marque une todo comme non terminée
- Réponse : Message de confirmation

## Base de données

L'application utilise SQLite comme base de données. Le fichier de base de données `todos.db` sera créé automatiquement au premier démarrage.

## Structure de la base de données

Table `todos` :
- `id` : INTEGER (PRIMARY KEY)
- `title` : TEXT (NOT NULL)
- `completed` : BOOLEAN (DEFAULT 0)
- `created_at` : DATETIME (DEFAULT CURRENT_TIMESTAMP)

## Collection Postman

Un fichier de collection Postman est disponible dans le projet (`todo-api-postman-collection.json`). Pour l'utiliser :
1. Ouvrir Postman
2. Cliquer sur "Import"
3. Sélectionner le fichier `todo-api-postman-collection.json`
4. La collection sera importée avec toutes les routes configurées 