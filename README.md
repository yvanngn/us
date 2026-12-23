# Une soirée au Châtelet
Point and click en pixel art. Yvan et son ami Bogdan vont au théâtre du Châtelet. Tout est dessiné par le code, musiques et bruitages compris.

- `sh tester.sh` assemble puis teste (`fin` ou `parcours` pour une seule partie, `--captures` pour les images).
- `python3 build.py` produit `dist/index.html` (site) et `dist/chatelet.html` (claude.ai).
- Règles : `CLAUDE.md`. Histoire et questions : `docs/CARNET.md`.

## Déploiement sur zedtk.com/us
Chaque push sur `main` lance les tests, puis copie le jeu dans `/var/www/zedtk/us/`.

À faire une seule fois :
1. Dans GitHub, dépôt `us` > Settings > Secrets and variables > Actions, ajouter `VPS_HOST` et `VPS_SSH_KEY`, avec les mêmes valeurs que pour `farmwest`, et `MOT_DE_PASSE`, le mot de passe du jeu (jamais écrit dans le dépôt). Accents et majuscules ne comptent pas quand on le tape.
2. Si la création du dossier est refusée, sur le VPS :
   `sudo mkdir -p /var/www/zedtk/us && sudo chown deploy: /var/www/zedtk/us`
3. Actions > Tests et déploiement > Run workflow.
