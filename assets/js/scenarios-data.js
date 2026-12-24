/* SCHAIN365 — scénarios client gradués, du simple au complet.
   Source unique utilisée par scenarios-grades.html. Aucun appel réseau. */
window.SCHAIN365_SCENARIOS = [
  {
    code: "S1", level: "Découverte", duration: "90 s",
    title: "Le diagnostic honnête",
    when: "Client sceptique, ouverture de séance",
    data: "Aucune écriture créée.",
    steps: [
      "Ouvrir /health/ : états default, hub et storage.",
      "Ouvrir / et lire les KPI du site courant.",
      "Changer de périmètre avec un compte autorisé.",
      "Ouvrir /audit/ et constater les actions passées."
    ],
    expect: "État vérifiable en une requête HTTP et KPI calculés sur des événements.",
    guard: "La sonde interroge réellement les bases ; aucun chiffre n'est mémorisé ni simulé.",
    phrase: "Avant de parler fonction, regardons si le système sait dire la vérité sur lui-même."
  },
  {
    code: "S2", level: "Simple", duration: "5 min",
    title: "Une commande, une réception",
    when: "Première démo, public opérationnel",
    data: "Commande 100 × MP-A à 1,00 DZD HT, TVA 19 %, réception de 100.",
    steps: [
      "/purchasing/orders/ : créer et valider la commande de 100 avec PUR/VALIDATE.",
      "/receiving/pda/ : scanner une palette sur terminal autorisé.",
      "Ouvrir /stock/ avant validation : aucun mouvement.",
      "/receiving/ : valider, puis rouvrir /stock/ : mouvements PURCHASE apparus."
    ],
    expect: "Réception officielle et mouvements de stock créés par la validation.",
    guard: "Le scan seul n'écrit ni stock, ni facture, ni paiement.",
    phrase: "Le scan enregistre une intention ; la validation crée le fait."
  },
  {
    code: "S3", level: "Simple", duration: "8 min",
    title: "100 → 60 puis 40",
    when: "Expliquer le reliquat et l'idempotence",
    data: "Même commande ; réception partielle de 60 puis de 40.",
    steps: [
      "Réceptionner 60 : reliquat 40, statut partiellement reçu.",
      "Rescanner la même palette : aucun doublon.",
      "Déclarer une anomalie puis la traiter avec motif et audit.",
      "Réceptionner 40 : commande soldée, deux réceptions distinctes."
    ],
    expect: "Deux réceptions officielles, reliquat calculé, anomalie décidée et tracée.",
    guard: "Aucune validation tant qu'une anomalie reste ouverte.",
    phrase: "Deux réceptions, une seule commande, zéro ligne en double."
  },
  {
    code: "S4", level: "Intermédiaire", duration: "10 min",
    title: "La facture à 119,00 DZD",
    when: "Public finance, contrôle de gestion",
    data: "Facture documentaire HT 100 + taxe 19 = 119,00 DZD TTC.",
    steps: [
      "Depuis la session, enregistrer la facture documentaire PDA.",
      "Cliquer sur « Créer facture AP » puis analyser PO / réception / facture : tout vert.",
      "Valider la facture et enregistrer un paiement manuel dans /finance/payments/.",
      "Ouvrir /finance/gl/ : aucune écriture pour cette source."
    ],
    expect: "Facture AP validée, solde calculé, aucun GL généré.",
    guard: "La validation de facture n'écrit pas au GL et ne paie pas.",
    phrase: "Rapprocher, valider et payer sont trois actes distincts."
  },
  {
    code: "S5", level: "Intermédiaire", duration: "12 min",
    title: "L'écart qui bloque",
    when: "Client ayant subi des surfacturations ou des dérogations invisibles",
    data: "Facture à 121,00 au lieu de 119,00 : écart de prix de 2,00.",
    steps: [
      "Modifier le prix pour déclencher un MISMATCH.",
      "Tenter la validation : refus avec règle, motif et écart affichés.",
      "Approuver la dérogation avec le droit requis et un motif d'au moins 5 caractères.",
      "Relancer l'analyse puis ouvrir /audit/investigation/ : is_override, avant/après, utilisateur."
    ],
    expect: "Blocage puis décision justifiée, visible dans le journal d'audit.",
    guard: "Aucune validation tant qu'un écart PENDING ou MISMATCH est ouvert.",
    phrase: "Un écart n'est jamais écrasé : il est vu, justifié et signé."
  },
  {
    code: "S6", level: "Avancé", duration: "15 min",
    title: "Du fret à la valeur stock",
    when: "Importateur, direction financière",
    data: "Droits 10 + taxes 5 + frais 3 = 18 sur 100 unités, soit 0,18 / unité.",
    steps: [
      "/logistics/shipments/ : créer l'expédition, déclaration, soumission, dédouanement.",
      "Lier l'expédition à la réception déjà validée.",
      "Ajouter les 3 coûts et allouer proportionnellement ; vérifier la somme égale 18.",
      "/stock/valuations/ : appliquer avec motif, valeur 1,00 → 1,18 et COGS recalculé."
    ],
    expect: "Valeur stock et coût de vente cohérents avec les coûts débarqués réels.",
    guard: "Aucun mouvement physique, aucune écriture GL, aucun paiement ; allocation refusée sur réception non validée.",
    phrase: "Le coût d'entrée est réel, pas une estimation : il suit la réception officielle."
  },
  {
    code: "S7", level: "Avancé", duration: "15 min",
    title: "Comptabiliser sans payer",
    when: "Comptable, auditeur, direction générale",
    data: "AP 119,00 ; AR facture client 240,00 (HT 200 + taxe 40), encaissement 100, solde 140.",
    steps: [
      "/permissions/ : FINANCE/POST absent de FULL, accordé à COMPTABLE uniquement.",
      "/finance/gl/ : comptabiliser l'AP avec un motif ≥ 5 caractères, écriture équilibrée.",
      "Rejouer le même événement : aucune deuxième écriture.",
      "/audit/investigation/ : filtrer GL_POSTING ; vérifier qu'aucun paiement n'est créé. Variante AR : /finance/customer-invoices/."
    ],
    expect: "Une écriture par événement, idempotente, datée, justifiée et auditable.",
    guard: "Droit dédié, période ouverte, règle active, motif obligatoire, aucun paiement automatique.",
    phrase: "Comptabiliser n'est pas payer : le lien entre les deux reste explicite et audité."
  },
  {
    code: "S8", level: "Expert", duration: "25 min",
    title: "Le fil complet multi-sites",
    when: "COPIL, appel d'offres, démonstration de bout en bout",
    data: "Tout le fil, plus transfert ALG → ORAN, lot qualité bloqué, KPI certifiée, conflit de synchronisation.",
    steps: [
      "Rejouer S2 → S7 en version accélérée (8 min).",
      "/transfers/ : ALG → ORAN, réception inférieure, approuver l'écart avec TRANSFERS/APPROVE.",
      "/quality/ : bloquer un lot, vérifier dans /sales/ qu'il n'est ni réservable ni livrable.",
      "/reporting/semantic/ : KPI certifiée avec lignage, puis tenter une métrique non certifiée.",
      "/sync/conflicts/ : résoudre un conflit avec motif ; /documents/ : deux versions SHA-256 distinctes."
    ],
    expect: "Chaîne complète et cohérente sur deux sites, sans écriture fantôme.",
    guard: "Aucun conflit écrasé silencieusement, aucun lot bloqué livré, aucune KPI sans définition certifiée.",
    phrase: "Ce n'est pas une addition de modules : c'est une même vérité qui traverse l'entreprise."
  }
];
