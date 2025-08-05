# 💬 Live Chat

Une application de chat en temps réel moderne et élégante construite avec React.

## 🚀 Fonctionnalités

- **Page de connexion** : Interface élégante pour entrer votre pseudo
- **Chat en temps réel** : Interface de chat moderne avec messages en temps réel
- **Design responsive** : Compatible mobile et desktop
- **Animations fluides** : Transitions et effets visuels modernes
- **Simulation de bot** : Réponses automatiques pour simuler une conversation

## 🛠️ Installation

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

## 📱 Utilisation

1. **Connexion** :
   - Entrez votre pseudo dans le champ de saisie
   - Cliquez sur "Rejoindre le chat" ou appuyez sur Entrée
   - Le pseudo doit contenir au moins 2 caractères

2. **Chat** :
   - Votre pseudo s'affiche en haut à droite
   - Tapez vos messages dans le champ en bas
   - Appuyez sur Entrée ou cliquez sur le bouton d'envoi
   - Les messages du bot apparaissent automatiquement

## 🎨 Technologies utilisées

- **React 18** : Framework JavaScript moderne
- **React Router** : Navigation entre les pages
- **CSS3** : Styles modernes avec gradients et animations
- **Responsive Design** : Compatible tous les écrans

## 📁 Structure du projet

```
src/
├── components/
│   ├── LoginPage.js      # Page de connexion
│   ├── LoginPage.css     # Styles de la page de connexion
│   ├── ChatPage.js       # Page de chat
│   └── ChatPage.css      # Styles de la page de chat
├── App.js               # Composant principal avec routing
├── App.css              # Styles globaux
├── index.js             # Point d'entrée
└── index.css            # Styles de base
```

## 🔧 Scripts disponibles

- `npm start` : Lance l'application en mode développement
- `npm build` : Crée une version de production
- `npm test` : Lance les tests
- `npm eject` : Éjecte la configuration (irréversible)

## 🌟 Fonctionnalités avancées

- **Validation des entrées** : Vérification du pseudo
- **Scroll automatique** : Les nouveaux messages apparaissent en bas
- **Indicateur de frappe** : Animation pendant la saisie
- **Messages système** : Notifications de bienvenue
- **Design glassmorphism** : Effet de verre moderne

## 📱 Responsive

L'application s'adapte automatiquement à tous les écrans :
- **Desktop** : Interface complète avec sidebar
- **Tablet** : Adaptation des tailles et espacements
- **Mobile** : Interface optimisée pour les petits écrans

---

Développé avec ❤️ en React 