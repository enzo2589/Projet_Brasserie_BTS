# Projet E6 - Brasserie Terroir et Savoirs

Frontend React realise pour le contexte E6 (gestion des stocks), en s'appuyant sur le backend Dart deja fourni.

## Fonctionnalites realisees

- Interface web professionnelle en React + TypeScript.
- Authentification admin cote frontend (session locale).
- Tableau de bord avec indicateurs (stocks, types, formats).
- Gestion des stocks de produits (creation + suppression).
- Gestion des types de produits (creation, consultation, modification, suppression).
- Gestion des formats de produits (creation, consultation, modification, suppression).
- Integration des ressources visuelles et contenus de la brasserie (logo + photos produits + textes descriptifs issus des donnees backend).

## Arborescence utile

- Backend API Dart : `dart_apirest`
- Frontend React : `brasserie-frontend`
- Ressources images/textes : `Ressources Brasserie TampS-20260330`

## Prerequis

- Node.js 18+ (recommande: 20+)
- Dart SDK

## Lancer le backend (API)

Depuis `dart_apirest` :

```bash
dart pub get
dart run bin/server.dart
```

API disponible sur `http://localhost:8080`.

## Lancer le frontend React

Depuis `brasserie-frontend` :

```bash
npm install
npm run dev
```

Frontend disponible sur `http://localhost:5173`.

## Identifiants admin (frontend)

- Login : `admin`
- Mot de passe : `bts_sio_2025`

## Endpoints utilises par le frontend

- `GET /beers`
- `POST /beers`
- `DELETE /beers/:id`
- `GET /types`
- `POST /types`
- `PUT /types/:id`
- `DELETE /types/:id`
- `GET /formats`
- `POST /formats`
- `PUT /formats/:id`
- `DELETE /formats/:id`

## Ce qui a ete fait concretement

- Creation d'un nouveau projet React `brasserie-frontend`.
- Connexion du frontend aux routes REST du backend Dart.
- Construction des ecrans:
  - connexion admin,
  - vue stocks,
  - vue types,
  - vue formats.
- Ajout d'une UI responsive et coherente pour une presentation BTS SIO.
- Copie des images fournies dans `brasserie-frontend/public/assets`.
- Refactorisation du frontend en infrastructure propre (dossiers `api/`, `auth/`, `pages/`, `components/`, `domain/`) pour faciliter la comprehension.

## Correctif applique (30/03/2026)

- Ajout d'un middleware CORS dans `dart_apirest/bin/server.dart`.
- Gestion des requetes `OPTIONS` pour le preflight navigateur.
- Ajout automatique des en-tetes:
  - `Access-Control-Allow-Origin: *`
  - `Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS`
  - `Access-Control-Allow-Headers: Origin, Content-Type, Accept, Authorization`
- Ajout d'une confirmation utilisateur avant suppression d'un element (stock, type, format) dans le frontend.
- Restauration automatique des types et formats par defaut au demarrage backend (inclut `Bière Blonde`).

## Depannage

Si le frontend affiche `Failed to fetch` alors que le backend repond en console:

1. Arreter le backend (`Ctrl + C`).
2. Relancer `dart run bin/server.dart`.
3. Recharger la page frontend (F5).

Le probleme venait du CORS: le navigateur bloquait la lecture de la reponse API.

## Export de la BDD vers Looping

Technique conseillee:

1. Ouvrir Looping.
2. Creer un nouveau modele logique.
3. Importer le script SQL ci-dessous (menu d'import SQL de Looping).
4. Verifier les relations:
   - `beer_stock.idType` -> `beer_type.id`
   - `beer_stock.idFormat` -> `beer_format.id`
5. Generer ensuite le MCD/MLD pour le dossier BTS.

Script SQL (schema conforme au backend Dart):

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS beer_type (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  libelle TEXT NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS beer_format (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  libelle TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS beer_stock (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  idFormat INTEGER NOT NULL,
  idType INTEGER NOT NULL,
  quantite INTEGER,
  FOREIGN KEY (idFormat) REFERENCES beer_format (id),
  FOREIGN KEY (idType) REFERENCES beer_type (id)
);
```

