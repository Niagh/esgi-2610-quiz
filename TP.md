# TP Docker Compose

Depuis la racine du dépôt, avec Docker Compose installé, lancer ces commandes.

```sh
docker compose up -d --build
docker ps
docker network ls
docker compose logs api
curl http://localhost:3000/
```

La réponse attendue après démarrage est « Hello Jim! ». Le mot de passe par défaut est réservé au développement local.

## Question 4

Docker Compose construit et démarre les services décrits dans le fichier YAML et gère leurs réseaux et leurs volumes.

Le réseau personnalisé est facultatif. Compose crée par défaut un réseau partagé où l’API peut joindre PostgreSQL par le nom du service `db`.

## Vérifications

Modifier le message dans `api/src/index.ts`, enregistrer et actualiser la page après le redémarrage de nodemon. Le montage du dossier source permet ce rechargement.

Pour vérifier la persistance, créer une donnée via l’API, lancer `docker compose down` puis `docker compose up -d` et relire la donnée. Le volume pgdata est conservé. L’option -v de down le supprimerait.

Le healthcheck vérifie que PostgreSQL accepte les connexions TCP avant le démarrage de l’API.
