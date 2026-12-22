![MFPP Mutuelle Manager — Présentation du site public et du back office](assets/mfpp-presentation.png)

<sub>Illustration de présentation : interfaces et chiffres de démonstration, sans données réelles.</sub>

# MFPP Mutuelle Manager

Plugin WordPress de gestion administrative, financière et médicale de la **Mutuelle Famille, Protection et Progrès (MFPP)**.

Développé par Enabel.

## Version de référence

**4.3.5** (archive historique du 18 décembre 2026).

- WordPress 6.0 ou supérieur ; PHP 7.4 ou supérieur, selon l'en-tête du plugin.
- Téléchargez le ZIP installable depuis les [publications GitHub](https://github.com/andymub/mfpp_Enabel/releases), lorsqu'il y est disponible.
- Le code se trouve dans [mfpp-mutuelle-manager/](mfpp-mutuelle-manager/).

## Fonctionnalités principales

- Gestion des adhérents, ménages et ayants droit.
- Saisie des cotisations et suivi financier en CDF et USD.
- Gestion des affiliations, des structures sanitaires et des tickets de prise en charge médicale.
- Tableaux de bord, statistiques, rapports et journal d'activité.
- Formulaire de préinscription publique WordPress.

## Installation

1. Sauvegarder WordPress et sa base de données ; essayer la mise à jour sur un site de test.
2. Dans WordPress : **Extensions → Ajouter une extension → Téléverser une extension**.
3. Choisir le ZIP contenant le dossier `mfpp-mutuelle-manager/`, installer, remplacer la version existante si demandé, puis activer si nécessaire.
4. Contrôler le menu MFPP Mutuelle et la compatibilité du schéma SQL avant l'usage.

Le fichier [readme.txt](mfpp-mutuelle-manager/readme.txt) contient les notes historiques du plugin. Ne pas désinstaller l'extension pour effectuer une mise à jour.

## Versions et développement

- `main` : version de référence et documentation de dépôt.
- `develop` : branche réservée aux prochaines évolutions.
- [CHANGELOG.md](CHANGELOG.md) : historique technique des 53 versions.
- [docs/versions.tsv](docs/versions.tsv) : correspondance version, commit source et SHA-256 de l'archive originale.

Les commits historiques sont des instantanés importés à partir des ZIP disponibles ; leur date Git est celle de l'import. Les ZIP produits à partir des commits préservent le contenu du plugin, mais leur compression et leurs métadonnées peuvent différer des archives d'origine.

## Remarques de sécurité et de diffusion

Les versions antérieures sont conservées à des fins de traçabilité et ne sont pas recommandées en production. Une vérification syntaxique n'est pas un audit de sécurité ni un test sur un WordPress réel. Ne jamais versionner une base de données, des informations réelles sur les adhérents, des dossiers patients ou des secrets de connexion.

Le dépôt est public ; les conditions de réutilisation et de redistribution doivent être confirmées par les titulaires des droits. Aucune licence spécifique n'est ajoutée par cet import.
