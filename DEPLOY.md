# 🚀 Guide de Déploiement Rapide sur Render

## Étapes de Déploiement

### 1. Préparer le Code

Votre projet est maintenant prêt ! Structure des fichiers :

```
narrative-game-master/
├── public/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── assets/
├── server.js
├── package.json
├── render.yaml
├── .gitignore
└── README.md
```

### 2. Créer un Dépôt Git

```bash
cd narrative-game-master
git init
git add .
git commit -m "Initial commit - Narrateur Visuel"
```

### 3. Pousser vers GitHub

```bash
# Créer un nouveau dépôt sur GitHub (ne pas initialiser avec README)
git remote add origin https://github.com/votre-username/narrateur-visuel.git
git branch -M main
git push -u origin main
```

### 4. Déployer sur Render

#### Option A : Déploiement Automatique (Recommandé)

1. Aller sur [render.com](https://render.com)
2. Créer un compte / Se connecter
3. Cliquer sur **"New +"** → **"Web Service"**
4. Connecter votre compte GitHub
5. Sélectionner le dépôt `narrateur-visuel`
6. Render détectera automatiquement le `render.yaml`
7. Cliquer sur **"Apply"**
8. Attendre 5-10 minutes ⏳
9. ✅ Votre app est en ligne !

#### Option B : Configuration Manuelle

Si le render.yaml n'est pas détecté :

1. **Name** : `narrateur-visuel`
2. **Environment** : `Node`
3. **Region** : Choisir le plus proche
4. **Branch** : `main`
5. **Build Command** : `npm install`
6. **Start Command** : `npm start`
7. **Instance Type** : `Free`
8. Cliquer sur **"Create Web Service"**

### 5. Accéder à Votre Application

Une fois le déploiement terminé :
- Render vous fournira une URL : `https://narrateur-visuel.onrender.com`
- L'application sera accessible 24/7 (avec limitation du plan gratuit)

## ⚠️ Notes Importantes

### Plan Gratuit Render
- L'app "s'endort" après 15 min d'inactivité
- Premier chargement après sommeil : ~30-60 secondes
- Parfait pour des sessions de jeu en présentiel
- Pas de limite de durée d'utilisation une fois active

### Améliorations Futures
Pour éviter le sommeil, vous pouvez :
- Passer au plan payant ($7/mois)
- Utiliser un service de ping (UptimeRobot)

## 🔧 Dépannage

### L'app ne démarre pas
- Vérifier les logs dans le dashboard Render
- S'assurer que `package.json` est bien présent
- Vérifier que le port est bien configuré : `process.env.PORT`

### Erreur de build
```bash
# Localement, tester :
npm install
npm start
```

### Modifier l'app après déploiement
```bash
# Faire vos modifications
git add .
git commit -m "Description des changements"
git push

# Render redéploiera automatiquement
```

## 📊 Monitoring

Dans le dashboard Render, vous pouvez :
- Voir les logs en temps réel
- Monitorer l'utilisation CPU/RAM
- Voir le nombre de requêtes
- Forcer un redéploiement manuel

## 🎉 C'est Tout !

Votre outil de narration visuelle est maintenant en ligne et prêt à l'emploi !

Partagez l'URL avec vos joueurs et bon jeu ! 🎲✨
