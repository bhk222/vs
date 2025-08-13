# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],

    # PWA Age Calculator

    Cette application PWA calcule votre âge et affiche des statistiques amusantes comme le nombre de battements de cœur, de respirations, etc. depuis votre naissance.

    ## Démarrage

    ```bash
    npm run dev
    ```

    ## Fonctionnalités prévues
    - Calcul de l'âge précis
    - Nombre de battements de cœur depuis la naissance
    - Nombre de respirations
    - Autres statistiques amusantes
    - Installation en tant que PWA

    ## À venir
    - Personnalisation des statistiques
    - Ajout d'autres métriques
```
