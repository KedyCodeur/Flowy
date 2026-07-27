# 🚀 SupTaskFlow

Application **Kanban Full-Stack** développée avec **React** et **Strapi**, permettant une gestion dynamique des tâches grâce au Drag & Drop, une authentification sécurisée et une API REST performante.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Strapi](https://img.shields.io/badge/Strapi-CMS-2F2E8B?logo=strapi&logoColor=white)

---

## 📋 Sommaire

- [Aperçu](#-aperçu)
- [Fonctionnalités](#-fonctionnalités)
- [Stack technique](#-stack-technique)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Lancement du projet](#-lancement-du-projet)
- [Structure du projet](#-structure-du-projet)
- [Roadmap](#-roadmap)
- [Contribuer](#-contribuer)
- [Licence](#-licence)
- [Contact](#-contact)

---

## 🖼 Aperçu

> *Ajoutez ici une capture d'écran ou un GIF de démonstration de l'application.*

```
[ À faire ] [ En cours ] [ En révision ] [ Terminé ]
   Tâche A     Tâche C
   Tâche B
```

---

## ✨ Fonctionnalités

- 🗂 **Tableau Kanban dynamique** avec colonnes personnalisables
- 🖱 **Drag & Drop fluide** grâce à [`dnd-kit`](https://dndkit.com/)
- 🔐 **Authentification sécurisée** via JWT (inscription / connexion / déconnexion)
- ⚡ **API REST optimisée** propulsée par Strapi
- 🎨 **UX réactive** pensée pour une utilisation rapide et intuitive
- 🧱 **Code propre et maintenable**, architecture claire côté front et back

---

## 🛠 Stack technique

| Côté | Technologies |
|------|--------------|
| **Frontend** | React, dnd-kit, Axios / Fetch, CSS (ou Tailwind selon config) |
| **Backend** | Strapi (Node.js), API REST |
| **Authentification** | JWT |
| **Base de données** | SQLite / PostgreSQL *(selon configuration Strapi)* |

---

## ✅ Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- [Node.js](https://nodejs.org/) (v18 ou supérieur recommandé)
- npm ou yarn
- Git

---

## 📦 Installation

1. **Cloner le dépôt**

```bash
git clone https://github.com/KedyCodeur/Flowy.git
cd Flowy
```

2. **Installer les dépendances du backend (Strapi)**

```bash
cd backend
npm install
```

3. **Installer les dépendances du frontend (React)**

```bash
cd ../frontend
npm install
```

> ℹ️ Adaptez les noms de dossiers (`backend` / `frontend`) selon l'arborescence réelle du dépôt.

---

## ⚙️ Configuration

Créez un fichier `.env` à la racine du backend avec les variables nécessaires, par exemple :

```env
HOST=0.0.0.0
PORT=1337
JWT_SECRET=your_jwt_secret
DATABASE_CLIENT=sqlite
```

Et un fichier `.env` côté frontend si nécessaire :

```env
VITE_API_URL=http://localhost:1337
```

---

## ▶️ Lancement du projet

**Backend (Strapi)**

```bash
cd backend
npm run develop
```

**Frontend (React)**

```bash
cd frontend
npm run dev
```

L'application sera disponible sur `http://localhost:5173` (ou le port configuré), et l'API Strapi sur `http://localhost:1337`.

---

## 📁 Structure du projet

```
Flowy/
├── backend/          # API Strapi
│   ├── src/
│   └── config/
├── frontend/         # Application React
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── hooks/
│   └── public/
└── README.md
```

---

## 🗺 Roadmap

- [ ] Notifications en temps réel
- [ ] Mode sombre
- [ ] Gestion multi-projets
- [ ] Attribution des tâches à plusieurs utilisateurs
- [ ] Tests unitaires et E2E

---

## 🤝 Contribuer

Les contributions sont les bienvenues !

1. Forkez le projet
2. Créez votre branche (`git checkout -b feature/ma-fonctionnalite`)
3. Commitez vos changements (`git commit -m 'Ajout de ma fonctionnalité'`)
4. Poussez la branche (`git push origin feature/ma-fonctionnalite`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Ce projet est distribué sous licence MIT. Voir le fichier `LICENSE` pour plus d'informations.

---

## 📬 Contact

**KedyCodeur**
🔗 [GitHub](https://github.com/KedyCodeur)

---

⭐️ N'hésitez pas à laisser une étoile si ce projet vous plaît !
