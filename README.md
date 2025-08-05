# 💬 Live Chat

Une application de chat en temps réel moderne et élégante construite avec React.

## 🚀 Fonctionnalités

- **Page de connexion** : Interface élégante pour entrer votre pseudo
- **Chat en temps réel** : Interface de chat moderne avec messages en temps réel
- **Design responsive** : Compatible mobile et desktop
- **Animations fluides** : Transitions et effets visuels modernes
- **Mode hors ligne** : Fonctionne même sans serveur backend

## 🛠️ Installation

### Option 1 : Installation locale

1. **Installer les dépendances** :
```bash
npm install
```

2. **Lancer l'application** :
```bash
npm start
```

3. **Ouvrir dans le navigateur** :
L'application s'ouvrira automatiquement sur `http://localhost:3000`

### Option 2 : Avec Docker

1. **Cloner le projet** :
```bash
git clone <repository-url>
cd live-chat
```

2. **Lancer avec Docker Compose** :
```bash
docker-compose up --build
```

3. **Accéder à l'application** :
- Frontend : `http://localhost:3000`
- Backend : `http://localhost:3001`

### Option 3 : Serveur séparé

1. **Installer les dépendances du serveur** :
```bash
cd server
npm install
```

2. **Lancer le serveur** :
```bash
node index.js
```

3. **Lancer le frontend** (dans un autre terminal) :
```bash
npm start
```

## 📱 Utilisation

1. **Connexion** :
   - Entrez votre pseudo dans le champ de saisie
   - Cliquez sur "Rejoindre le chat" ou appuyez sur Entrée
   - Le pseudo doit contenir au moins 2 caractères

2. **Chat** :
   - Votre pseudo s'affiche en haut à droite
   - Tapez vos messages dans le champ en bas
   - Appuyez sur Entrée ou cliquez sur le bouton d'envoi
   - Les messages apparaissent en temps réel

## 🎨 Technologies utilisées

- **React 18** : Framework JavaScript moderne
- **React Router** : Navigation entre les pages
- **Socket.IO** : Communication temps réel
- **Node.js** : Serveur backend
- **Docker** : Containerisation
- **CSS3** : Styles modernes avec animations
- **Responsive Design** : Compatible tous les écrans

## 📁 Structure du projet

```
live-chat/
├── src/                    # Code source React
│   ├── components/         # Composants React
│   │   ├── LoginPage.js   # Page de connexion
│   │   └── ChatPage.js    # Interface de chat
│   ├── App.js             # Composant principal
│   └── index.js           # Point d'entrée
├── server/                 # Serveur Node.js
│   ├── index.js           # Serveur Socket.IO
│   ├── package.json       # Dépendances serveur
│   └── Dockerfile         # Container serveur
├── public/                 # Fichiers statiques
├── Dockerfile             # Container frontend
├── docker-compose.yml     # Orchestration Docker
└── package.json           # Configuration npm
```

## 🔧 Scripts disponibles

- `npm start` : Lance l'application en mode développement
- `npm build` : Crée une version de production
- `npm test` : Lance les tests
- `docker-compose up` : Lance l'application avec Docker

## 🌟 Fonctionnalités avancées

- **Validation des entrées** : Vérification du pseudo
- **Scroll automatique** : Les nouveaux messages apparaissent en bas
- **Indicateur de connexion** : Statut visuel de la connexion
- **Messages système** : Notifications de bienvenue
- **Design moderne** : Interface épurée et élégante

## 📱 Responsive

L'application s'adapte automatiquement à tous les écrans :
- **Desktop** : Interface complète
- **Tablet** : Adaptation des tailles et espacements
- **Mobile** : Interface optimisée pour les petits écrans

## 🐳 Docker

### Commandes Docker utiles

```bash
# Lancer l'application complète
docker-compose up --build

# Lancer en arrière-plan
docker-compose up -d

# Arrêter les containers
docker-compose down

# Voir les logs
docker-compose logs

# Rebuild les images
docker-compose build --no-cache
```

### Variables d'environnement

Créez un fichier `.env` pour personnaliser :
```env
REACT_APP_SOCKET_URL=http://localhost:3001
NODE_ENV=development
PORT=3001
```

---

Développé avec ❤️ en React 