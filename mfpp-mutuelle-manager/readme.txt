MFPP Mutuelle Manager — Version 4.3.5
=====================================
Installation:
- Sauvegarder WordPress et sa base avant installation.
- Admin WordPress > Extensions > Ajouter > Téléverser une extension.
- Installer mfpp-mutuelle-manager.zip puis activer.
- Menu MFPP Mutuelle (visible aux administrateurs et au rôle Gestionnaire MFPP).

Shortcodes:
- [mfpp_statistiques] : indicateurs agrégés (total adhérents, femmes, hommes, actifs, ayants droit), sans données identifiantes.
- [mfpp_preinscription] : formulaire public de préinscription sans création de compte WordPress.

Inclus:
- Fiche adhérent basée sur les champs du contrat décrits par l'utilisateur: identité, naissance, nationalité, sexe,
  profession, état civil, pièce identité, coordonnées, personne de contact, adresse, type/catégorie adhésion,
  ménage, bouquet, province, ville, dates, statut, cotisation et devise.
- 26 provinces DRC (liste déroulante). Villes sélectionnées selon province pour le formulaire admin (liste d'exemples).
- Ayants droit (conjoint/enfant/parent/autre), avec informations individuelles.
- Paiements et cotisations (CDF/USD, cash/bank/mobile money, référence, période, type).
- Dashboard KPI, hommes/femmes, actifs, préinscriptions en attente, ayants droit, encaissements par devise,
  distribution géographique visuelle.
- Registre, mise à jour de statut, exports CSV (adhérents, ayants droit, paiements).
- Role/capability de gestion dédiée, nonce, validation, sanitisation, escaping.

Limites de portée (à ne pas confondre avec fonctions déjà réalisées):
- Le mapping des villes est une liste d'exemples de grandes villes/centres et ne constitue pas un référentiel exhaustif
  des villes et territoires de RDC; champ ville peut nécessiter évolution.
- Les options de bouquet sont pour l'instant saisies comme texte, les tarifs et règles du flyer (180.000 FC tranche,
  3.000 FC droit adhésion, 5.000 FC carte, délai de 3 mois) ne sont pas automatisés/configurables en catalogue.
- Pas encore carte imprimable/QR, gestion de sinistres/prestations médicales, remboursement, règles d'éligibilité,
  échéancier automatique/arriérés calculés, multi-sites, journal d'audit, ni reporting avancé temporel.
- Version prototype à tester en staging, pas audit sécurité ni garantie de compatibilité hébergement.
- Ne pas entrer des données de santé réelles dans le prototype. Sauvegardez, HTTPS et contrôlez les accès.

3.1.0 : espace Direction médicale à onglets, thème médical, bannière locale. Aucune migration supplémentaire.
3.3.1 : contrôle explicite des inscriptions publiques, villes dépendantes de la province et paramètres de couverture en lecture seule.

= 3.8.0 =
Restrictions par rôle, consultation des bénéficiaires et rapports filtrés.

= 3.8.1 =
* Affichage du rôle et du nom du compte connecté dans la bannière principale.

= 3.8.2 =
Notifications visuelles des opérations métier.

= 3.9.0 =
* Alertes visuelles pour les structures sanitaires inactives.

= 4.3.3 =
* Correction du formulaire de création et de modification des tickets médicaux : URL AJAX explicite, sans collision avec le champ action.
* Réponses AJAX et erreurs de session/connexion plus explicites ; préservation des champs et protection contre les doubles envois.
* Aucune migration SQL supplémentaire ; droits cliniques, journalisation et blocage des structures inactives inchangés.

= 4.3.4 =
* Tickets clôturés verrouillés pour medical_director : consultation et PDF possibles, modification, réouverture et ajouts liés bloqués.
* Administrateur : accès complet inchangé. Manager : gestion des tickets clôturés uniquement (consultation, mise à jour et réouverture) ; création et suppression non autorisées.
* Contrôles d’accès serveur et contrôle transactionnel sous verrou SQL, y compris actes, suivis et documents. Aucune migration supplémentaire.

= 4.3.5 =
* Rôle Agent d’adhésion (um_custom_role_1), déjà créé dans WordPress. La mise à jour lui attribue read et mfpp_agent_adhesion sans créer de nouveau rôle.
* Menu limité aux adhérents et à la saisie des cotisations. Création en attente, modification des données de profil de ses propres dossiers, ayants droit et PDF.
* Les paramètres contractuels, statuts, suppression, import groupé, rapports, finances, journal et direction médicale restent interdits.
* Cotisations CDF/USD en ajout uniquement sur les dossiers créés par l’agent ; historique en lecture seule de ses propres saisies, journalisation et transaction.
* Migration additive : colonne created_by dans les adhérents (anciens dossiers laissés à 0, sans attribution rétroactive). Ne pas supprimer le plugin ; installer par remplacement après sauvegarde.
