// How-to guides on event pages: the planning steps and a checklist, for a page whose searchers
// want "how do I organise this" (Google Search Console, #110). Keyed by locale, then event slug.
// Kept out of the locale copy files on purpose: those share the English structure
// (src/lib/i18n.test.ts), and a guide exists only where a locale's searchers ask for it.

export interface Guide {
  title: string;
  intro: string;
  steps: { name: string; text: string }[];
  checklistTitle: string;
  checklist: string[];
}

export const guides: Partial<Record<string, Record<string, Guide>>> = {
  fr: {
    "family-reunion": {
      title: 'Organiser une réunion de famille, étape par étape.',
      intro: 'Une grande réunion de famille se prépare quelques mois à l\'avance, et à plusieurs. Voici les six étapes, puis la checklist à cocher avant le jour J.',
      steps: [
        {
          name: 'Fixez la date tôt',
          text: 'Pour une famille dispersée, six mois à un an à l\'avance. Proposez deux ou trois week-ends et faites voter tout le monde : la date qui réunit le plus de monde l\'emporte.',
        },
        {
          name: 'Choisissez le lieu',
          text: 'Maison de famille, gîte de groupe, salle des fêtes ou grand jardin. Comptez les invités, pensez à l\'accès pour les aînés et aux lits pour ceux qui viennent de loin, puis mettez deux ou trois lieux au vote.',
        },
        {
          name: 'Décidez du budget',
          text: 'Une participation par foyer, un plat par famille ou un traiteur : choisissez la formule tôt et annoncez-la dans l\'invitation. Personne n\'aime les surprises au moment de payer.',
        },
        {
          name: 'Répartissez les tâches',
          text: 'Le repas, les boissons, l\'hébergement, le covoiturage, les jeux pour les enfants. Chaque tâche a un responsable, et toute la famille voit qui s\'occupe de quoi.',
        },
        {
          name: 'Invitez toute la famille',
          text: 'Un seul lien d\'invitation pour tous les cousins. Ceux qui n\'ont pas d\'iPhone rejoignent l\'événement depuis leur navigateur, et le plan reste en haut, sans faire défiler.',
        },
        {
          name: 'Le jour J, puis les photos',
          text: 'Partagez la journée dans un seul fil. Le lendemain matin, chacun sauvegarde toutes les photos d\'un seul geste, avant que l\'événement ne soit supprimé 48 h après.',
        },
      ],
      checklistTitle: 'La checklist de la réunion de famille',
      checklist: [
        'La liste des invités, branche par branche, avec un contact par foyer',
        'La date votée et confirmée',
        'Le lieu réservé et l\'acompte versé',
        'L\'hébergement pour ceux qui viennent de loin',
        'Le covoiturage et les heures d\'arrivée',
        'Le menu : traiteur, barbecue ou repas partagé',
        'Les boissons, la vaisselle, les tables et les chaises',
        'Des activités pour les enfants et pour les aînés',
        'L\'heure et l\'endroit de la photo de groupe',
        'Un plan B en cas de pluie',
      ],
    },
  },
};
