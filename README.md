# Eliott Dionnet

### 👉 Le site est ici : **[eliottdionnet.github.io](https://eliottdionnet.github.io/)**

Ce dépôt ne contient que le code source du site. Pour le consulter, suivez plutôt ces liens :

| | |
|---|---|
| [Accueil](https://eliottdionnet.github.io/) | Tous les projets, classés par thème |
| [Portfolio](https://eliottdionnet.github.io/portfolio/) | Parcours, projets et expériences |
| [Contraste en IRM](https://eliottdionnet.github.io/irm/) | Livre interactif |
| [Diffusion restreinte](https://eliottdionnet.github.io/diffusion/) | Livre interactif bilingue |
| [CV](https://eliottdionnet.github.io/accueil/cv-eliott-dionnet.pdf) | PDF |

## À propos du dépôt

Site statique servi par GitHub Pages, sans étape de compilation.

- `index.html` : page d'accueil
- `portfolio/` : portfolio
- `accueil/` : feuilles de style, script des particules, images, rapports PDF et CV
- `rapports/` : sources LaTeX des rapports robot, quantique et SLIC (`latexmk -pdf rapport-*.tex`)
- `irm/` : livre *Contraste en IRM* (compilé avec MyST)
- `diffusion/` : livre *La diffusion restreinte en IRM* (compilé avec MyST, `BASE_URL=/diffusion myst build --html`)

AbstractViz est hébergé à part, sur Cloudflare Workers : https://abstractviz.eliott-dionnet.workers.dev/ (dépôt privé `abstractviz`), car son analyse d'œuvre passe par un serveur.
