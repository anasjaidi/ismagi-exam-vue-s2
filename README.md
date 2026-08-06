# Gestionnaire de Contacts (CRUD) — Vue.js

Application web monopage (SPA) permettant de gérer une liste de contacts (Créer, Lire, Mettre à jour, Supprimer), construite avec **Vue 3** (Composition API + `<script setup>`), **Axios** et **json-server** comme API RESTful simulée.

## Structure du projet

```
vue-contacts-crud/
├── db.json                     # Base de données simulée pour json-server
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.js
│   ├── App.vue                 # Composant racine — gère l'état global (contacts, loading, erreurs)
│   ├── style.css
│   ├── components/
│   │   ├── ContactForm.vue     # Formulaire d'ajout / modification, avec validation
│   │   ├── ContactList.vue     # Liste des contacts (états: chargement / vide / erreur)
│   │   └── ContactItem.vue     # Une ligne de contact (boutons Modifier / Supprimer)
│   └── services/
│       └── api.js              # Wrapper Axios pour les appels à l'API (GET/POST/PUT/DELETE)
```

## Installation

```bash
npm install
```

## Lancer le projet (2 terminaux nécessaires)

**Terminal 1 — l'API (json-server)**
```bash
npm run server
```
Cela démarre json-server sur `http://localhost:3001`, en lisant/écrivant dans `db.json`.

**Terminal 2 — l'application Vue**
```bash
npm run dev
```
Cela démarre l'app sur `http://localhost:5173`.

Ouvrez `http://localhost:5173` dans votre navigateur.

## Fonctionnalités implémentées

- **Read** : chargement des contacts au `onMounted`, état de chargement, message si liste vide ou erreur réseau.
- **Create** : formulaire avec validation (champs requis + format email), envoi `POST /contacts`, mise à jour de la liste sans rechargement, reset du formulaire, toast de succès.
- **Update** : bouton "Modifier" pré-remplit le formulaire, envoi `PUT /contacts/:id`, mise à jour en place dans la liste, bouton "Annuler".
- **Delete** : bouton "Supprimer" ouvre une modale de confirmation, envoi `DELETE /contacts/:id`, retrait de la liste.
- Props/emits entre composants, état centralisé dans `App.vue`, async/await pour tous les appels API.

