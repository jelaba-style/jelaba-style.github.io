# Site de présentation Jelaba

Site statique, sans étape de construction. GitHub Pages sert le dossier tel quel.

- Textes : `index.html`
- Adresse de contact : `js/config.js`
- Couleurs et mise en page : `css/site.css`
- Voir en local : `python3 -m http.server` puis http://localhost:8000

## Changer l'orthographe du nom

    grep -rl Jelaba --include=*.html --include=*.md . | xargs sed -i 's/Jelaba/Jalaba/g'

## Polices

Reem Kufi et Albert Sans, hébergées ici, sous licence SIL OFL 1.1 (voir `fonts/`).
