---
title: "Kagu : superviser ses machines, n'agir que par gestes signés"
excerpt: "Une supervision auto-hébergée qui déclare ce qui doit tourner, le compare à ce qui tourne, et n'agit que par des gestes nommés, signés et journalisés."
publishedAt: 2026-12-20
readingTime: 4
tags: [Go, SQLite, Ed25519, Linux, Apache 2.0]
themes: [kagu]
repository: https://github.com/ldesfontaine/kagu
---

## Ce que c'est

Kagu est une supervision auto-hébergée pour des machines Linux. Elle **déclare** ce qui doit tourner, le **compare** à ce qui tourne réellement, et propose quelques **gestes** nommés depuis l'interface. Le tout tient dans un seul binaire Go, avec SQLite et l'interface web embarqués.

Elle suit les machines (processeur, mémoire, disques, réseau toutes les 10 s), leurs conteneurs Docker, des sondes HTTP/TCP et leurs certificats, des tâches planifiées par ping, et les mises à jour d'images disponibles. Les alertes partent en webhook signé, par e-mail ou dans un salon Matrix.

## Deux rôles : `serve` et `agent`

`kagu serve` tourne sur la machine Kagu : interface, API et base. Il n'observe rien et n'agit sur aucune machine lui-même : il signe des ordres.

`kagu agent` tourne sur chaque machine, y compris la machine Kagu. Il s'enrôle une fois avec un jeton à usage unique, puis tient un flux HTTPS **sortant** vers le serveur, avec une clé Ed25519. Aucune connexion entrante n'est nécessaire. Un reverse proxy termine TLS devant `serve`.

## Ce qu'il ne fait pas

La limite compte autant que la fonction :

- aucun shell ni commande libre : un agent n'exécute que des ordres signés, un par geste, et seulement ceux que ses droits autorisent ;
- ces droits sont cochés à l'installation de chaque agent ; hors observation, rien n'est coché d'office ;
- Docker est lu en lecture seule, sauf pour déployer un service déclaré, dont le fichier Compose est généré, jamais saisi ;
- Kagu ne déclare rien tout seul : un conteneur inconnu s'affiche « non déclaré » ;
- chaque geste qui écrit et chaque ordre sont journalisés.

## Où en est le projet

Kagu est en pré-version `v0.0.1`. Il fonctionne sous Linux uniquement, car l'agent lit `/proc`. Il est vérifié sur amd64 ; arm64 se compile, mais n'a pas encore été testé sur une vraie machine. Aucune version signée n'est encore publiée.

Le code est sous licence Apache 2.0. Le README du dépôt détaille, fonction par fonction, ce que Kagu fait et ce qu'il ne fait pas.
