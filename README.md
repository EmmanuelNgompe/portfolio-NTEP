# Projet : portfolio de NGOMPE Emmanuel (ingenieur logogiciel IGL3)

## Stack
- React + Vite, React Router, CSS pur (un fichier .css par composant)
- Pas de Tailwind, pas de bibliothèque UI

## Structure
- Composants : src/component/ (accueil.jsx, about.jsx, menu.jsx, offres.jsx, project.jsx)
- Styles : src/style/ (même nom que le composant)
- Routes : src/routes/routes.jsx
- Maquettes de référence : dossier /Maquettes (Home, About, Offers, project, Menu, Loading)

## Design
- Variables CSS globales dans src/style/global.css
- Couleurs : bleu profond #00457c, blanc cassé #fdfdff, ardoise #3e4b5e, gris #878e98, gris clair #aeb5bc, fond sombre #030712, bleu d'accent #0a78d1 (à ajuster d'après Figma)
- Typographie : Outfit (texte) et Space Grotesk (menu, boutons), graisses Light/Regular, jamais Bold
- Gros titres 48-72px, beaucoup d'espace blanc

## Règles
- Textes en anglais, site responsive (mobile d'abord)
- HTML sémantique, attributs alt, aria-label sur les boutons-icônes
- Animations légères, respecter prefers-reduced-motion

## Contacts
- WhatsApp : https://wa.me/237658476252?text=Bonjour%20Emmanuel
- Instagram : https://www.instagram.com/godsonfdd/
- GitHub : https://github.com/emmanuelngompe
- LinkedIn : https://www.linkedin.com/in/emmanuel-ngompe/
- Objectif : trouver des clients, présenter mes projets, être contacté facilement

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.