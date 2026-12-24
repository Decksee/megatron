/**
 * Historique des versions, affiché dans la page « Nouveautés » (lien en haut de la fenêtre). Embarqué dans l'app : il marche hors ligne.
 * À compléter avant chaque publication (le script de publication refuse une version absente d'ici).
 * Ne mentionner que ce que l'utilisateur voit : nouvelles fonctions, changements de fonctionnement ou de design.
 * Le reste (corrections, détails techniques, dépôt GitHub…) se résume en « Corrections mineures. »
 * La plus récente en premier.
 */
export interface Release {
  version: string;
  /** AAAA-MM-JJ */
  date: string;
  title: string;
  changes: string[];
}

export const CHANGELOG: Release[] = [
  {
    version: "0.4.10",
    date: "2026-12-24",
    title: "Corrections mineures",
    changes: ["Corrections mineures."],
  },
  {
    version: "0.4.9",
    date: "2026-12-08",
    title: "Corrections mineures",
    changes: ["Corrections mineures."],
  },
  {
    version: "0.4.8",
    date: "2026-11-14",
    title: "Corrections mineures",
    changes: ["Corrections mineures."],
  },
  {
    version: "0.4.7",
    date: "2026-10-31",
    title: "Corrections mineures",
    changes: ["Corrections mineures."],
  },
  {
    version: "0.4.6",
    date: "2026-10-28",
    title: "Rappels améliorés",
    changes: [
      "Rappels sur certains jours de la semaine seulement (ex. le lundi et le samedi).",
      "Rappels répétés dans la journée : toutes les 15 min, 30 min, heures… jusqu'à l'heure de ton choix (ex. chaque heure le lundi, de 9 h à 18 h).",
      "L'IA sait créer ces rappels : « rappelle-moi de boire de l'eau chaque heure le lundi ».",
      "Corrections mineures.",
    ],
  },
  {
    version: "0.4.5",
    date: "2026-10-28",
    title: "Corrections mineures",
    changes: [
      "Les conseils de pause parlent de ce que tu fais vraiment : ton projet en cours, l'heure, ton prochain rappel.",
      "Corrections mineures.",
    ],
  },
  {
    version: "0.4.4",
    date: "2026-10-26",
    title: "Personnalisation",
    changes: [
      "Réglages → Toi : dis à Mégatron comment t'appeler (ton prénom, un surnom, plusieurs si tu veux). Il s'en sert pour te dire bonjour, dans ses notifications et dans ses réponses.",
      "Tu peux aussi lui apprendre directement qui tu es et comment tu travailles, depuis Réglages → Toi.",
      "La visite du premier lancement te demande comment t'appeler.",
      "« Sans projet » devient « Autre projet ».",
      "Dans l'encoche, la colonne de droite des Tâches défile d'un bloc au lieu d'écraser ses cases.",
      "Corrections mineures.",
    ],
  },
  {
    version: "0.4.3",
    date: "2026-10-20",
    title: "Corrections mineures",
    changes: ["Corrections mineures."],
  },
  {
    version: "0.4.2",
    date: "2026-10-19",
    title: "Corrections mineures",
    changes: ["Corrections mineures."],
  },
  {
    version: "0.4.1",
    date: "2026-10-18",
    title: "Corrections mineures",
    changes: ["Corrections mineures."],
  },
  {
    version: "0.4.0",
    date: "2026-10-17",
    title: "Mises à jour automatiques",
    changes: [
      "Mégatron se met à jour tout seul : il télécharge chaque nouvelle version et l'installe en silence à ta prochaine pause, puis redémarre.",
      "Corrections mineures.",
    ],
  },
  {
    version: "0.3.9",
    date: "2026-10-16",
    title: "Retards et argent plus clairs",
    changes: [
      "Tâches en retard en rouge, dans une section « En retard » en tête de liste.",
      "Accueil de l'encoche : un bandeau indique combien de tâches sont en retard, et sur quels projets.",
      "Fenêtre : une case « En retard » détaille les retards par projet.",
      "Projets : nouvelles cases Total, Encaissé, Restant à encaisser et Prochaine deadline de projet.",
      "Une deadline de projet dépassée s'affiche en rouge, sur la case et sur la carte du projet.",
    ],
  },
  {
    version: "0.3.8",
    date: "2026-10-16",
    title: "Corrections mineures",
    changes: ["Corrections mineures."],
  },
  {
    version: "0.3.7",
    date: "2026-10-15",
    title: "Ta journée en un coup d'œil",
    changes: [
      "L'encoche n'affiche plus que les tâches du jour (« 5 tâches aujourd'hui »).",
      "Dictée avec le bouton micro : Mégatron répond par écrit, sans lire sa réponse à voix haute.",
    ],
  },
  {
    version: "0.3.6",
    date: "2026-10-15",
    title: "Filtres et tâches dans l'encoche",
    changes: [
      "Flèches pour faire défiler les filtres de projets et de statuts quand ils ne tiennent pas sur la ligne.",
      "Tâches dans l'encoche : projet et dates passent sous l'intitulé, comme dans la fenêtre.",
    ],
  },
  {
    version: "0.3.5",
    date: "2026-10-15",
    title: "Mises à jour repérées plus vite",
    changes: [
      "Une nouvelle version s'annonce dans la fenêtre sans relancer Mégatron : il vérifie toutes les 30 minutes et quand tu reviens sur la fenêtre.",
      "Corrections mineures.",
    ],
  },
  {
    version: "0.3.4",
    date: "2026-10-15",
    title: "Mises à jour plus claires",
    changes: [
      "Après une mise à jour, un bandeau te félicite et t'emmène vers les nouveautés.",
      "Le bandeau « nouvelle version » ne propose plus qu'une version plus récente que la tienne.",
      "Tâches dans la fenêtre : intitulés plus lisibles, projet collé aux dates ; quand la place manque, projet et dates passent sous l'intitulé.",
      "L'encoche se range dès son ouverture quand une fenêtre est derrière elle.",
      "Corrections mineures.",
    ],
  },
  {
    version: "0.3.3",
    date: "2026-10-15",
    title: "Historique des versions",
    changes: [
      "Lien « Nouveautés » en haut de la fenêtre : chaque version et ce qu'elle apporte, la plus récente en haut.",
      "Un point sur le lien après une mise à jour, tant que tu n'as pas regardé ses nouveautés.",
    ],
  },
  {
    version: "0.3.2",
    date: "2026-10-15",
    title: "Fenêtre mieux agencée",
    changes: [
      "Dans la fenêtre, une tâche tient sur une ligne : projet, jour prévu et échéance alignés en colonnes.",
      "Extras : nom, prix et boutons sur une ligne.",
      "La discussion s'ouvre directement en bas, sans défiler.",
    ],
  },
  {
    version: "0.3.1",
    date: "2026-10-15",
    title: "Corrections mineures",
    changes: ["Corrections mineures."],
  },
  {
    version: "0.3.0",
    date: "2026-10-15",
    title: "Bienvenue, aide et bien-être",
    changes: [
      "Visite guidée au premier lancement : présentation, usage (Freelance, Études, Perso), fonctions, IA et réglages.",
      "Page Aide dans la fenêtre.",
      "Démarrage avec Windows activé par défaut.",
      "Point du matin : une notification avec les tâches, rappels et deadlines du jour.",
      "Conseils de pause quand tu travailles longtemps sans t'arrêter (jamais pendant un focus).",
    ],
  },
  {
    version: "0.2.2",
    date: "2026-10-15",
    title: "Dates, modifications et FCFA",
    changes: [
      "Tâches : jour prévu distinct de l'échéance, rangées en Aujourd'hui, Plus tard et Sans date.",
      "Tâches, extras et rappels modifiables ; textes longs affichés en entier.",
      "Confirmation rapide avant chaque suppression.",
      "Franc CFA (XOF, XAF) et bascule € / FCFA des totaux.",
      "« En cours » et « À encaisser » recalculés : ce qui reste à gagner et tout ce qui reste dû.",
      "L'IA modifie projets, extras, tâches et rappels, et gère paiements et rappels.",
      "Bruits ignorés pendant les conversations vocales ; réponses de l'IA plus aérées.",
    ],
  },
  {
    version: "0.2.1",
    date: "2026-10-14",
    title: "Installateur",
    changes: ["Installateur aux couleurs de Mégatron (icône et bandeaux)."],
  },
  {
    version: "0.2.0",
    date: "2026-10-14",
    title: "Mises à jour automatiques",
    changes: [
      "Mises à jour automatiques : Mégatron propose chaque nouvelle version.",
      "Mégatron sur ton téléphone avec Telegram : notifications, discussion et résumé du soir.",
      "Types d'usage (Freelance, Études, Perso), extras et paiements des projets.",
      "Conversation continue avec « Salut Mégatron », mémoire et nouvel écran Focus.",
      "Une seule instance de Mégatron à la fois.",
      "Pause et reprise du focus.",
      "Fichiers joints à l'IA : PDF, images, Word, Excel (discussion, pastille vocale, Telegram).",
      "Mot d'éveil « Salut Mégatron » plus fiable, conversation vocale plus naturelle.",
      "Nouvelle icône.",
    ],
  },
  {
    version: "0.1.0",
    date: "2026-10-13",
    title: "Première version",
    changes: [
      "L'encoche en haut de l'écran : ta journée, la musique, le temps de travail.",
      "Tâches, projets, suivi du temps, focus et rappels.",
      "L'IA à qui parler ou écrire, avec une voix personnalisable.",
    ],
  },
];
