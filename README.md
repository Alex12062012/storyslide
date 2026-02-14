# 🎲 Narrateur Visuel - Game Master Tool

Outil interactif de narration visuelle pour créer et gérer des aventures RPG en présentiel.

## 🎯 Fonctionnalités

### Configuration de Partie
- Ajout de narrateur et multiples joueurs
- Upload d'avatars personnalisés
- Profils de personnages avec notes éditables

### Système de Slides (Scènes)
- Navigation en 4 directions (haut/bas/gauche/droite)
- Ajout dynamique de salles
- Fonds personnalisables (forêt, donjon, grotte, château, boss, trésor...)
- Gestion des connexions entre salles

### Personnages et Objets
- Déplacement libre par glisser-déposer
- Redimensionnement et rotation
- Sélection multiple (Shift + clic)
- Déplacement entre slides via flèches directionnelles
- Gestion de l'ordre d'affichage (z-index)

### Bibliothèque de Templates
- **Armes** : épée, arc, bâton, hache, dague
- **Monstres** : gobelin, dragon, squelette, fantôme, démon, loup
- **Végétation** : arbre, buisson, fleur, champignon, cactus
- **Objets** : coffre, potion, livre, clé, pièce, gemme
- **Effets** : feu, foudre, magie, poison, soin
- **Divers** : torche, bouclier, porte, drapeau, tente

### Fonctionnalités Additionnelles
- **Zones de texte** : Ajout de texte libre (PV, notes, descriptions)
- **Roue du Hasard** : Jet de dés configurable (min-max)
- **Panneau Personnages** : Vue d'ensemble avec notes éditables
- **Sauvegarde/Chargement** : Export/import de parties en JSON

### Raccourcis Clavier
- `Delete` : Supprimer les éléments sélectionnés
- `Escape` : Désélectionner tout
- `Ctrl/Cmd + A` : Tout sélectionner
- `Shift + Clic` : Sélection multiple

### Menu Contextuel (Clic droit)
- Dupliquer
- Premier plan / Arrière plan
- Supprimer

## 🚀 Installation Locale

```bash
# Cloner le projet
git clone <your-repo-url>
cd narrative-game-master

# Installer les dépendances
npm install

# Lancer le serveur
npm start

# Ouvrir dans le navigateur
http://localhost:3000
```

## 📦 Déploiement sur Render

### Méthode 1 : Via Dashboard Render

1. Créer un compte sur [Render](https://render.com)
2. Cliquer sur "New +" → "Web Service"
3. Connecter votre dépôt GitHub/GitLab
4. Configuration :
   - **Name** : `narrateur-visuel` (ou votre choix)
   - **Environment** : `Node`
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - **Instance Type** : `Free`
5. Cliquer sur "Create Web Service"
6. Attendre le déploiement (5-10 minutes)
7. Accéder à votre app via l'URL fournie

### Méthode 2 : Via render.yaml

Créer un fichier `render.yaml` à la racine :

```yaml
services:
  - type: web
    name: narrateur-visuel
    env: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
```

Puis push vers votre dépôt. Render détectera automatiquement la configuration.

## 🎨 Style et Design

- **Aesthetic** : Vintage RPG avec parchemin ancien et interface moderne
- **Fonts** : 
  - Cinzel (titres, headers)
  - Crimson Text (texte principal)
- **Palette** :
  - Parchemin : `#f4efe4`, `#e8dcc8`
  - Encre : `#2a1810`, `#5c4033`
  - Accents : Or `#d4af37`, Rouge `#8b2e2e`

## 🛠️ Technologies

- **Frontend** : HTML5, CSS3 (vanilla), JavaScript (ES6+)
- **Backend** : Node.js + Express
- **Déploiement** : Render (ou autre plateforme Node.js)

## 📝 Utilisation

1. **Créer une partie**
   - Entrer le nom du narrateur
   - Ajouter les joueurs avec leurs avatars
   - Cliquer sur "Commencer l'aventure"

2. **Gérer les scènes**
   - Naviguer avec les flèches directionnelles
   - Ajouter des salles dans n'importe quelle direction
   - Changer le fond de la scène actuelle

3. **Placer des éléments**
   - Glisser-déposer des templates depuis la bibliothèque
   - Déplacer les personnages avec la souris
   - Ajouter du texte pour des notes

4. **Déplacer entre scènes**
   - Sélectionner personnages/objets
   - Appuyer sur les flèches de navigation
   - Les éléments sélectionnés se déplacent vers la scène adjacente

5. **Sauvegarder**
   - Cliquer sur 💾 pour exporter
   - Cliquer sur 📂 pour importer une sauvegarde

## 🎯 Cas d'Usage

- Parties de D&D, Pathfinder, ou autres RPG de table
- Sessions de jeu en présentiel avec écran partagé
- Streaming de parties RPG
- Storytelling visuel collaboratif
- Création de scénarios et maps

## 🔄 Améliorations Futures

- [ ] Upload d'images personnalisées pour templates
- [ ] Bibliothèque d'images générées par IA
- [ ] Mode multi-joueurs en ligne
- [ ] Animations de transition entre slides
- [ ] Système de fog of war
- [ ] Grille hexagonale ou carrée optionnelle
- [ ] Sons d'ambiance
- [ ] Templates d'aventures prédéfinies

## 📄 Licence

MIT

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

---

**Bon jeu ! 🎲✨**
