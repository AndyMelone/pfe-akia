#!/bin/bash

echo "🚀 Déploiement en cours..."

echo "🛑 Arrêt des conteneurs existants..."
docker compose down -v

echo "🧹 Nettoyage des conteneurs et images..."
docker container prune -f
docker image prune -af

echo "🚀 Redémarrage des conteneurs..."
docker compose up -d --build

sleep 5

echo "✅ Statut des conteneurs :"
docker compose ps

echo "🎉 Déploiement terminé !"
