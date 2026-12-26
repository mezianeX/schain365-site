/* SCHAIN365 — scénarios de démonstration, une fonction métier par carte.
   Source unique utilisée par demo-temps-reel.html et demo-par-fonction.html.
   Aucun appel réseau : les URL sont composées côté navigateur à partir de l'URL ERP saisie. */
window.SCHAIN365_DEMOS = [
  {
    id: "socle-dashboard",
    domain: "Socle",
    title: "Tableau de bord et tour de contrôle",
    actor: "Direction / Pilotage",
    duration: "2 min",
    route: "/",
    linkLabel: "Ouvrir le tableau de bord",
    steps: [
      "Ouvrir / et lire les KPI du site courant.",
      "Changer de périmètre de site avec un compte autorisé puis comparer.",
      "Ouvrir /control-tower/ pour voir les processus transverses.",
      "Ouvrir /alerts/ et montrer qu'une alerte renvoie à l'objet source."
    ],
    expect: "Des indicateurs calculés à partir d'événements réels, avec un périmètre de site visible.",
    guard: "Aucun chiffre mémorisé ni simulé : le tableau de bord ne crée aucune écriture."
  },
  {
    id: "settings",
    domain: "Socle",
    title: "Paramètres système typés et audités",
    actor: "Administrateur",
    duration: "2 min",
    route: "/settings/",
    linkLabel: "Ouvrir les paramètres",
    steps: [
      "Ouvrir /settings/ et montrer les valeurs par défaut typées.",
      "Modifier une valeur avec SETTINGS/ADMIN et fournir un motif.",
      "Ouvrir /audit/investigation/ filtré sur module SETTINGS.",
      "Montrer la valeur avant/après et l'utilisateur dans le journal."
    ],
    expect: "Une configuration centralisée, lisible et tracée, sans redéploiement.",
    guard: "Sans droit SETTINGS/ADMIN la modification est refusée côté serveur."
  },
  {
    id: "permissions",
    domain: "Gouvernance",
    title: "Matrice de pouvoir 7 dimensions",
    actor: "Responsable sécurité / Admin",
    duration: "3 min",
    route: "/permissions/",
    linkLabel: "Ouvrir la matrice",
    steps: [
      "Ouvrir /permissions/ et repérer FINANCE / POST.",
      "Montrer que POST n'est pas inclus dans le profil FULL.",
      "Accorder POST à un utilisateur test sur un site uniquement.",
      "Avec cet utilisateur, comptabiliser puis retirer le grant."
    ],
    expect: "Une décision d'accès évaluée côté serveur : utilisateur, rôle, site, action et workflow.",
    guard: "Le droit de comptabiliser reste distinct de la validation et de l'administration."
  },
  {
    id: "references",
    domain: "Socle",
    title: "Référentiels produits, clients, fournisseurs",
    actor: "Administrateur données",
    duration: "3 min",
    route: "/catalog/",
    linkLabel: "Ouvrir le catalogue",
    steps: [
      "Ouvrir /catalog/ et identifier le produit fini PF-A.",
      "Lancer /catalog/products/duplicates/ pour détecter les doublons.",
      "Ouvrir /partners/suppliers/ puis /partners/customers/.",
      "Montrer qu'une matière première n'est pas vendable."
    ],
    expect: "Des référentiels cohérents, sans doublon et avec une règle de vente explicite.",
    guard: "La vente est réservée aux produits finis : une MP ne peut pas générer de commande client."
  },
  {
    id: "purchasing",
    domain: "Achats",
    title: "Commande d'achat et réception partielle",
    actor: "Acheteur",
    duration: "3 min",
    route: "/purchasing/orders/",
    linkLabel: "Ouvrir les commandes",
    steps: [
      "Ouvrir /purchasing/orders/ et créer une commande pour 100 unités.",
      "Soumettre puis valider la commande avec le droit PUR/VALIDATE.",
      "Enregistrer une réception partielle de 60 unités.",
      "Montrer le reliquat de 40 et le statut partiellement reçu."
    ],
    expect: "Une commande tracée de la demande à la réception, avec reliquat calculé.",
    guard: "La réception officielle, pas la commande, déclenche le mouvement de stock."
  },
  {
    id: "pda-scan",
    domain: "Réception",
    title: "Scan PDA : enregistrer, jamais écrire",
    actor: "Magasinier / PDA",
    duration: "3 min",
    route: "/receiving/pda/",
    linkLabel: "Ouvrir le PDA",
    steps: [
      "Ouvrir /receiving/pda/ sur un terminal autorisé.",
      "Scanner un code palette et voir la ligne apparaître dans la session.",
      "Scanner à nouveau la même palette : aucun doublon.",
      "Déclarer une anomalie puis la laisser en attente de décision."
    ],
    expect: "Une session de scan idempotente, liée à un appareil et à une commande.",
    guard: "Le scan n'écrit pas le stock, ne valide pas facture et ne déclenche aucun paiement."
  },
  {
    id: "receipt-validation",
    domain: "Réception",
    title: "Réception officielle validée",
    actor: "Responsable réception",
    duration: "3 min",
    route: "/receiving/",
    linkLabel: "Ouvrir les sessions",
    steps: [
      "Ouvrir /receiving/ puis la session créée par le PDA.",
      "Traiter l'anomalie : approuver ou rejeter avec motif et audit.",
      "Cliquer sur « Valider la réception ».",
      "Ouvrir /stock/ pour montrer les mouvements d'entrée créés."
    ],
    expect: "Une réception officielle et des mouvements PURCHASE générés par la validation.",
    guard: "Aucune validation tant qu'une anomalie reste ouverte ; la décision est auditable."
  },
  {
    id: "three-way",
    domain: "Finance",
    title: "Rapprochement documentaire 3 voies",
    actor: "Contrôleur factures",
    duration: "4 min",
    route: "/finance/invoices/",
    linkLabel: "Ouvrir les factures AP",
    steps: [
      "Depuis la session, enregistrer la facture documentaire PDA.",
      "Cliquer sur « Créer facture AP » puis analyser PO / réception / facture.",
      "Modifier une quantité ou un prix pour créer un écart détecté.",
      "Approuver l'écart avec motif puis relancer l'analyse."
    ],
    expect: "Des contrôles qty, prix, taxe et montant, avec dérogation justifiée et auditée.",
    guard: "La validation de facture reste bloquée tant qu'un écart PENDING ou MISMATCH existe."
  },
  {
    id: "ap-invoice",
    domain: "Finance",
    title: "Facture fournisseur et paiement manuel",
    actor: "Comptable fournisseur",
    duration: "3 min",
    route: "/finance/invoices/",
    linkLabel: "Ouvrir les factures",
    steps: [
      "Ouvrir /finance/invoices/ et sélectionner la facture rapprochée.",
      "Valider la facture après traitement des écarts.",
      "Enregistrer un paiement manuel depuis /finance/payments/.",
      "Vérifier que ni la validation ni le paiement n'a écrit au GL."
    ],
    expect: "Une facture AP validée, un paiement explicite et un solde calculé.",
    guard: "Aucune écriture GL automatique à la validation : la comptabilisation reste une action séparée."
  },
  {
    id: "shipment",
    domain: "Import",
    title: "Expédition, douane et dédouanement",
    actor: "Responsable import",
    duration: "4 min",
    route: "/logistics/shipments/",
    linkLabel: "Ouvrir les expéditions",
    steps: [
      "Ouvrir /logistics/shipments/ et créer une expédition.",
      "Ajouter une déclaration en douane puis la soumettre.",
      "Enregistrer la décision de dédouanement.",
      "Lier l'expédition à une session de réception déjà validée."
    ],
    expect: "Une chaîne import complète, de l'expédition à la réception officielle.",
    guard: "Le lien n'accepte qu'une session et une réception validées."
  },
  {
    id: "landed-cost",
    domain: "Import",
    title: "Coûts débarqués alloués",
    actor: "Responsable import / Comptable",
    duration: "3 min",
    route: "/logistics/shipments/",
    linkLabel: "Ouvrir les coûts",
    steps: [
      "Ajouter un droit de douane, une taxe et un frais accessoire.",
      "Allouer les coûts aux lignes de réception proportionnellement.",
      "Vérifier que la somme des allocations égale le coût total.",
      "Tenter une allocation sur une réception non validée."
    ],
    expect: "Des coûts débarqués rattachés aux lignes réelles de la réception.",
    guard: "Aucune allocation sur réception non validée, aucun mouvement de stock créé ici."
  },
  {
    id: "valuation",
    domain: "Stock",
    title: "Valorisation de stock et COGS",
    actor: "Contrôleur de gestion",
    duration: "3 min",
    route: "/stock/valuations/",
    linkLabel: "Ouvrir les valorisations",
    steps: [
      "Ouvrir /stock/valuations/ et recalculer une valeur.",
      "Appliquer un coût débarqué alloué avec un motif.",
      "Comparer la valeur unitaire avant/après et le COGS recalculé.",
      "Ouvrir /stock/ et vérifier qu'aucun mouvement physique n'a été ajouté."
    ],
    expect: "Une valeur stock et un COGS cohérents avec les coûts débarqués.",
    guard: "La valorisation n'écrit ni mouvement physique, ni écriture GL, ni paiement."
  },
  {
    id: "stock",
    domain: "Stock",
    title: "Ledger de stock et disponibilité",
    actor: "Magasinier",
    duration: "3 min",
    route: "/stock/",
    linkLabel: "Ouvrir le stock",
    steps: [
      "Ouvrir /stock/ et lire les mouvements immuables.",
      "Ouvrir /stock/balances/ puis /stock/balances/detailed/.",
      "Montrer physique, réservé, bloqué et disponible.",
      "Ouvrir /stock/alerts/ et expliquer une alerte de seuil."
    ],
    expect: "Un solde calculé à partir de l'historique, jamais mémorisé.",
    guard: "Aucune correction directe : une erreur passe par un mouvement compensatoire audité."
  },
  {
    id: "inventory",
    domain: "Stock",
    title: "Inventaire physique et ajustement",
    actor: "Responsable inventaire",
    duration: "3 min",
    route: "/inventory/",
    linkLabel: "Ouvrir les inventaires",
    steps: [
      "Créer une session d'inventaire sur un site et un magasin.",
      "Ajouter des lignes puis saisir les comptages.",
      "Valider la session et observer l'écart calculé.",
      "Ajuster avec motif : un mouvement ADJUSTMENT est créé."
    ],
    expect: "Un écart visible, traité par mouvement signé et audité.",
    guard: "Le comptage n'écrase jamais le solde ; l'ajustement reste une action distincte."
  },
  {
    id: "transfers",
    domain: "Stock",
    title: "Transfert inter-sites et écart",
    actor: "Logisticien",
    duration: "3 min",
    route: "/transfers/",
    linkLabel: "Ouvrir les transferts",
    steps: [
      "Créer un transfert SITE-01 vers SITE-02.",
      "Valider et expédier : le stock source passe en transit.",
      "Réceptionner une quantité inférieure.",
      "Approuver l'écart avec TRANSFERS/APPROVE et motif."
    ],
    expect: "Une sortie source, une entrée destination et un transit résiduel tracé.",
    guard: "Aucune quantité en transit n'est disponible pour la vente ou la réservation."
  },
  {
    id: "production",
    domain: "Production",
    title: "BOM figée et ordre de fabrication",
    actor: "Planificateur / Chef d'atelier",
    duration: "4 min",
    route: "/production/",
    linkLabel: "Ouvrir la production",
    steps: [
      "Ouvrir /production/ puis une BOM validée.",
      "Créer un OF et montrer que la révision BOM est figée.",
      "Lancer l'OF : matière et capacité sont contrôlées.",
      "Consommer, produire, déclarer un rebut motivé puis libérer le lot."
    ],
    expect: "Un OF exécuté avec mouvements réels, lot fini et rebut tracé.",
    guard: "Aucun lancement hors matière/capacité sans dérogation approuvée et motivée."
  },
  {
    id: "quality",
    domain: "Qualité",
    title: "Contrôle, quarantaine et non-conformité",
    actor: "Responsable qualité",
    duration: "3 min",
    route: "/quality/",
    linkLabel: "Ouvrir la qualité",
    steps: [
      "Ouvrir /quality/ puis un plan de contrôle.",
      "Saisir un résultat non conforme.",
      "Bloquer la quantité en quarantaine et ouvrir une NC.",
      "Clôturer après action corrective et libérer le lot conforme."
    ],
    expect: "Une décision qualité visible immédiatement dans la disponibilité stock.",
    guard: "Un lot bloqué ne peut être ni réservé, ni consommé, ni livré."
  },
  {
    id: "sales",
    domain: "Ventes",
    title: "Commande client, livraison et sortie stock",
    actor: "Commercial",
    duration: "3 min",
    route: "/sales/",
    linkLabel: "Ouvrir les ventes",
    steps: [
      "Créer une commande sur PF-A avec le prix catalogue proposé.",
      "Valider : le stock est réservé mais non sorti.",
      "Créer un bon de livraison puis cliquer sur « Expédier ».",
      "Vérifier le mouvement de sortie dans /stock/.",
      "Confirmer la réception client avec une preuve POD et un motif : statut LIVRE."
    ],
    expect: "Une promesse client tenue par une disponibilité réelle, jusqu'à la preuve de remise.",
    guard: "Aucune livraison depuis un lot bloqué ; la réception ne modifie ni stock ni facture."
  },
  {
    id: "ar-invoice",
    domain: "Finance",
    title: "Facture client et encaissement explicite",
    actor: "Comptable client",
    duration: "3 min",
    route: "/finance/customer-invoices/",
    linkLabel: "Ouvrir les factures clients",
    steps: [
      "Créer une facture client HT 200 / taxe 40 / TTC 240.",
      "Valider la facture : aucune écriture GL n'est créée.",
      "Enregistrer un encaissement manuel de 100.",
      "Vérifier le solde restant de 140 et l'absence d'écriture GL."
    ],
    expect: "Une source AR autonome avec solde calculé et paiement explicite.",
    guard: "La validation n'écrit pas au GL et la comptabilisation ne crée pas d'encaissement."
  },
  {
    id: "gl-posting",
    domain: "Finance",
    title: "Comptabilisation GL : une écriture, jamais deux",
    actor: "Comptable (droit POST)",
    duration: "4 min",
    route: "/finance/gl/",
    linkLabel: "Ouvrir la comptabilisation",
    steps: [
      "Ouvrir /finance/gl/ et choisir la facture validée.",
      "Saisir un motif d'au moins 5 caractères et comptabiliser.",
      "Rejouer le même événement : aucune nouvelle écriture.",
      "Ouvrir /audit/investigation/ et filtrer operation_type GL_POSTING."
    ],
    expect: "Une écriture équilibrée, idempotente, avec motif et audit.",
    guard: "Droit FINANCE/POST dédié, période ouverte, règle comptable active, aucun paiement créé."
  },
  {
    id: "accounting-rules",
    domain: "Finance",
    title: "Règles comptables paramétrables par site",
    actor: "Comptable / Admin",
    duration: "3 min",
    route: "/finance/settings/accounting-rules/",
    linkLabel: "Ouvrir les règles comptables",
    steps: [
      "Ouvrir la liste des règles AP_INVOICE, AP_PAYMENT, AR_INVOICE, AR_PAYMENT.",
      "Montrer la règle globale 401000 / journal ACH.",
      "Créer une règle site avec un compte différent et un motif.",
      "Comptabiliser une facture du site : la règle site s'applique."
    ],
    expect: "Un paramétrage lisible, sans modification de code.",
    guard: "Toute création ou modification est tracée avec operation_type CONFIG_GL."
  },
  {
    id: "dms",
    domain: "Gouvernance",
    title: "DMS versionné, empreinte et ACL",
    actor: "Gestionnaire documents",
    duration: "3 min",
    route: "/documents/",
    linkLabel: "Ouvrir les documents",
    steps: [
      "Ouvrir /documents/ et déposer un document.",
      "Créer une seconde version et comparer les empreintes SHA-256.",
      "Accorder une ACL VIEW à un autre site.",
      "Archiver l'ancienne version avec motif."
    ],
    expect: "Deux versions distinctes, non écrasées, avec accès explicite.",
    guard: "L'admin Django est en lecture seule : aucun contournement du service versionné."
  },
  {
    id: "audit",
    domain: "Gouvernance",
    title: "Investigation du journal immuable",
    actor: "Auditeur",
    duration: "3 min",
    route: "/audit/investigation/",
    linkLabel: "Ouvrir l'investigation",
    steps: [
      "Filtrer par objet, utilisateur, module et période.",
      "Ouvrir le détail d'une écriture et lire les snapshots JSON.",
      "Ouvrir /audit/overrides/ pour isoler les dérogations.",
      "Exporter XLSX et vérifier qu'il respecte exactement les filtres."
    ],
    expect: "Une investigation rapide, en lecture seule, avec export fidèle.",
    guard: "Le journal d'audit n'est jamais modifiable depuis l'interface."
  },
  {
    id: "bi",
    domain: "Pilotage",
    title: "BI certifiée avec lignage",
    actor: "Contrôleur de gestion",
    duration: "3 min",
    route: "/reporting/semantic/",
    linkLabel: "Ouvrir la couche sémantique",
    steps: [
      "Ouvrir /reporting/semantic/ et choisir une KPI certifiée.",
      "Filtrer par site et période puis calculer.",
      "Lire le lignage source.champ -> AGGREGATION -> kpi_key.",
      "Tenter une métrique retirée de certification : le calcul est refusé."
    ],
    expect: "Une valeur calculée, datée et accompagnée de sa définition.",
    guard: "Aucun chiffre n'est calculé sans définition certifiée."
  },
  {
    id: "sync",
    domain: "Pilotage",
    title: "Synchronisation inter-sites signée",
    actor: "Administrateur multi-sites",
    duration: "3 min",
    route: "/sync/",
    linkLabel: "Ouvrir la synchronisation",
    steps: [
      "Ouvrir /sync/ puis /sync/events/.",
      "Montrer la signature HMAC, l'horodatage et l'idempotence.",
      "Ouvrir /sync/conflicts/ et résoudre un conflit avec motif.",
      "Ouvrir /sync/nodes/ et expliquer le curseur par nœud."
    ],
    expect: "Des faits signés qui convergent, pas des soldes recopiés.",
    guard: "Un conflit n'est jamais écrasé silencieusement : il est audité et résolu."
  },
  {
    id: "health",
    domain: "Socle",
    title: "Diagnostic et exploitation",
    actor: "Exploitation",
    duration: "2 min",
    route: "/health/",
    linkLabel: "Ouvrir le diagnostic",
    steps: [
      "Ouvrir /health/ et lire l'état default, hub et storage.",
      "Montrer que la sonde ne nécessite pas de connexion.",
      "Rappeler manage.py check et makemigrations --check --dry-run.",
      "Montrer la preuve de QA : 586 tests, 584 passed, 2 skipped."
    ],
    expect: "Un état honnête, vérifiable en une requête HTTP.",
    guard: "Aucune simulation : la sonde interroge réellement les bases configurées."
  }
];
