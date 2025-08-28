# Todo App - Gestionnaire de Tâches

Une application moderne de gestion de tâches avec une interface utilisateur élégante et une API REST complète.

## ✨ Fonctionnalités

- 🎨 **Interface moderne** : Design responsive avec animations fluides
- 📱 **Responsive** : Optimisé pour tous les appareils
- 🔄 **CRUD complet** : Créer, lire, modifier, supprimer des tâches
- ✅ **Gestion des états** : Marquer les tâches comme terminées
- 🔍 **Filtrage** : Filtrer par statut (toutes, en cours, terminées)
- 📊 **Statistiques** : Vue d'ensemble de vos tâches
- 💾 **Persistance** : Base de données SQLite pour sauvegarder vos données
- 🚀 **Performance** : Interface rapide et réactive

## 🚀 Installation et démarrage

1. **Cloner le projet**
   ```bash
   git clone <votre-repo>
   cd todo-app
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Démarrer l'application**
   ```bash
   npm start
   ```

4. **Mode développement (avec rechargement automatique)**
   ```bash
   npm run dev
   ```

5. **Ouvrir dans votre navigateur**
   ```
   http://localhost:3001
   ```

## 🛠️ Technologies utilisées

- **Backend** : Node.js, Express.js, SQLite3
- **Frontend** : HTML5, CSS3, JavaScript ES6+
- **Base de données** : SQLite3
- **Icons** : Font Awesome
- **Design** : CSS Grid, Flexbox, Animations CSS

## 📱 Utilisation

### Ajouter une tâche
1. Tapez le titre de votre tâche dans le champ de saisie
2. Cliquez sur "Ajouter" ou appuyez sur Entrée

### Gérer une tâche
- **Marquer comme terminée** : Cliquez sur la case à cocher
- **Modifier** : Cliquez sur l'icône de modification (crayon)
- **Supprimer** : Cliquez sur l'icône de suppression (poubelle)

### Filtrer les tâches
- **Toutes** : Affiche toutes les tâches
- **En cours** : Affiche uniquement les tâches non terminées
- **Terminées** : Affiche uniquement les tâches terminées

## 🗄️ Structure de la base de données

```sql
CREATE TABLE todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🔧 Configuration

L'application utilise les variables d'environnement suivantes :
- `PORT` : Port du serveur (défaut : 3001)

## 📁 Structure du projet

```
todo-app/
├── public/
│   ├── index.html      # Interface utilisateur
│   ├── styles.css      # Styles CSS
│   └── script.js       # Logique JavaScript
├── server.js           # Serveur Express
├── todos.db            # Base de données SQLite
├── package.json        # Dépendances et scripts
└── README.md           # Documentation
```

## 🌟 Fonctionnalités avancées

- **Animations fluides** : Transitions CSS pour une expérience utilisateur agréable
- **Gestion d'erreurs** : Messages d'erreur et de succès contextuels
- **Validation** : Vérification des entrées utilisateur
- **Responsive design** : Adaptation automatique à tous les écrans
- **Accessibilité** : Support des raccourcis clavier et navigation intuitive

## 🚀 Déploiement

L'application peut être déployée sur :
- Heroku
- Vercel
- Netlify
- VPS personnel

Assurez-vous de configurer la base de données appropriée pour votre environnement de production.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence ISC.

---

**Développé avec ❤️ pour une gestion de tâches efficace et agréable !** 