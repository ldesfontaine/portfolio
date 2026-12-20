---
title: "Homelab : tout raser, garder l'essentiel"
excerpt: "Le homelab a été reconstruit de zéro autour d'une idée simple : un accès d'administration 100 % privé par WireGuard, un pare-feu dédié et le moins de briques possible."
publishedAt: 2026-12-20
readingTime: 3
tags: [OPNsense, Proxmox, WireGuard, ZFS]
themes: [homelab]
---

## Ce qui a changé

La version précédente reposait sur un VPS frontal, des tunnels sortants et une pile de services exposés. J'ai tout rasé. Le VPS est abandonné, il n'y a plus de tunnel Cloudflare ni de service publié depuis la maison.

Ce qui reste est volontairement minimaliste : un pare-feu, un hyperviseur, un VPN. Chaque brique ajoutée devra justifier sa place.

## L'accès : privé, par WireGuard uniquement

Rien n'est publié sur Internet. L'administration passe exclusivement par un VPN WireGuard terminé sur le pare-feu. C'est le seul point d'entrée depuis l'extérieur ; sans clé de pair valide, il ne répond pas.

Un port physique de secours sur le pare-feu, hors de la segmentation, garde un accès local complet si une règle ou le VPN casse.

## Le réseau : OPNsense sur son propre matériel

OPNsense tourne en bare-metal sur un mini-PC dédié, séparé de l'hyperviseur. Si Proxmox tombe, le réseau et l'accès de diagnostic restent debout.

Le réseau est découpé en zones : administration, postes, services, lab et DMZ. La zone services ne peut pas joindre l'administration. Le lab et la DMZ n'ont accès qu'à Internet.

Côté visibilité, le résolveur DNS bloque les domaines malveillants connus via des listes de blocage, et NetFlow garde une trace des flux.

## L'hyperviseur : Proxmox sur ZFS

Proxmox VE tourne sur un second mini-PC, avec un stockage ZFS. L'accès est restreint à un compte, par clé SSH uniquement. Les VM partent d'un modèle Debian 13 cloud. Pour l'instant, une seule VM de travail tourne, dans la zone services, sans autre droit que la sortie vers Internet.

## En pause, volontairement

Pas de cluster Kubernetes, pas d'autres VM, pas de serveur de sauvegarde dédié pour le moment. Le code vit sur GitHub et mes notes sont synchronisées entre deux machines. C'est une limite assumée : il n'y a pas encore de vraie stratégie de sauvegarde 3-2-1.

## La suite

La prochaine étape est la visibilité sur ce qui arrive de l'extérieur : un IDS passif (Suricata) sur OPNsense, pour voir les tentatives sans bloquer à l'aveugle.
