# EVS Services Backend

## Déploiement sur Render

### 1. Créer un nouveau Web Service sur Render

1. Connectez-vous à [Render](https://render.com)
2. Cliquez sur "New" > "Web Service"
3. Connectez votre repository GitHub ou uploadez les fichiers

### 2. Configuration du Service

- **Name**: `evs-services-api`
- **Runtime**: `Python 3`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`

### 3. Variables d'Environnement

Ajoutez ces variables dans l'onglet "Environment" de Render:

| Variable | Description | Exemple |
|----------|-------------|---------|
| `MONGO_URL` ou `MONGODB_URI` | URL de connexion MongoDB Atlas | `mongodb+srv://user:pass@cluster.mongodb.net/` |
| `DB_NAME` | Nom de la base de données | `evs_services` |
| `JWT_SECRET` | Clé secrète pour les tokens JWT | `votre-cle-secrete-longue-et-complexe` |
| `CORS_ORIGINS` | Origines autorisées (URL du frontend) | `https://votre-frontend.com,https://www.votre-frontend.com` |

### 4. Base de données MongoDB

Vous pouvez utiliser [MongoDB Atlas](https://www.mongodb.com/atlas) (gratuit) :

1. Créez un compte sur MongoDB Atlas
2. Créez un cluster gratuit (M0)
3. Créez un utilisateur de base de données
4. Ajoutez `0.0.0.0/0` aux IP autorisées
5. Copiez l'URI de connexion

### 5. Endpoints API

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/` | Health check |
| GET | `/api/health` | Status de l'API |
| POST | `/api/contact` | Soumettre un formulaire de contact |
| POST | `/api/auth/register` | Inscription |
| POST | `/api/auth/login` | Connexion |
| GET | `/api/auth/me` | Profil utilisateur |
| GET/POST | `/api/documents` | Liste/Création documents |
| GET/DELETE | `/api/documents/{id}` | Détail/Suppression document |
| GET/POST | `/api/photos` | Liste/Création photos |
| DELETE | `/api/photos/{id}` | Suppression photo |

### 6. Configuration du Frontend

Après déploiement, mettez à jour la variable `REACT_APP_BACKEND_URL` de votre frontend avec l'URL Render :

```
REACT_APP_BACKEND_URL=https://evs-services-api.onrender.com
```
