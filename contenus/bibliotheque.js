/* Recto · Bibliothèque : la liste des leçons et des livres.
   Pour ajouter un contenu, voir contenus/MODELE.md : créer le fichier du contenu,
   puis ajouter une entrée ici (et dans la liste de sw.js pour le hors ligne).
   Le moteur charge le fichier à la demande. */
window.RECTO_LIBRARY = {
  items: [
    {
      id: "le-langage",
      type: "lecon",
      file: "contenus/lecons/le-langage.js",
      title: "Le langage",
      subject: "Philosophie",
      level: "Terminale",
      tagline: "Communiquer, agir, penser : ce que les mots font à la pensée.",
      tone: "#2f6fb0"
    },
    {
      id: "l-art",
      type: "lecon",
      file: "contenus/lecons/l-art.js",
      title: "L'art",
      subject: "Philosophie",
      level: "Terminale",
      tagline: "Créer, juger, représenter : l'œuvre, le goût et la réalité.",
      tone: "#b4532a"
    },
    {
      id: "la-science",
      type: "lecon",
      file: "contenus/lecons/la-science.js",
      title: "La science",
      subject: "Philosophie",
      level: "Terminale",
      tagline: "Raison, expérience, théorie : comment la science nous fait connaître.",
      tone: "#2c7a6b"
    },
    {
      id: "discours-de-la-methode",
      type: "livre",
      file: "contenus/livres/discours-de-la-methode.js",
      title: "Discours de la méthode",
      author: "René Descartes",
      year: 1637,
      subject: "Philosophie",
      level: "Lycée",
      tagline: "Douter de tout pour trouver une première certitude.",
      tone: "#1f2a44"
    },
    /* Spécialité HLP : les textes étudiés, transformés en exercices (moteur d'entraînement de Recto).
       space: "hlp" les tient à l'écart du tronc commun. Les futurs cours HLP seront des leçons
       déclarées ici avec space: "hlp", discipline ("litterature" ou "philosophie") et chapter (ex. "ch1"). */
    {
      id: "hlp-textes",
      type: "corpus",
      space: "hlp",
      file: "contenus/hlp/hlp.js",
      title: "Textes HLP",
      subject: "HLP",
      level: "Terminale",
      tagline: "Les textes étudiés en spécialité : thèses, citations, auteurs, liens.",
      tone: "#0b7a8a"
    },
    /* Cours de spécialité */
    {
      id: "hlp-ch1-education",
      type: "lecon",
      space: "hlp",
      discipline: "philosophie",
      chapter: "ch1",
      file: "contenus/lecons/hlp-ch1-education.js",
      title: "Éducation, émancipation et transmission",
      subject: "HLP",
      level: "Terminale",
      tagline: "Axe 1 · La recherche de soi : s'éduquer, l'histoire de l'éducation, l'éducation des femmes.",
      tone: "#5856d6"
    },
    {
      id: "hlp-ch1-litterature",
      type: "lecon",
      space: "hlp",
      discipline: "litterature",
      chapter: "ch1",
      file: "contenus/lecons/hlp-ch1-litterature.js",
      title: "Éducation, transmission et émancipation",
      subject: "HLP",
      level: "Terminale",
      tagline: "L'éducation est-elle neutre ? Dix textes, de Rabelais à Arendt.",
      tone: "#a3366f"
    },
    {
      id: "hlp-ch2-sensibilite",
      type: "lecon",
      space: "hlp",
      discipline: "philosophie",
      chapter: "sensibilite",
      file: "contenus/lecons/hlp-ch2-sensibilite.js",
      title: "Les expressions de la sensibilité",
      subject: "HLP",
      level: "Terminale",
      tagline: "Axe 1 · La recherche de soi : le goût, la catharsis, le paysage du bucolique au sublime, la ville.",
      tone: "#8e5bd6"
    }
  ]
};
