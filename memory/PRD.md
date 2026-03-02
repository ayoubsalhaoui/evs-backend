# EVS Services - Document de Référence Produit (PRD)

## Informations Générales
- **Nom du projet**: EVS Services - Site de Nettoyage Professionnel
- **Date de création**: 2 Mars 2026
- **Dernière mise à jour**: 2 Mars 2026
- **Version**: 1.0.0

## Problème Initial
L'utilisateur avait un site existant (evsservices.fr) qui ne faisait pas assez moderne et professionnel. Il souhaitait une refonte complète avec:
- Design élégant et minimaliste
- Responsive (desktop et mobile)
- Pages séparées avec contenu enrichi
- Un extranet client pour documents et photos des passages

## Choix Utilisateur
1. **Style visuel**: Élégant & minimaliste (épuré, beaucoup d'espace blanc, très corporate)
2. **Palette de couleurs**: Conserver les couleurs actuelles (bleu/violet) mais moderniser
3. **Fonctionnalités**: Extranet client complet
4. **Formulaire de contact**: Fonctionnel

## Architecture Technique

### Frontend (React)
- **Framework**: React 19 avec React Router
- **Styling**: Tailwind CSS + Custom CSS
- **UI Components**: Radix UI, Lucide Icons
- **État**: Context API pour l'authentification

### Backend (FastAPI)
- **Framework**: FastAPI avec Python 3.11
- **Base de données**: MongoDB (Motor async driver)
- **Authentification**: JWT (PyJWT, bcrypt)
- **API**: RESTful avec préfixe /api

### Pages Publiques
1. **Accueil** (`/`) - Hero, stats, secteurs preview, valeurs, témoignages
2. **Secteurs** (`/secteurs`) - 6 secteurs détaillés avec images
3. **Services** (`/services`) - Services principaux et associés
4. **À propos** (`/a-propos`) - Histoire, valeurs, équipe
5. **Contact** (`/contact`) - Formulaire de devis, coordonnées

### Extranet Client
1. **Login/Inscription** (`/extranet/login`) - Authentification JWT
2. **Dashboard** (`/extranet`) - Tableau de bord avec stats
3. **Documents** (`/extranet/documents`) - Gestion contrats, devis, factures
4. **Photos** (`/extranet/photos`) - Galerie des interventions
5. **Compte** (`/extranet/compte`) - Profil utilisateur

## Endpoints API

### Publics
- `GET /api/` - Root
- `GET /api/health` - Health check
- `POST /api/contact` - Soumission formulaire contact

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur connecté

### Protégés (JWT requis)
- `GET/POST /api/documents` - Liste/création documents
- `GET/DELETE /api/documents/{id}` - Détail/suppression document
- `GET/POST /api/photos` - Liste/création photos
- `GET /api/photos/{id}/image` - Image de la photo
- `DELETE /api/photos/{id}` - Suppression photo

## Ce qui a été implémenté ✅
- [x] Design moderne et élégant avec typographie Manrope/Inter
- [x] Responsive design (desktop + mobile)
- [x] Navigation avec menu mobile
- [x] 5 pages publiques complètes avec contenu enrichi
- [x] Extranet client avec authentification JWT
- [x] Gestion des documents (upload, download, delete)
- [x] Galerie photos des passages
- [x] Formulaire de contact fonctionnel
- [x] Animations et micro-interactions
- [x] API backend complète avec MongoDB

## Résultats des Tests
- Backend: 95%
- Frontend: 100%
- Mobile: 100%
- Intégration: 100%

## Backlog / Améliorations Futures
### P0 (Critique)
- Aucun

### P1 (Important)
- [ ] Notifications email lors de soumission du formulaire de contact
- [ ] Upload de documents par l'administrateur pour les clients
- [ ] Tableau de bord admin pour gérer les clients

### P2 (Nice to have)
- [ ] Historique des interventions avec calendrier
- [ ] Chat en direct avec le support
- [ ] Système de tickets pour demandes de service
- [ ] Intégration Google Analytics
- [ ] SEO avancé avec meta tags dynamiques

## Notes Techniques
- Les images sont stockées en base64 dans MongoDB (acceptable pour volume modéré)
- JWT expire après 24h
- Le formulaire de contact stocke les demandes en base de données
- Hot reload activé pour frontend et backend
