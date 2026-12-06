# 🌿 FloraDesk

**FloraDesk** est une application web destinée à faciliter la gestion quotidienne d'une pépinière. Elle permet de suivre les plantes disponibles, de gérer les stocks et de consulter les conditions météorologiques de différentes villes.

L'objectif est de remplacer le suivi manuel des stocks par une interface simple, claire et responsive.

## ✨ Fonctionnalités

### 🌱 Gestion des plantes

- Afficher la liste des plantes depuis un fichier JSON.
- Ajouter une nouvelle plante à l'inventaire.
- Modifier les informations d'une plante.
- Supprimer une plante avec une confirmation.
- Afficher le statut du stock : en stock ou stock critique.

### 📊 Tableau de bord

- Afficher le nombre total de références.
- Calculer la quantité totale de plantes disponibles.
- Calculer la valeur totale de l'inventaire.

### ☀️ Météo

- Sélectionner une ville.
- Récupérer les données météorologiques actuelles.
- Afficher la température, la vitesse du vent et les précipitations.

### 📱 Interface

- Design responsive adapté aux ordinateurs, tablettes et mobiles.
- Interface simple et intuitive.

## 🛠️ Technologies utilisées

- **HTML5** – Structure de l'application.
- **Tailwind CSS** – Mise en forme et responsive design.
- **JavaScript Vanilla (ES6+)** – Logique et interactions.
- **Open-Meteo API** – Géolocalisation et données météorologiques.
- **JSON** – Données initiales des plantes.
- **Git & GitHub** – Gestion de versions et hébergement du code.

## 🚫 Git Ignore

Le projet inclut un fichier `.gitignore` afin d'exclure les fichiers inutiles et les fichiers de configuration sensibles du suivi Git.

Contenu du fichier `.gitignore` :

```gitignore
# Dependencies
node_modules/

# Environment variables
.env
.env.*

# Build files
dist/

# Editor settings
.vscode/

# Operating system files
.DS_Store
Thumbs.db
```

## 📸 Captures d'écran

Les captures d'écran de l'application sont disponibles dans le dossier `screenshots/`.

### Tableau de bord

![Tableau de bord](screenshots/dashboard.png)

### Inventaire des plantes

![Inventaire](screenshots/inventory.png)

### Météo

![Météo](screenshots/weather.png)

### Formulaire d'ajout

![Formulaire](screenshots/plant-form.png)

## 🚀 Installation et lancement

### Prérequis

- [Node.js](https://nodejs.org/) installé.
- [Visual Studio Code](https://code.visualstudio.com/) recommandé.
- L'extension **Live Server** pour lancer le projet localement.

### Étapes

1. Cloner le dépôt GitHub :

```bash
git clone https://github.com/hindsahli/FloraDesk.git
```

2. Accéder au dossier du projet :

```bash
cd FloraDesk
```

3. Ouvrir le projet dans Visual Studio Code :

```bash
code .
```

4. Lancer le fichier `index.html` avec l'extension **Live Server**.

L'application s'ouvrira dans votre navigateur.

## 🌦️ API utilisée

FloraDesk utilise l'API publique [Open-Meteo](https://open-meteo.com/) pour récupérer les informations météorologiques.

Aucune clé API n'est nécessaire.

## 👩‍💻 Auteur

Projet réalisé dans le cadre d'un travail individuel de développement web.

---

**FloraDesk – Chaque plante, bien comptée.** 🌿
