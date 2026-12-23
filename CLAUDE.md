# Une soirée au Châtelet : règles de travail
Point and click pixel art, moteur et graphismes V2 de Day in the Life (pas de V1). Sources dans `src/`, assemblage `python3 build.py`, tests `sh tester.sh` (`--captures` pour les images).
- `moteur/dessin.js` : outils et caches (`sprite`, `fond`). `moteur/persos.js` : `FICHES`, `drawProfil` (marche), `drawDos`, `drawBuste`.
- `scenes/salle.js` : `arrivee` (allée) et `vue` ; `scenes/places.js` : contrechamp ; `scenes/place.js` : ouverture.
- Publication claude.ai : `dist/chatelet.html`. Coder seulement l'histoire décrite par Yvan ; noter dans `docs/CARNET.md`.
- Mot de passe du site : secret GitHub `MOT_DE_PASSE`, `tools/chiffrer.py` chiffre la page. Ne jamais écrire le mot de passe dans le dépôt. Test : `sh tester.sh mdp`.
- Groupes de tests : `mdp`, `fin` (mini-jeu et rue), `parcours`.
