/* Recto · Spécialité HLP, chapitre 1, littérature : Éducation, transmission et émancipation.
   L'éducation est-elle neutre ? Dix textes de Rabelais à Arendt : cours page par page, fiches, exercices.
   Les textes eux-mêmes ont leur fiche dans contenus/hlp/hlp.js (liens « Texte étudié »). */
Recto.add("hlp-ch1-litterature", {
 "unit": {
  "one": "partie",
  "many": "parties",
  "fem": true
 },
 "exam": {
  "kind": "épreuve de spécialité HLP",
  "format": "une interprétation de texte et un essai"
 },
 "plan": {
  "defaultRead": [],
  "priority": [
   4,
   1,
   3,
   5,
   2,
   6
  ],
  "essOrder": [
   1,
   3,
   5,
   2,
   6
  ],
  "fullOrder": [
   4,
   1,
   3,
   5,
   2,
   6
  ],
  "why": {
   "4": "Hugo, Ferry et Péguy : les textes les plus utiles pour l'essai."
  }
 },
 "overview": {
  "title": "Éducation, transmission et émancipation · Littérature",
  "intro": "Dix textes, de Rabelais à Arendt, lus avec une question : l'éducation est-elle neutre ?",
  "boxes": [
   {
    "t": "Le fil rouge",
    "b": "Neutre ? Quelles valeurs l'éducation transmet. Émancipe ? Si elle libère ou enferme."
   },
   {
    "t": "Les procédés",
    "b": "Chaque texte a ses procédés : les nommer, puis dire ce qu'ils montrent."
   },
   {
    "t": "Comparer",
    "b": "Six duels de textes préparent les plans d'essai."
   }
  ]
 },
 "tips": [
  "Pour chaque texte : une phrase de thèse, un procédé, une citation exacte.",
  "Les duels de la partie VI donnent des plans tout faits : un texte qui libère, un texte qui enferme.",
  "Pour s'entraîner à l'écrit : l'atelier « Plan détaillé »."
 ],
 "parts": [
  {
   "n": 0,
   "roman": "",
   "name": "Introduction",
   "label": "Introduction",
   "title": "L'éducation est-elle neutre ?",
   "metaphor": "",
   "essence": "Éducation, transmission et émancipation : lire chaque texte avec deux questions."
  },
  {
   "n": 1,
   "roman": "I",
   "name": "Partie I",
   "label": "L'humanisme",
   "title": "La Renaissance : l'humanisme de Rabelais",
   "metaphor": "De la nature à la méthode",
   "essence": "L'enfant livré à ses instincts, puis la journée humaniste de Ponocratès."
  },
  {
   "n": 2,
   "roman": "II",
   "name": "Partie II",
   "label": "Les Lumières",
   "title": "Les Lumières : la perfectibilité",
   "metaphor": "L'homme se fait",
   "essence": "Rousseau : l'homme seul peut se perfectionner, pour le meilleur et pour le pire."
  },
  {
   "n": 3,
   "roman": "III",
   "name": "Partie III",
   "label": "Souvenirs d'école",
   "title": "Le XIXᵉ siècle : souvenirs d'école",
   "metaphor": "L'école qui blesse",
   "essence": "Balzac et Flaubert : discipline, humiliation, conformité."
  },
  {
   "n": 4,
   "roman": "IV",
   "name": "Partie IV",
   "label": "L'école de la République",
   "title": "L'école de la République",
   "metaphor": "Éclairer, moraliser, unir",
   "essence": "Hugo, Ferry, Péguy : l'école sacrée, morale et civique."
  },
  {
   "n": 5,
   "roman": "V",
   "name": "Partie V",
   "label": "Le XXᵉ siècle",
   "title": "Le XXᵉ siècle : le maître et le monde",
   "metaphor": "Transmettre un monde",
   "essence": "Camus et Arendt : la considération du maître, l'autorité de l'éducation."
  },
  {
   "n": 6,
   "roman": "VI",
   "name": "Partie VI",
   "label": "Comparer",
   "title": "Comparer les textes",
   "metaphor": "Deux à deux",
   "essence": "Six duels de textes pour construire des plans."
  }
 ],
 "course": [
  {
   "id": "neutre",
   "part": 0,
   "sec": "Introduction",
   "title": "L'éducation est-elle neutre ?",
   "lead": "Dix textes, de la Renaissance au XXᵉ siècle, pour une seule question.",
   "body": [
    "Une éducation *neutre* transmettrait des savoirs sans rien imposer : ni valeurs, ni croyances, ni rôles. ==Chaque texte du corpus montre au contraire ce qu'une éducation fait d'un enfant==.",
    "Deux questions guident la lecture de chaque texte :",
    [
     "*Neutre ?* Quelles valeurs l'éducation transmet-elle : morale, religion, République, rôles sociaux ?",
     "*Émancipe-t-elle ?* Libère-t-elle l'enfant (de l'ignorance, de sa condition) ou l'enferme-t-elle (dans une norme, un groupe) ?"
    ],
    "La réponse change selon les époques : ==l'humanisme forme un homme complet, les Lumières interrogent la nature, la République veut éclairer et moraliser, le XXᵉ siècle s'inquiète de la transmission==."
   ],
   "side": [
    {
     "k": "def",
     "w": "Émanciper",
     "t": "Faire sortir d'une tutelle : rendre capable de penser et d'agir par soi-même."
    }
   ],
   "key": "Pour chaque texte : quelles valeurs l'éducation transmet-elle, et libère-t-elle ou enferme-t-elle ?",
   "ns": [
    "rabelais-adolescence",
    "hugo-chaque-enfant",
    "camus-maitre"
   ]
  },
  {
   "id": "lire",
   "part": 0,
   "sec": "Introduction",
   "title": "Lire un texte du corpus",
   "lead": "Une même grille pour les dix textes : elle sert l'interprétation comme l'essai.",
   "body": [
    [
     "*Situer* : l'auteur, l'œuvre, l'époque, le mouvement.",
     "*Suivre le texte* : ses mouvements, ce que fait chacun.",
     "*Relever les procédés* : énumération, métaphore, ironie, impératif… et dire leur effet.",
     "*Répondre aux deux questions* : neutre ? émancipe ?",
     "*Rapprocher* : avec quel texte s'accorde-t-il, auquel s'oppose-t-il ?"
    ],
    "==Un procédé ne vaut que par ce qu'il montre== : nommer la figure, puis expliquer ce qu'elle dit de l'éducation."
   ],
   "side": [
    {
     "k": "ex",
     "w": "Exemple",
     "t": "Chez Hugo, la métaphore de la nuit fait de l'ignorance la cause du crime : l'école devient lumière."
    }
   ],
   "key": "Situer, suivre, relever, répondre, rapprocher : cinq gestes pour chaque texte.",
   "ns": [
    "hugo-chaque-enfant"
   ]
  },
  {
   "id": "rabelais-adolescence",
   "part": 1,
   "sec": "Rabelais, ch. 11",
   "title": "De l'adolescence de Gargantua",
   "lead": "De trois à cinq ans, Gargantua est élevé « selon les dispositions prises par son père », c'est-à-dire comme tous les petits enfants du pays : boire, manger, dormir.",
   "body": [
    "*Les mouvements du texte*",
    [
     "l. 1-5 : Le programme : « boire, manger et dormir », répété en boucle (permutation des trois verbes).",
     "l. 6-12 : Les habitudes d'un petit animal sale : boue, pipi, caca, morve, soupe (registre scatologique).",
     "l. 12-29 : La fantaisie verbale : des dizaines d'expressions proverbiales prises au pied de la lettre.",
     "l. 29-32 : La chute : il partage l'écuelle des petits chiens de son père (animalisation)."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "il passa ce temps-là comme tous les petits enfants du pays",
     "a": "François Rabelais, Gargantua, chapitre 11"
    },
    {
     "k": "def",
     "w": "Chronique comique en prose",
     "t": "Humanisme"
    }
   ],
   "key": "Cette « non-éducation » n'est pas neutre : laisser faire la nature fabrique un petit animal.",
   "ns": [
    "rabelais-adolescence"
   ]
  },
  {
   "id": "rabelais-adolescence-lecture",
   "part": 1,
   "sec": "Rabelais, ch. 11",
   "title": "Rabelais, ch. 11 : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Énumération / accumulation* : « se vautrait […], se mâchurait le nez, se barbouillait la figure, éculait ses souliers… ». Profusion, désordre, démesure du géant : une vie sans ordre ni but.",
     "*Imparfait d'habitude (itératif)* : « Il se vautrait toujours dans la fange ». Des gestes répétés chaque jour, sans aucun progrès.",
     "*Répétition avec permutation* : « à boire, manger et dormir ; à manger, dormir et boire ; à dormir, boire et manger ». Cercle vicieux : la vie réduite aux besoins du corps."
    ],
    "*Neutre ? Non.* Ne rien transmettre, c'est déjà éduquer : l'enfant est élevé « comme tous les petits enfants du pays », donc *conformé* aux habitudes de son milieu et à ses instincts.",
    "*Émancipe ?* Non : l'enfant est « libre » de tout, mais cette liberté le laisse esclave de ses instincts. C'est le point de départ qui rend nécessaire l'éducation humaniste (ch. 23)."
   ],
   "side": [
    {
     "k": "warn",
     "t": "« Adolescence » ne veut pas dire adolescence : ici, c'est la petite enfance (3 à 5 ans, note 1)."
    }
   ],
   "key": "Ne pas éduquer est aussi un choix : l'enfant abandonné à ses instincts reste animal. Le chapitre prépare, par contraste, l'éloge de l'éducation humaniste.",
   "ns": [
    "rabelais-adolescence"
   ]
  },
  {
   "id": "rabelais-langue",
   "part": 1,
   "sec": "Rabelais",
   "title": "La langue de Rabelais",
   "lead": "Le chapitre 11 joue avec les proverbes ; l'encadré donne le texte original.",
   "body": [
    "Chaque activité de l'enfant est dite par une *expression proverbiale prise au pied de la lettre* : ==l'enfant fait réellement ce que les adultes disent en images==.",
    [
     "« battait froid » : agir à contretemps (il faut battre le fer quand il est chaud).",
     "« écorchait le renard » : vomir.",
     "« battait le chien devant le lion » : châtier un petit devant un puissant."
    ],
    "Du texte original à l'adaptation : l'*orthographe* n'est pas fixée (troys, boyre, petitz), des *mots ont disparu* ou changé de sens (nourrir = élever, instituer = éduquer), la *syntaxe* diffère (« sus » pour sur)."
   ],
   "side": [
    {
     "k": "def",
     "w": "Polysémie",
     "t": "Un mot ou une expression à plusieurs sens : ici, le sens propre et le sens figuré des proverbes."
    }
   ],
   "key": "Rabelais prend les proverbes au pied de la lettre : l'enfant, qui confond les sens, vit à l'envers du monde.",
   "ns": [
    "rabelais-adolescence"
   ]
  },
  {
   "id": "rabelais-ponocrates",
   "part": 1,
   "sec": "Rabelais, ch. 23",
   "title": "L'emploi du temps humaniste de Gargantua",
   "lead": "Une journée type de l'éducation humaniste de Gargantua.",
   "body": [
    "*Les mouvements du texte*",
    [
     "l. 1-15 : Le matin : lever à 4 h, Écriture sainte, répétition aux « lieux secrets », observation du ciel, habillage en révisant, trois heures de lecture, jeux et exercices.",
     "l. 16-30 : Le dîner (repas de midi) : lecture de prouesses, conversation savante sur la nature des aliments, livres apportés à table.",
     "l. 31-45 : Après le repas : cure-dents, cantiques, cartes pour l'arithmétique, puis géométrie, astronomie, musique."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "Tout leur jeu n'était qu'en liberté",
     "a": "François Rabelais, Gargantua, chapitre 23"
    },
    {
     "k": "def",
     "w": "Chronique comique en prose",
     "t": "Humanisme"
    }
   ],
   "key": "Éducation non neutre : elle transmet des valeurs et forme un prince.",
   "ns": [
    "rabelais-ponocrates"
   ]
  },
  {
   "id": "rabelais-ponocrates-lecture",
   "part": 1,
   "sec": "Rabelais, ch. 23",
   "title": "Rabelais, ch. 23 : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Imparfait d'habitude* : « S'éveillait donc Gargantua environ quatre heures du matin ». Une routine répétée chaque jour.",
     "*Connecteurs temporels* : « Puis », « Ce fait », « Au commencement », « Après ». un emploi du temps minuté, méthodique, sans temps mort.",
     "*Énumérations* : « du pain, du vin, de l'eau, du sel, des viandes, poissons, fruits… » ; « Pline, Athénée, Dioscorides… ». Abondance du savoir encyclopédique."
    ],
    "*Neutre ? Non.* Ponocrates transmet une *vision du monde* : piété évangélique (Bible, prières, cantiques), vertu, admiration des Anciens, maîtrise de soi.",
    "*Émancipe ?* Oui : la curiosité est « éveillée », Gargantua raisonne (« cas pratiques »), discute, observe ; il devient plus savant que les médecins. Mais c'est une émancipation *très encadrée* : chaque minute est réglée par le maître."
   ],
   "side": [
    {
     "k": "warn",
     "t": "Ponocrates (précepteur humaniste) ≠ Thubal Holoferne (sophiste, mauvais maître). Anagnostes = le page qui lit. Séraphin Calobarsy = le médecin."
    }
   ],
   "key": "L'éducation humaniste n'est pas neutre : elle porte un idéal (l'homme complet, savant et pieux) et occupe toute la vie de l'élève.",
   "ns": [
    "rabelais-ponocrates"
   ]
  },
  {
   "id": "rousseau-perfectibilite",
   "part": 2,
   "sec": "Rousseau",
   "title": "L'homme : l'être « perfectible »",
   "lead": "L'animal obéit à la Nature ; l'homme peut acquiescer ou résister : il est libre.",
   "body": [
    "*Les mouvements du texte*",
    [
     "l. 1-4 : 1er critère, la liberté : la Bête obéit, l'homme peut « acquiescer ou résister ».",
     "l. 5-13 : 2e critère, incontestable : la perfectibilité ; l'animal, lui, est fixé.",
     "l. 13-18 : Contre-épreuve : seul l'homme peut devenir « imbécile » et retomber « plus bas que la bête ».",
     "l. 18-23 : Conclusion pessimiste : la perfectibilité, « source de tous les malheurs de l'homme »."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "c'est la faculté de se perfectionner",
     "a": "Jean-Jacques Rousseau, Discours sur l'origine et les fondements de l'inégalité parmi les hommes"
    },
    {
     "k": "def",
     "w": "Discours",
     "t": "Lumières"
    }
   ],
   "key": "Pour l'éducation : l'homme est éducable, mais l'éducation n'est pas neutre : elle peut élever ou corrompre.",
   "ns": [
    "rousseau-perfectibilite"
   ]
  },
  {
   "id": "rousseau-perfectibilite-lecture",
   "part": 2,
   "sec": "Rousseau",
   "title": "Rousseau : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Comparaison / antithèse homme-animal* : « La Nature commande à tout animal, et la Bête obéit. L'homme éprouve la même impression, mais… ». L'homme est défini par différence avec l'animal.",
     "*Définition mise en valeur* : « c'est la faculté de se perfectionner ». ",
     "*Parallélisme individu / espèce* : « au bout de quelques mois […] au bout de mille ans ». L'animal est figé, dans sa vie comme dans l'histoire de son espèce."
    ],
    "*Neutre ? Non.* Si l'homme est perfectible, ce qu'il devient dépend des circonstances, de la société, de l'éducation. L'éducation est donc décisive : elle peut *développer* ses facultés ou le *dénaturer*.",
    "*Émancipe ?* La perfectibilité est la condition de la liberté et du progrès, mais elle peut aussi rendre l'homme malheureux et tyrannique. Éduquer, c'est guider cette faculté ambivalente."
   ],
   "side": [
    {
     "k": "ex",
     "w": "À relever",
     "t": "Majuscule : l'animal en général, qui obéit sans choisir. S'oppose à l'homme libre."
    },
    {
     "k": "warn",
     "t": "« Perfectibilité » ≠ perfection : c'est une capacité à se perfectionner, qui peut aussi mener à la régression."
    }
   ],
   "key": "La perfectibilité rend l'éducation possible et nécessaire, car rien n'est donné d'avance à l'homme ; mais ce qu'elle développe peut être bon ou mauvais.",
   "ns": [
    "rousseau-perfectibilite"
   ]
  },
  {
   "id": "balzac-lambert",
   "part": 3,
   "sec": "Balzac",
   "title": "Une discipline excessive",
   "lead": "Privé de l'air des campagnes, Lambert s'attriste ; il rêve en regardant les arbres et les nuages, et le Régent l'humilie : « Vous ne faites rien, Lambert ! ».",
   "body": [
    "*Les mouvements du texte*",
    [
     "l. 1-7 : Lambert, privé de la nature, rêve pendant l'étude et subit l'humiliation du Régent : « Vous ne faites rien, Lambert ! ».",
     "l. 7-13 : L'engrenage des pensums : plus de récréations, pas « six jours de liberté » en deux ans ; les livres évitent l'« abrutissement complet ».",
     "l. 13-15 : Généralisation critique : le « régime pénitentiaire » des collèges doit être réformé.",
     "l. 15-20 : La ruse des deux amis (leur mémoire) et l'arbitraire des punitions."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "Vous ne faites rien, Lambert !",
     "a": "Honoré de Balzac, Louis Lambert"
    },
    {
     "k": "def",
     "w": "Roman",
     "t": "Réalisme"
    }
   ],
   "key": "L'école n'est pas neutre : son moule brime le génie et l'imagination.",
   "ns": [
    "balzac-lambert"
   ]
  },
  {
   "id": "balzac-lambert-lecture",
   "part": 3,
   "sec": "Balzac",
   "title": "Balzac : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Opposition nature / collège* : « l'air pur et parfumé des campagnes » ; « le feuillage des arbres ou les nuages du ciel ». Liberté du dehors contre enfermement ; Lambert rêveur (sensibilité romantique).",
     "*Discours direct et reprise en italique* : « Vous ne faites rien, Lambert ! » ; « Ce : Vous ne faites rien, était… ». La phrase du maître est répétée et commentée : une humiliation qui blesse.",
     "*Métaphore* : « un coup d'épingle qui blessait Louis au cœur ». Douleur morale d'un enfant sensible face à un maître qui ne le comprend pas."
    ],
    "*Neutre ? Non.* Le collège impose l'obéissance et un modèle unique d'élève ; il punit la rêverie et l'originalité. Sa discipline est une *idéologie de la contrainte*.",
    "*Émancipe ?* Non : elle mène à l'« abrutissement complet ». L'émancipation vient d'ailleurs : les *livres* choisis librement et l'amitié. Balzac réclame une réforme de l'enseignement."
   ],
   "side": [
    {
     "k": "warn",
     "t": "Le narrateur n'est pas Louis Lambert : c'est son ami (« Nous fûmes, Lambert et moi… »), double de Balzac."
    }
   ],
   "key": "L'éducation n'est pas neutre : ses méthodes (punir, faire réciter) façonnent ou brisent les esprits.",
   "ns": [
    "balzac-lambert"
   ]
  },
  {
   "id": "flaubert-bovary",
   "part": 3,
   "sec": "Flaubert",
   "title": "Le « nouveau » (incipit)",
   "lead": "« Nous étions à l'étude » quand le Proviseur amène un « nouveau », recommandé à M. Roger, le maître d'études.",
   "body": [
    "*Les mouvements du texte*",
    [
     "l. 1-6 : Entrée du nouveau avec le Proviseur ; M. Roger, maître d'études.",
     "l. 7-19 : Portrait du « gars de la campagne », maladroit et appliqué ; le rituel des casquettes (« le genre »).",
     "l. 20-29 : Description de la casquette « d'ordre composite ».",
     "l. 30-37 : La casquette tombe : premiers rires ; le « casque » du professeur.",
     "l. 38-60 : « Charbovari » : vacarme, pensums, ridiculus sum.",
     "l. 61-70 : Retour au calme : un élève appliqué mais médiocre, d'origine modeste."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "c'était là le genre",
     "a": "Gustave Flaubert, Madame Bovary, début de la première partie"
    },
    {
     "k": "def",
     "w": "Roman",
     "t": "Réalisme"
    }
   ],
   "key": "L'école n'est pas neutre : elle impose la conformité et stigmatise l'élève différent.",
   "ns": [
    "flaubert-bovary"
   ]
  },
  {
   "id": "flaubert-bovary-lecture",
   "part": 3,
   "sec": "Flaubert",
   "title": "Flaubert : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Narrateur collectif « nous »* : « Nous étions à l'étude ». Point de vue des élèves : Charles est vu de l'extérieur, comme un objet de curiosité et de moquerie.",
     "*Description accumulative et satirique* : « une de ces coiffures d'ordre composite, où l'on retrouve les éléments du bonnet à poil, du chapska, du chapeau rond… ». La casquette ridicule devient le symbole de Charles : disparate, maladroit, sans goût.",
     "*Comparaison dévalorisante* : « sa laideur muette a des profondeurs d'expression comme le visage d'un imbécile ». L'objet annonce le personnage : laid, muet, un peu bête."
    ],
    "*Neutre ? Non.* La classe a ses codes (« c'était là le genre ») : qui ne s'y conforme pas est moqué. Le professeur, au lieu de protéger l'élève, rit avec la classe puis le punit (ridiculus sum).",
    "*Émancipe ?* Non : Charles travaille « en conscience » mais reste sans « élégance » ; l'école le classe et le marque."
   ],
   "side": [
    {
     "k": "ex",
     "w": "À relever",
     "t": "La moquerie vise l'origine sociale et rurale de Charles."
    },
    {
     "k": "warn",
     "t": "L'incipit ne parle pas d'Emma : il présente Charles, son futur mari."
    }
   ],
   "key": "L'école n'est pas neutre : elle impose des codes sociaux, et l'élève qui ne les maîtrise pas est exclu par le groupe.",
   "ns": [
    "flaubert-bovary"
   ]
  },
  {
   "id": "hugo-chaque-enfant",
   "part": 4,
   "sec": "Hugo",
   "title": "Éduquer pour intégrer l'homme à la société",
   "lead": "Instruire un enfant, c'est gagner un homme.",
   "body": [
    "*Les mouvements du texte*",
    [
     "v. 1-7 : Thèse et preuve : l'ignorance mène au bagne (« L'ignorance est la nuit qui commence l'abîme »).",
     "v. 8-14 : L'école sacrée et lumineuse ; appel aux éducateurs à l'impératif (« Marchez, la lampe en main »).",
     "v. 15-19 : Sans enseignement : des « hommes animaux, têtes inachevées », aveugles dans le monde moral.",
     "v. 20-26 : Devoir collectif (« Allumons les esprits ») et maxime finale : l'école change le cuivre en or."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "L'ignorance est la nuit qui commence l'abîme.",
     "a": "Victor Hugo, « Écrit après la visite d'un bagne », Les Quatre Vents de l'esprit"
    },
    {
     "k": "def",
     "w": "Poème argumentatif",
     "t": "Romantisme · poésie engagée"
    }
   ],
   "key": "L'éducation n'est pas neutre, elle est morale et politique : elle « gagne » des hommes à la société et prévient le crime.",
   "ns": [
    "hugo-chaque-enfant"
   ]
  },
  {
   "id": "hugo-chaque-enfant-lecture",
   "part": 4,
   "sec": "Hugo",
   "title": "Hugo : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Vers-thèse (maxime) et parallélisme* : « Chaque enfant qu'on enseigne est un homme qu'on gagne. ». Formule frappante et facile à retenir : instruire = gagner un homme à la société.",
     "*Argument chiffré* : « Quatre-vingt-dix voleurs sur cent qui sont au bagne / Ne sont jamais allés à l'école une fois ». Preuve concrète du lien entre ignorance et crime.",
     "*Métaphore filée lumière / ténèbres* : « L'ignorance est la nuit qui commence l'abîme » ; « Allumons les esprits ». Le savoir éclaire, l'ignorance aveugle : l'opposition structure le poème."
    ],
    "*Neutre ? Non.* Pour Hugo, l'instruction est une arme *morale* (chaque lettre contient « une vertu ») et *politique* (lutter contre le crime, former des citoyens). Elle est même sacralisée.",
    "*Émancipe ?* Oui : elle arrache l'homme à la « nuit », à l'instinct et au crime ; penser, c'est vivre. Mais cette émancipation a une visée sociale : « gagner » des hommes à la société."
   ],
   "side": [
    {
     "k": "ex",
     "w": "À relever",
     "t": "Le premier vers annonce toute l'argumentation."
    },
    {
     "k": "warn",
     "t": "1881 = publication du recueil ; le poème est daté de 1853 (Jersey, exil)."
    }
   ],
   "key": "Pour Hugo, l'éducation n'est pas neutre : elle moralise. Instruire, c'est rendre raisonnable et honnête.",
   "ns": [
    "hugo-chaque-enfant"
   ]
  },
  {
   "id": "ferry-lettre",
   "part": 4,
   "sec": "Ferry",
   "title": "L'éducation morale de la nation, une priorité",
   "lead": "La loi du 28 mars a deux dispositions complémentaires : elle retire du programme tout dogme particulier et place au premier rang l'enseignement moral et civique.",
   "body": [
    "*Les mouvements du texte*",
    [
     "l. 1-4 : Les deux dispositions de la loi du 28 mars : pas de dogme / la morale au premier rang.",
     "l. 5-11 : Séparer l'école de l'Église : croyances (familles, Église) ≠ connaissances (école).",
     "l. 12-15 : Fonder une éducation nationale sur le devoir et le droit.",
     "l. 15-22 : Le rôle de l'instituteur : l'enseignement moral fait la dignité de sa profession."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "L'instruction religieuse appartient aux familles et à l'Église, l'instruction morale à l'école.",
     "a": "Jules Ferry, « Lettre aux instituteurs »"
    }
   ],
   "key": "École neutre religieusement mais pas neutre moralement ni politiquement : elle transmet une morale commune et forme des citoyens républicains.",
   "ns": [
    "ferry-lettre"
   ]
  },
  {
   "id": "ferry-lettre-lecture",
   "part": 4,
   "sec": "Ferry",
   "title": "Ferry : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Adresse directe* : « c'est sur vous, Monsieur, que les pouvoirs publics ont compté ». Lettre officielle qui implique personnellement chaque instituteur.",
     "*Structure logique* : « d'une part… d'autre part » ; « Sans doute… Mais… » ; « Au contraire ». Argumentation rigoureuse, avec concession puis réfutation.",
     "*Antithèse croyances / connaissances* : « personnelles, libres et variables » / « communes et indispensables à tous ». Définition de la laïcité scolaire."
    ],
    "*Neutre ? Oui et non.* Neutre *religieusement* : aucun dogme, respect de la liberté de conscience des maîtres et des élèves. Mais *pas neutre moralement ni politiquement* : l'école transmet la morale du devoir et du droit, fonde une « éducation nationale » et forme des républicains.",
    "*Émancipe ?* Oui par le savoir et la liberté de conscience ; mais elle conforme aussi à une morale commune et aux valeurs de la nation (et, à l'époque, à l'idéologie coloniale)."
   ],
   "side": [
    {
     "k": "warn",
     "t": "Loi du 16 juin 1881 (gratuité) ≠ loi du 28 mars 1882 (obligation + laïcité) ≠ lettre du 17 novembre 1883."
    }
   ],
   "key": "Neutre sur le plan religieux, mais pas sur le plan moral et civique : l'école laïque transmet des valeurs communes et laisse les croyances à la vie privée.",
   "ns": [
    "ferry-lettre"
   ]
  },
  {
   "id": "peguy-hussards",
   "part": 4,
   "sec": "Péguy",
   "title": "Le mythe républicain",
   "lead": "Les jeunes maîtres de Péguy étaient « beaux comme des hussards noirs » : sveltes, sévères, sanglés, sérieux, un peu tremblants de leur soudaine toute-puissance.",
   "body": [
    "*Les mouvements du texte*",
    [
     "l. 1-3 : Portrait des jeunes maîtres : « beaux comme des hussards noirs ».",
     "l. 3-11 : Description de l'uniforme noir à liseré et palmes violettes : un « uniforme civique ».",
     "l. 11-15 : Éloge de l'uniforme noir ; les maîtres, « enfants », « hussards » et « nourrissons » de la République.",
     "l. 15-22 : L'École normale, « régiment inépuisable », « dépôt » de jeunesse et de civisme."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "Sveltes ; sévères ; sanglés.",
     "a": "Charles Péguy, L'Argent"
    },
    {
     "k": "def",
     "w": "Essai polémique en prose",
     "t": "Écrivain engagé de la Belle Époque · mythe de l'école républicaine"
    }
   ],
   "key": "C'est un mythe républicain : l'école est une institution militante, presque militaire et religieuse, qui diffuse les valeurs de la République.",
   "ns": [
    "peguy-hussards"
   ]
  },
  {
   "id": "peguy-hussards-lecture",
   "part": 4,
   "sec": "Péguy",
   "title": "Péguy : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Comparaison puis métaphore filée militaire* : « beaux comme des hussards noirs » ; « régiment inépuisable » ; « dépôt ». Les instituteurs sont les soldats de la République.",
     "*Phrases nominales, rythme ternaire, allitération en [s]* : « Sveltes ; sévères ; sanglés. ». Rythme martial, portrait saisissant.",
     "*Description symbolique* : « un long pantalon noir […] avec un liseré violet » ; « deux croisements de palmes violettes ». Noir = sévérité ; violet = sacré (évêques) et enseignement primaire."
    ],
    "*Neutre ? Non.* Les instituteurs sont des « hussards » au service de la République : l'école est une institution *militante*, chargée de diffuser et d'enraciner les valeurs républicaines.",
    "*Émancipe ?* Pour Péguy, oui : l'enfant pauvre d'Orléans, boursier, est devenu normalien grâce à cette école. Mais l'image est idéalisée : c'est un *mythe*, qui inspire le respect de l'institution."
   ],
   "side": [
    {
     "k": "warn",
     "t": "« Hussards noirs » = les instituteurs (élèves-maîtres des écoles normales), pas des soldats."
    }
   ],
   "key": "L'école républicaine n'est pas neutre : ses maîtres sont formés pour enraciner les valeurs de la République, comme une armée.",
   "ns": [
    "peguy-hussards"
   ]
  },
  {
   "id": "camus-maitre",
   "part": 5,
   "sec": "Camus",
   "title": "Hommage au maître",
   "lead": "La gratitude d'un ancien élève envers l'instituteur qui a changé sa vie.",
   "body": [
    "*Les mouvements du texte*",
    [
     "Lettre : 1) L'honneur du Nobel et la « première pensée » pour le maître ; 2) sans vous, rien ; 3) une influence toujours vivante ; 4) « Je vous embrasse, de toutes mes forces. »",
     "Premier Homme : 1) La faim de la découverte, contre le gavage ; 2) être considéré, jugé digne ; 3) un maître proche mais intransigeant sur les valeurs."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "la faim de la découverte",
     "a": "Albert Camus, « Lettre à son instituteur » (1957) et Le Premier Homme (roman inachevé)"
    },
    {
     "k": "def",
     "w": "Lettre privée + roman autobiographique inachevé",
     "t": "Absurde et révolte · humanisme"
    }
   ],
   "key": "L'école n'est pas neutre mais elle émancipe : elle arrache l'enfant pauvre à son destin et lui ouvre le monde.",
   "ns": [
    "camus-maitre"
   ]
  },
  {
   "id": "camus-maitre-lecture",
   "part": 5,
   "sec": "Camus",
   "title": "Camus : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Anaphore* : « Sans vous, sans cette main affectueuse […], sans votre enseignement ». Dette totale : tout vient du maître.",
     "*Métonymie et opposition* : « main affectueuse » tendue « au petit enfant pauvre ». Le geste du maître et la pauvreté de l'enfant.",
     "*Permanence* : « toujours vivants » ; « n'a pas cessé d'être votre reconnaissant élève ». La reconnaissance dure toute la vie."
    ],
    "*Neutre ? Non.* M. Bernard transmet des valeurs claires : il condamne « le vol, la délation, l'indélicatesse, la malpropreté ». L'école forme moralement.",
    "*Émancipe ?* Oui : c'est le texte le plus émancipateur du corpus. L'école éveille la curiosité, donne de la dignité et permet l'ascension sociale (bourse, lycée, Nobel). Le maître est une figure paternelle pour un enfant sans père."
   ],
   "side": [
    {
     "k": "ex",
     "w": "À relever",
     "t": "Qui fait quoi : le maître juge les élèves dignes (« on ») et partage sa vie avec eux (« il »)."
    },
    {
     "k": "warn",
     "t": "M. Bernard = personnage du roman ; Louis Germain = l'instituteur réel de Camus."
    }
   ],
   "key": "L'éducation n'est pas neutre : le maître transmet aussi des valeurs et une considération qui émancipent.",
   "ns": [
    "camus-maitre"
   ]
  },
  {
   "id": "arendt-crise",
   "part": 5,
   "sec": "Arendt",
   "title": "Préparer l'enfant au monde",
   "lead": "Le problème moderne : l'éducation ne peut faire fi de l'autorité ni de la tradition, mais elle doit s'exercer dans un monde qui n'est plus structuré par elles.",
   "body": [
    "*Les mouvements du texte*",
    [
     "l. 1-7 : Le paradoxe moderne (« cependant ») et la responsabilité de tous les adultes.",
     "l. 7-11 : Autorité et rapport au passé : valables au seul domaine de l'éducation.",
     "l. 12-17 : Conséquence 1 : apprendre ce qu'est le monde, un monde vieux (donc tourné vers le passé).",
     "l. 17-24 : Conséquence 2 : la ligne entre enfants et adultes ne doit pas devenir un mur."
    ]
   ],
   "side": [
    {
     "k": "q",
     "t": "l'éducation ne peut faire fi de l'autorité, ni de la tradition",
     "a": "Hannah Arendt, « La crise de l'éducation », La Crise de la culture"
    },
    {
     "k": "def",
     "w": "Essai de philosophie politique",
     "t": "Philosophie politique du XXe siècle"
    }
   ],
   "key": "L'éducation n'est pas neutre : elle est « conservatrice », mais pour protéger la nouveauté de chaque enfant, qui renouvellera le monde.",
   "ns": [
    "arendt-crise"
   ]
  },
  {
   "id": "arendt-crise-lecture",
   "part": 5,
   "sec": "Arendt",
   "title": "Arendt : procédés et enjeu",
   "lead": "Comment le texte agit, et ce qu'il dit de l'éducation.",
   "body": [
    [
     "*Connecteur d'opposition* : « cependant » marque le paradoxe central : l'éducation a besoin d'autorité et de tradition dans un monde qui n'en a plus.",
     "*Construction « pas seulement… mais »* : la responsabilité n'appartient pas seulement aux professeurs, mais à chacun des adultes.",
     "*Modalisation* : « devons », « doivent », « il faudrait », « devrait » : Arendt prescrit ce que l'éducation doit être."
    ],
    "*Neutre ? Non.* Éduquer suppose une *autorité* et un rapport au *passé* : l'école choisit ce qu'elle transmet du monde. Mais Arendt limite ce rôle : l'école ne doit pas inculquer « l'art de vivre » (une morale ou une politique) ; elle fait connaître le monde.",
    "*Émancipe ?* Oui, à long terme : en transmettant le monde, elle prépare les enfants à le *renouveler*. L'autonomie ne se décrète pas : un enfant laissé à lui-même n'est pas libéré, il est abandonné."
   ],
   "side": [
    {
     "k": "warn",
     "t": "« La crise de l'éducation » est un essai repris dans le recueil La Crise de la culture."
    }
   ],
   "key": "L'éducation n'est pas neutre : elle transmet un monde déjà là, avec son autorité et sa tradition, et c'est la responsabilité des adultes.",
   "ns": [
    "arendt-crise"
   ]
  },
  {
   "id": "duel-rab11-rab23",
   "part": 6,
   "sec": "Comparer",
   "title": "La nature ou la méthode",
   "lead": "Mêmes outils (imparfait, énumération), sens opposé : sans méthode l'enfant reste une bête ; avec la méthode humaniste, il devient un homme complet.",
   "body": [
    "*Rabelais, ch. 11* · De l'adolescence de Gargantua",
    [
     "Enfance livrée à ses instincts : boire, manger, dormir",
     "Énumération désordonnée, registre scatologique",
     "Imparfait d'habitude : une routine sans progrès",
     "L'enfant finit avec les chiens (animalisation)"
    ],
    "*Rabelais, ch. 23* · L'emploi du temps humaniste de Gargantua",
    [
     "Journée réglée dès 4 h du matin par Ponocrates",
     "Énumérations savantes (aliments, auteurs antiques)",
     "Imparfait d'habitude : une routine qui fait progresser",
     "L'élève dépasse les médecins (humanisation)"
    ]
   ],
   "side": [],
   "key": "Mêmes outils (imparfait, énumération), sens opposé : sans méthode l'enfant reste une bête ; avec la méthode humaniste, il devient un homme complet.",
   "ns": [
    "rabelais-adolescence",
    "rabelais-ponocrates"
   ]
  },
  {
   "id": "duel-bal-cam",
   "part": 6,
   "sec": "Comparer",
   "title": "Le maître qui écrase, le maître qui élève",
   "lead": "Deux souvenirs autobiographiques d'école : l'un dénonce une discipline qui étouffe le génie, l'autre célèbre un maître qui émancipe.",
   "body": [
    "*Balzac* · Une discipline excessive",
    [
     "Le Régent humilie : « Vous ne faites rien, Lambert ! »",
     "Pensums, récréations supprimées, « régime pénitentiaire »",
     "Risque d'« abrutissement complet »",
     "Le salut vient des livres, hors de la classe"
    ],
    "*Camus* · Hommage au maître",
    [
     "M. Bernard considère : on juge les élèves « dignes de découvrir le monde »",
     "« La faim de la découverte » ; le maître partage sa vie",
     "Ascension de l'enfant pauvre jusqu'au Nobel",
     "Le salut vient de la classe elle-même"
    ]
   ],
   "side": [],
   "key": "Deux souvenirs autobiographiques d'école : l'un dénonce une discipline qui étouffe le génie, l'autre célèbre un maître qui émancipe.",
   "ns": [
    "balzac-lambert",
    "camus-maitre"
   ]
  },
  {
   "id": "duel-flo-cam",
   "part": 6,
   "sec": "Comparer",
   "title": "L'enfant modeste : moqué ou relevé",
   "lead": "Même point de départ (un enfant modeste arrive à l'école), deux destins : l'école qui exclut, l'école qui intègre.",
   "body": [
    "*Flaubert* · Le « nouveau » (incipit)",
    [
     "Charles, garçon de la campagne, moqué pour sa casquette et son nom",
     "Le professeur rit avec la classe et punit (ridiculus sum)",
     "Point de vue du « nous » moqueur",
     "Conformité et stigmatisation"
    ],
    "*Camus* · Hommage au maître",
    [
     "Le « petit enfant pauvre » d'Alger, aidé par la « main affectueuse »",
     "Le maître tend la main et élève",
     "Point de vue reconnaissant de l'ancien élève",
     "Considération et émancipation"
    ]
   ],
   "side": [],
   "key": "Même point de départ (un enfant modeste arrive à l'école), deux destins : l'école qui exclut, l'école qui intègre.",
   "ns": [
    "flaubert-bovary",
    "camus-maitre"
   ]
  },
  {
   "id": "duel-hug-fer",
   "part": 6,
   "sec": "Comparer",
   "title": "Le poème et la loi",
   "lead": "Tous deux font de l'école une mission morale et civique ; Hugo l'exalte en poète (sacré, lumière), Ferry l'organise en homme d'État (droit, devoir, laïcité).",
   "body": [
    "*Hugo* · Éduquer pour intégrer l'homme à la société",
    [
     "Poème lyrique et argumentatif (alexandrins, impératifs)",
     "L'école « sanctuaire autant que la chapelle » : sacralisation",
     "L'instruction prévient le crime",
     "Écrit en exil (1853), publié en 1881"
    ],
    "*Ferry* · L'éducation morale de la nation, une priorité",
    [
     "Lettre officielle, argumentation administrative",
     "L'école séparée de l'Église : laïcité",
     "L'instruction morale fonde une éducation nationale",
     "Signée par le ministre (1883)"
    ]
   ],
   "side": [],
   "key": "Tous deux font de l'école une mission morale et civique ; Hugo l'exalte en poète (sacré, lumière), Ferry l'organise en homme d'État (droit, devoir, laïcité).",
   "ns": [
    "hugo-chaque-enfant",
    "ferry-lettre"
   ]
  },
  {
   "id": "duel-fer-peg",
   "part": 6,
   "sec": "Comparer",
   "title": "La loi et le mythe",
   "lead": "Ferry pose les règles de l'école laïque ; Péguy en fait un mythe qui inspire le respect. Les deux montrent une école au service de la République, donc non neutre.",
   "body": [
    "*Ferry* · L'éducation morale de la nation, une priorité",
    [
     "La loi : dispositions, croyances / connaissances",
     "L'instituteur, éducateur moral chargé par les pouvoirs publics",
     "Argumentation raisonnée",
     "1883 : le cadre"
    ],
    "*Péguy* · Le mythe républicain",
    [
     "Le mythe : des maîtres « beaux comme des hussards noirs »",
     "L'instituteur, soldat de la République en uniforme",
     "Éloge lyrique et nostalgique",
     "1913 : le souvenir idéalisé de 1880"
    ]
   ],
   "side": [],
   "key": "Ferry pose les règles de l'école laïque ; Péguy en fait un mythe qui inspire le respect. Les deux montrent une école au service de la République, donc non neutre.",
   "ns": [
    "ferry-lettre",
    "peguy-hussards"
   ]
  },
  {
   "id": "duel-rou-are",
   "part": 6,
   "sec": "Comparer",
   "title": "Perfectibilité et transmission",
   "lead": "Rousseau pense ce que l'éducation peut faire de l'homme, le meilleur et le pire ; Arendt, ce que les adultes doivent transmettre pour que les enfants puissent renouveler le monde.",
   "body": [
    "*Rousseau* · L'homme : l'être « perfectible »",
    [
     "L'homme se fait par ses facultés : la perfectibilité",
     "Le progrès peut corrompre : méfiance envers la société",
     "La liberté de l'homme face à l'instinct",
     "1755, Lumières (critique du progrès)"
    ],
    "*Arendt* · Préparer l'enfant au monde",
    [
     "L'enfant est un nouveau venu dans un monde plus vieux que lui",
     "L'école doit transmettre le monde : respect de la tradition",
     "L'autorité est nécessaire en éducation",
     "1958, philosophie politique (crise de l'autorité)"
    ]
   ],
   "side": [],
   "key": "Rousseau pense ce que l'éducation peut faire de l'homme, le meilleur et le pire ; Arendt, ce que les adultes doivent transmettre pour que les enfants puissent renouveler le monde.",
   "ns": [
    "rousseau-perfectibilite",
    "arendt-crise"
   ]
  }
 ],
 "notions": {
  "rabelais-adolescence": {
   "part": 1,
   "title": "Rabelais, ch. 11 · De l'adolescence de Gargantua",
   "essentiel": "Cette « non-éducation » n'est pas neutre : laisser faire la nature fabrique un petit animal. Par contraste, elle prépare l'éducation humaniste du ch. 23 (Ponocrates).",
   "retenir": [
    "Rabelais (v. 1483/1494-1553), moine devenu médecin, grand humaniste de la Renaissance. Gargantua paraît à Lyon en 1534 ou 1535, après Pantagruel (1532), sous le pseudonyme-anagramme Alcofribas Nasier.",
    "De 3 à 5 ans, Gargantua vit « comme tous les petits enfants du pays » : boire, manger, dormir, formule répétée trois fois en changeant l'ordre. Aucun maître, aucune méthode : l'enfant suit ses besoins.",
    "Procédés : énumération interminable à l'imparfait d'habitude, registre bas et scatologique, proverbes pris au pied de la lettre (sens propre / sens figuré : « mettait la charrue avant les bœufs », « battait froid »…).",
    "Ton ironique et satirique : à la fin, l'enfant mange dans l'écuelle des petits chiens de son père : animalisation. Sans éducation, l'enfant reste une petite bête."
   ],
   "citation": "à boyre, manger et dormir ; à manger, dormir et boyre ; à dormir, boyre et manger",
   "piege": "« Adolescence » ne veut pas dire adolescence : ici, c'est la petite enfance (3 à 5 ans, note 1).",
   "video": "François Rabelais Gargantua, chapitre 11 analyse",
   "link": "#/hlp/texte/rabelais-adolescence",
   "linkLabel": "Texte étudié : De l'adolescence de Gargantua"
  },
  "rabelais-ponocrates": {
   "part": 1,
   "title": "Rabelais, ch. 23 · L'emploi du temps humaniste de Gargantua",
   "essentiel": "Éducation non neutre : elle transmet des valeurs (piété, vertu, savoir) et forme un prince ; elle émancipe (curiosité, jugement) mais encadre chaque minute.",
   "retenir": [
    "Gargantua, d'abord abruti par le précepteur « sophiste » Thubal Holoferne, est confié au précepteur humaniste Ponocrates (« bourreau de travail »), qui le fait purger par le médecin Séraphin Calobarsy (anagramme de l'auteur) puis éveille sa curiosité.",
    "Emploi du temps encyclopédique dès 4 heures du matin : Écriture sainte lue par le page Anagnostes, observation du ciel, répétition des leçons, « trois bonnes heures » de lecture, jeux de balle, repas savants, cartes pour l'arithmétique, géométrie, astronomie, musique.",
    "Procédés : imparfait d'habitude, connecteurs temporels (Puis, Ce fait, Au commencement, Après), énumérations (aliments, auteurs antiques), hyperboles. Titre du chapitre (1542) : Gargantua « ne perdait heure du jour ».",
    "Idéal humaniste : savoir universel, retour aux Anciens (Pline, Galien, Aristote…), équilibre du corps et de l'esprit, foi évangélique (la Bible lue directement), pédagogie active (observer, discuter, apprendre en jouant)."
   ],
   "citation": "S'éveillait donc Gargantua environ quatre heures du matin.",
   "piege": "Ponocrates (précepteur humaniste) ≠ Thubal Holoferne (sophiste, mauvais maître). Anagnostes = le page qui lit. Séraphin Calobarsy = le médecin.",
   "video": "François Rabelais Gargantua, chapitre 23 analyse",
   "link": "#/hlp/texte/rabelais-ponocrates",
   "linkLabel": "Texte étudié : L'emploi du temps humaniste de Gargantua"
  },
  "rousseau-perfectibilite": {
   "part": 2,
   "title": "Rousseau · L'homme : l'être « perfectible »",
   "essentiel": "Pour l'éducation : l'homme est éducable (rien n'est fixé à la naissance), mais l'éducation n'est pas neutre : elle peut élever ou corrompre. D'où, dans l'Émile, une éducation « négative » qui protège l'enfant.",
   "retenir": [
    "Rousseau (1712-1778), philosophe genevois des Lumières mais critique du progrès. Discours sur l'origine et les fondements de l'inégalité parmi les hommes (1755) ; plus tard Émile ou De l'éducation et Du contrat social (1762).",
    "Deux différences entre l'homme et l'animal : la liberté (« la Bête obéit » à la Nature ; l'homme peut « acquiescer ou résister ») et surtout la perfectibilité, « la faculté de se perfectionner », dans l'individu comme dans l'espèce.",
    "L'animal est fixé : l'individu est complet en quelques mois, l'espèce ne change pas en mille ans. L'homme progresse… mais peut régresser « plus bas que la bête » (vieillesse, accidents).",
    "Conclusion pessimiste : la perfectibilité est « la source de tous les malheurs de l'homme » ; elle l'arrache à l'état de nature et fait de lui « le tyran de lui-même et de la nature »."
   ],
   "citation": "La Nature commande à tout animal, et la Bête obéit.",
   "piege": "« Perfectibilité » ≠ perfection : c'est une capacité à se perfectionner, qui peut aussi mener à la régression.",
   "video": "Jean-Jacques Rousseau Discours sur l'origine et les fondements de l'inégalité parmi les hommes (1re partie) analyse",
   "link": "#/hlp/texte/rousseau-perfectibilite",
   "linkLabel": "Texte étudié : L'homme : l'être « perfectible »"
  },
  "balzac-lambert": {
   "part": 3,
   "title": "Balzac · Une discipline excessive",
   "essentiel": "L'école n'est pas neutre : son moule brime le génie et l'imagination ; seuls les livres de la bibliothèque sauvent l'esprit d'un « abrutissement complet ».",
   "retenir": [
    "Balzac (1799-1850), géant du roman réaliste, auteur de La Comédie humaine. Enfant, il a été pensionnaire au collège des Oratoriens de Vendôme (1807-1813), d'où il est sorti malade.",
    "Louis Lambert (1832, remanié jusqu'en 1835), roman d'inspiration autobiographique des Études philosophiques : le narrateur raconte son amitié au collège avec Louis Lambert, élève surdoué qui finira fou.",
    "L'extrait dénonce une discipline excessive : humiliation (« Vous ne faites rien, Lambert ! », « un coup d'épingle » au cœur), pensums qui suppriment les récréations, collège comparé à un « régime pénitentiaire » (une prison).",
    "Procédés : champ lexical de la privation et de l'enfermement, opposition nature (air pur, feuillage, nuages) / collège, hyperbole (pas « six jours de liberté » en deux ans), passage du récit au discours critique (« exigera-t-il »)."
   ],
   "citation": "Vous ne faites rien, Lambert !",
   "piege": "Le narrateur n'est pas Louis Lambert : c'est son ami (« Nous fûmes, Lambert et moi… »), double de Balzac.",
   "video": "Honoré de Balzac Louis Lambert analyse",
   "link": "#/hlp/texte/balzac-lambert",
   "linkLabel": "Texte étudié : Une discipline excessive"
  },
  "flaubert-bovary": {
   "part": 3,
   "title": "Flaubert · Le « nouveau » (incipit)",
   "essentiel": "L'école n'est pas neutre : elle impose la conformité et stigmatise l'élève différent (rural, pauvre) ; le professeur participe à ce « bannissement » symbolique. Charles se soumet sans s'émanciper.",
   "retenir": [
    "Flaubert (1821-1880), romancier réaliste obsédé par le style (le « gueuloir »). Madame Bovary (1857) lui vaut un procès pour atteinte à la morale : il est acquitté le 7 février 1857.",
    "L'incipit raconte, du point de vue d'un « nous » (les élèves), l'arrivée en classe du « nouveau », Charles Bovary, garçon de la campagne maladroit. Ce « nous » disparaît ensuite du roman.",
    "Scène d'humiliation : la casquette grotesque tombe, la classe rit, le professeur ironise (« votre casque »), le nom devient « Charbovari », punition : copier ridiculus sum (« je suis ridicule »).",
    "Procédés : longue description satirique de la casquette (symbole du personnage), comparaisons dévalorisantes, ironie, gradation du chahut, discours direct des ordres, italiques du jargon des élèves (« le genre »)."
   ],
   "citation": "Nous étions à l'étude, quand le Proviseur entra, suivi d'un nouveau habillé en bourgeois et d'un garçon de classe qui portait un grand pupitre.",
   "piege": "L'incipit ne parle pas d'Emma : il présente Charles, son futur mari.",
   "video": "Gustave Flaubert Madame Bovary analyse",
   "link": "#/hlp/texte/flaubert-bovary",
   "linkLabel": "Texte étudié : Le « nouveau » (incipit)"
  },
  "hugo-chaque-enfant": {
   "part": 4,
   "title": "Hugo · Éduquer pour intégrer l'homme à la société",
   "essentiel": "L'éducation n'est pas neutre, elle est morale et politique : elle « gagne » des hommes à la société et prévient le crime ; c'est une émancipation par le savoir (« qui ne pense pas / Ne vit pas »).",
   "retenir": [
    "Victor Hugo (1802-1885), chef de file du romantisme et homme politique républicain, exilé sous Napoléon III (1851-1870). En 1881, il est sénateur de la Seine (et non député).",
    "Poème argumentatif en alexandrins, publié en 1881 dans Les Quatre Vents de l'esprit sous le titre « Écrit après la visite d'un bagne » (daté de Jersey, 1853). Thèse dès le v. 1 : « Chaque enfant qu'on enseigne est un homme qu'on gagne ».",
    "Argument chiffré : 90 voleurs sur 100 au bagne ne sont jamais allés à l'école. L'ignorance mène au crime ; l'instruction rend raisonnable et honnête.",
    "Métaphore filée lumière / ténèbres (nuit, ombre, abîme / lampe, lueur, « Allumons les esprits ») ; sacralisation de l'école (« sanctuaire autant que la chapelle ») ; impératifs (donnez, Marchez, Allumons, Songeons-y)."
   ],
   "citation": "Chaque enfant qu'on enseigne est un homme qu'on gagne.",
   "piege": "1881 = publication du recueil ; le poème est daté de 1853 (Jersey, exil).",
   "video": "Victor Hugo  Chaque enfant qu'on enseigne , Les Quatre Vents de l'esprit analyse",
   "link": "#/hlp/texte/hugo-chaque-enfant",
   "linkLabel": "Texte étudié : Éduquer pour intégrer l'homme à la société"
  },
  "ferry-lettre": {
   "part": 4,
   "title": "Ferry · L'éducation morale de la nation, une priorité",
   "essentiel": "École neutre religieusement (laïque, liberté de conscience) mais pas neutre moralement ni politiquement : elle transmet une morale commune et forme des citoyens républicains.",
   "retenir": [
    "Jules Ferry (1832-1893), républicain, ministre de l'Instruction publique (et président du Conseil en 1883) : lois de 1881 (gratuité) et 1882 (obligation de 6 à 13 ans, laïcité des programmes).",
    "« Lettre aux instituteurs » du 17 novembre 1883 : elle explique la loi du 28 mars 1882 : « L'instruction religieuse appartient aux familles et à l'Église, l'instruction morale à l'école. »",
    "Distinction clé : les croyances, « personnelles, libres et variables », et les connaissances, « communes et indispensables à tous ».",
    "La loi n'est pas « purement négative » : elle fonde une éducation nationale sur « le devoir et le droit », confiée à l'instituteur (« c'est sur vous, Monsieur ») ; la morale fait « la dignité de [sa] profession »."
   ],
   "citation": "L'instruction religieuse appartient aux familles et à l'Église, l'instruction morale à l'école.",
   "piege": "Loi du 16 juin 1881 (gratuité) ≠ loi du 28 mars 1882 (obligation + laïcité) ≠ lettre du 17 novembre 1883.",
   "video": "Jules Ferry  Lettre aux instituteurs  analyse",
   "link": "#/hlp/texte/ferry-lettre",
   "linkLabel": "Texte étudié : L'éducation morale de la nation, une priorité"
  },
  "peguy-hussards": {
   "part": 4,
   "title": "Péguy · Le mythe républicain",
   "essentiel": "C'est un mythe républicain : l'école est une institution militante, presque militaire et religieuse, qui diffuse les valeurs de la République. Elle n'est pas neutre… et elle a émancipé le petit Péguy.",
   "retenir": [
    "Charles Péguy (1873-1914), fils d'une rempailleuse de chaises d'Orléans, boursier devenu normalien, dreyfusard, fondateur des Cahiers de la Quinzaine (1900) ; tué au front le 5 septembre 1914, à la veille de la bataille de la Marne.",
    "L'Argent (1913) : souvenir des jeunes maîtres de l'école annexe de l'École normale d'Orléans (vers 1880). Il invente l'image des instituteurs « hussards noirs » de la République.",
    "Procédés : comparaison puis métaphore filée militaire (hussards, uniforme, régiment, dépôt), description de l'uniforme noir à palmes violettes, anaphore « Par ces… » et métaphores filiales (« enfants » et « nourrissons de la République »).",
    "Éloge nostalgique : jeunesse, beauté, sévérité, civisme ; l'École normale est « un régiment inépuisable », « un immense dépôt […] de jeunesse et de civisme »."
   ],
   "citation": "Nos jeunes maîtres étaient beaux comme des hussards noirs.",
   "piege": "« Hussards noirs » = les instituteurs (élèves-maîtres des écoles normales), pas des soldats.",
   "video": "Charles Péguy L'Argent analyse",
   "link": "#/hlp/texte/peguy-hussards",
   "linkLabel": "Texte étudié : Le mythe républicain"
  },
  "camus-maitre": {
   "part": 5,
   "title": "Camus · Hommage au maître",
   "essentiel": "L'école n'est pas neutre (le maître condamne le vol, la délation…) mais elle émancipe : elle arrache l'enfant pauvre à son destin et lui ouvre le monde.",
   "retenir": [
    "Albert Camus (1913-1960), écrivain et philosophe de l'absurde et de la révolte, né en Algérie dans une famille très pauvre : père tué à la guerre en 1914, mère illettrée et à demi sourde. Prix Nobel de littérature en 1957.",
    "Lettre du 19 novembre 1957 à son instituteur Louis Germain : sa première pensée, « après [sa] mère », a été pour lui ; sans sa « main affectueuse » tendue « au petit enfant pauvre », rien ne serait arrivé.",
    "Le Premier Homme (roman autobiographique inachevé, publié en 1994) : M. Bernard (= Louis Germain) nourrit chez les élèves « la faim de la découverte » ; ailleurs, on les « gave » comme des oies.",
    "Procédés : lettre de gratitude (anaphore « Sans vous, sans… », formule finale « de toutes mes forces »), métaphore de la nourriture (nourrir, faim, gaver), valorisation (« dignes de découvrir le monde »)."
   ],
   "citation": "Sans vous, sans cette main affectueuse que vous avez tendue au petit enfant pauvre que j'étais […] rien de tout cela ne serait arrivé.",
   "piege": "M. Bernard = personnage du roman ; Louis Germain = l'instituteur réel de Camus.",
   "video": "Albert Camus Lettre à Louis Germain + Le Premier Homme analyse",
   "link": "#/hlp/texte/camus-maitre",
   "linkLabel": "Texte étudié : Hommage au maître"
  },
  "arendt-crise": {
   "part": 5,
   "title": "Arendt · Préparer l'enfant au monde",
   "essentiel": "L'éducation n'est pas neutre : elle est « conservatrice » (elle transmet un monde plus vieux que l'enfant), mais pour protéger la nouveauté de chaque enfant, qui renouvellera le monde.",
   "retenir": [
    "Hannah Arendt (1906-1975), philosophe juive allemande exilée en 1933 (internée au camp de Gurs en 1940, réfugiée aux États-Unis en 1941), penseuse du totalitarisme et de la « banalité du mal ».",
    "« La crise de l'éducation » : conférence de 1958, recueillie dans Between Past and Future (1961), traduite dans La Crise de la culture (Gallimard, 1972). Elle critique l'éducation « progressiste » américaine.",
    "Paradoxe (« cependant ») : l'éducation ne peut se passer d'autorité ni de tradition, alors que le monde moderne n'est plus structuré par elles ; il faut donc les appliquer « au seul domaine de l'éducation ».",
    "Deux conséquences, exprimées par des verbes de modalité (devons, il faudrait, devrait, il ne faudrait jamais) : l'école doit apprendre aux enfants « ce qu'est le monde », pas « l'art de vivre » ; la ligne entre enfants et adultes ne doit jamais devenir un mur."
   ],
   "citation": "l'éducation ne peut faire fi de l'autorité, ni de la tradition",
   "piege": "Arendt ne veut pas que l'école enseigne « l'art de vivre » : elle apprend aux enfants ce qu'est le monde.",
   "video": "Hannah Arendt  La crise de l'éducation , La Crise de la culture analyse",
   "link": "#/hlp/texte/arendt-crise",
   "linkLabel": "Texte étudié : Préparer l'enfant au monde"
  }
 },
 "exercises": [
  {
   "id": "qcm-1",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Qui est l'auteur de Gargantua ?",
   "options": [
    "François Rabelais",
    "Michel de Montaigne",
    "Pierre de Ronsard",
    "Jean-Jacques Rousseau"
   ],
   "answer": 0,
   "explain": "Rabelais, humaniste du XVIe siècle, qui signe Alcofribas Nasier."
  },
  {
   "id": "qcm-2",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Quel pseudonyme Rabelais utilise-t-il pour Pantagruel et Gargantua ?",
   "options": [
    "Alcofribas Nasier",
    "Séraphin Calobarsy",
    "Thubal Holoferne",
    "Maître Ponocrates"
   ],
   "answer": 0,
   "explain": "Anagramme de « François Rabelais ». Séraphin Calobarsy est le médecin du ch. 23 (autre anagramme)."
  },
  {
   "id": "qcm-3",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "À quel mouvement appartient Rabelais ?",
   "options": [
    "L'humanisme (Renaissance)",
    "Les Lumières",
    "Le romantisme",
    "Le réalisme"
   ],
   "answer": 0,
   "explain": "XVIe siècle : retour aux textes antiques, confiance dans l'éducation."
  },
  {
   "id": "qcm-4",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Que signifie « adolescence » dans le titre du chapitre 11 ?",
   "options": [
    "La petite enfance (de 3 à 5 ans)",
    "L'âge de 12 à 18 ans",
    "L'âge adulte",
    "La vieillesse"
   ],
   "answer": 0,
   "explain": "Note 1 : « Adolescence : ici, petite enfance »."
  },
  {
   "id": "qcm-5",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "À quoi Gargantua passe-t-il son temps de 3 à 5 ans ?",
   "options": [
    "À boire, manger et dormir",
    "À lire, écrire et compter",
    "À prier, chanter et jouer",
    "À chasser et monter à cheval"
   ],
   "answer": 0,
   "explain": "Formule répétée trois fois en changeant l'ordre des verbes."
  },
  {
   "id": "qcm-6",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Comment Gargantua est-il élevé selon le texte ?",
   "options": [
    "Comme tous les petits enfants du pays",
    "Par un précepteur humaniste",
    "Par des moines savants",
    "À la cour du roi"
   ],
   "answer": 0,
   "explain": "",
   "cite": true
  },
  {
   "id": "qcm-7",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Quel temps domine le texte et quelle valeur a-t-il ?",
   "options": [
    "L'imparfait d'habitude : des actions répétées",
    "Le passé simple : des actions uniques",
    "Le présent de vérité générale",
    "Le futur : des projets"
   ],
   "answer": 0,
   "explain": "« se vautrait », « buvait »… : des habitudes quotidiennes, sans progrès."
  },
  {
   "id": "qcm-8",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "« mettait la charrue avant les bœufs » : quel procédé ?",
   "options": [
    "Un proverbe pris au pied de la lettre (sens propre / sens figuré)",
    "Une métaphore filée de la lumière",
    "Une anaphore",
    "Un euphémisme"
   ],
   "answer": 0,
   "explain": "L'enfant réalise littéralement l'expression ; au figuré : faire les choses dans le mauvais ordre."
  },
  {
   "id": "qcm-9",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Que signifie au figuré « battait froid » (note 6) ?",
   "options": [
    "Agir à contretemps",
    "Être très en colère",
    "Avoir froid aux mains",
    "Frapper un animal"
   ],
   "answer": 0,
   "explain": "« Il faut battre le fer quand il est chaud » : battre froid, c'est agir au mauvais moment."
  },
  {
   "id": "qcm-10",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Que signifie au figuré « revenait à ses moutons » ?",
   "options": [
    "Revenir à son sujet",
    "Devenir berger",
    "Se perdre dans ses pensées",
    "Retourner chez ses parents"
   ],
   "answer": 0,
   "explain": "",
   "cite": true
  },
  {
   "id": "qcm-11",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Quel est l'effet de la fin du texte (les petits chiens de son père) ?",
   "options": [
    "Animaliser l'enfant : sans éducation, il vit comme une bête",
    "Montrer l'amour de Gargantua pour la nature",
    "Annoncer la guerre picrocholine",
    "Présenter son futur précepteur"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-12",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Quel registre domine dans « Il pissait sur ses chaussures, chiait dans sa chemise » ?",
   "options": [
    "Le registre bas, scatologique",
    "Le registre tragique",
    "Le registre épique",
    "Le registre lyrique"
   ],
   "answer": 0,
   "explain": "Comique carnavalesque : l'enfant réduit à son corps."
  },
  {
   "id": "qcm-13",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Quel ton domine le chapitre 11 ?",
   "options": [
    "Ironique et satirique",
    "Tragique et pathétique",
    "Lyrique et élégiaque",
    "Neutre et objectif"
   ],
   "answer": 0,
   "explain": "Note au-dessus du texte : « Ironique / satirique »."
  },
  {
   "id": "qcm-14",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Qui est le père de Gargantua ?",
   "options": [
    "Grandgousier",
    "Pantagruel",
    "Ponocrates",
    "Picrochole"
   ],
   "answer": 0,
   "explain": "Pantagruel est le FILS de Gargantua ; Picrochole, le roi ennemi."
  },
  {
   "id": "qcm-15",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Le texte du chapitre 11 étudié est…",
   "options": [
    "Une adaptation en français moderne (Guy Demerson, 1973)",
    "Le texte original de Rabelais sans modification",
    "Une traduction du latin",
    "Un résumé écrit par le professeur"
   ],
   "answer": 0,
   "explain": "L'encadré « Version originale » donne le texte de Rabelais en moyen français."
  },
  {
   "id": "qcm-16",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Que montre la triple répétition « boire, manger et dormir » dans un ordre différent ?",
   "options": [
    "Une vie qui tourne en rond, réduite aux besoins du corps",
    "Les progrès de l'enfant",
    "L'emploi du temps humaniste",
    "La richesse de Grandgousier"
   ],
   "answer": 0,
   "explain": "Cercle vicieux : aucun progrès."
  },
  {
   "id": "qcm-17",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Comment s'appelle le précepteur humaniste de Gargantua ?",
   "options": [
    "Ponocrates",
    "Thubal Holoferne",
    "Anagnostes",
    "Grandgousier"
   ],
   "answer": 0,
   "explain": "Ponocrates (« bourreau de travail ») remplace le sophiste Thubal Holoferne."
  },
  {
   "id": "qcm-18",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Qui est Thubal Holoferne ?",
   "options": [
    "Le précepteur « sophiste » qui a rendu Gargantua niais",
    "Le page qui lit la Bible",
    "Le médecin qui purge Gargantua",
    "Un auteur antique cité à table"
   ],
   "answer": 0,
   "explain": "Il l'a rendu « tant fat, niais et ignorant »."
  },
  {
   "id": "qcm-19",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Qui est Anagnostes ?",
   "options": [
    "Le jeune page qui lit l'Écriture sainte à Gargantua",
    "Le précepteur sophiste",
    "Le roi ennemi",
    "L'évêque de Londres"
   ],
   "answer": 0,
   "explain": "Anagnostes signifie « le lecteur » en grec."
  },
  {
   "id": "qcm-20",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "À quelle heure se lève Gargantua ?",
   "options": [
    "Vers 4 heures du matin",
    "À 8 heures",
    "À midi",
    "Au coucher du soleil"
   ],
   "answer": 0,
   "explain": "« S'éveillait donc Gargantua environ quatre heures du matin. »",
   "cite": true
  },
  {
   "id": "qcm-21",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Séraphin Calobarsy est…",
   "options": [
    "Un médecin, anagramme du nom de l'auteur",
    "Le père de Gargantua",
    "Un sophiste de la Sorbonne",
    "Un joueur de paume"
   ],
   "answer": 0,
   "explain": "Il purge Gargantua de sa « vicieuse manière de vivre »."
  },
  {
   "id": "qcm-22",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Que fait-on pendant le repas ?",
   "options": [
    "On lit et on discute savamment de la nature des aliments",
    "On mange en silence",
    "On joue aux cartes pour de l'argent",
    "On chante des chansons à boire"
   ],
   "answer": 0,
   "explain": "On cite Pline, Galien, Aristote… et on apporte les livres à table."
  },
  {
   "id": "qcm-23",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "À quoi servent les cartes dans cet emploi du temps ?",
   "options": [
    "À apprendre l'arithmétique",
    "À jouer de l'argent",
    "À prédire l'avenir",
    "À se reposer"
   ],
   "answer": 0,
   "explain": "« non pour jouer, mais pour y apprendre mille petites gentillesses » d'arithmétique."
  },
  {
   "id": "qcm-24",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Quel est le rôle de « Puis », « Ce fait », « Au commencement », « Après » ?",
   "options": [
    "Des connecteurs temporels qui rythment un emploi du temps méthodique",
    "Des connecteurs d'opposition",
    "Des marques de dialogue",
    "Des indices de lieu"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-25",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Pourquoi l'imparfait est-il employé (« usage de l'imparfait ») ?",
   "options": [
    "Il exprime une routine répétée chaque jour",
    "Il raconte un événement unique",
    "Il exprime un souhait",
    "Il marque une hypothèse"
   ],
   "answer": 0,
   "explain": "Imparfait d'habitude (itératif)."
  },
  {
   "id": "qcm-26",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "« du pain, du vin, de l'eau, du sel, des viandes, poissons, fruits… » : quel procédé ?",
   "options": [
    "Une énumération",
    "Une antithèse",
    "Une litote",
    "Une prosopopée"
   ],
   "answer": 0,
   "explain": "Elle montre l'étendue du savoir."
  },
  {
   "id": "qcm-27",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Quel idéal éducatif le texte illustre-t-il ?",
   "options": [
    "L'idéal humaniste : savoir encyclopédique, corps et esprit, foi",
    "L'éducation par le seul jeu",
    "L'éducation militaire",
    "L'apprentissage par cœur de la scolastique"
   ],
   "answer": 0,
   "explain": "Ponocrates forme un homme complet."
  },
  {
   "id": "qcm-28",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "« s'exerçant les corps comme ils avaient les âmes auparavant exercé » montre…",
   "options": [
    "L'équilibre entre éducation physique et intellectuelle",
    "Le mépris du corps",
    "La fatigue de l'élève",
    "La punition corporelle"
   ],
   "answer": 0,
   "explain": "Idéal humaniste d'une éducation complète."
  },
  {
   "id": "qcm-29",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "« n'était médecin qui en sût à la moitié tant comme il faisait » est…",
   "options": [
    "Une hyperbole",
    "Un euphémisme",
    "Une question rhétorique",
    "Une anaphore"
   ],
   "answer": 0,
   "explain": "Exagération : l'élève dépasse les spécialistes."
  },
  {
   "id": "qcm-30",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Le « dîner » dans le texte est…",
   "options": [
    "Le repas principal de midi",
    "Le repas du soir",
    "Le petit-déjeuner",
    "Un goûter"
   ],
   "answer": 0,
   "explain": "Note 10 : repas principal de la journée."
  },
  {
   "id": "qcm-31",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Quel est le lien entre les chapitres 11 et 23 ?",
   "options": [
    "On passe d'une enfance sans méthode (animale) à une éducation méthodique (humaniste)",
    "Les deux décrivent l'éducation des sophistes",
    "Les deux se passent à l'abbaye de Thélème",
    "Le ch. 23 raconte la naissance de Gargantua"
   ],
   "answer": 0,
   "explain": "Rabelais oppose la nature seule à la méthode humaniste."
  },
  {
   "id": "qcm-32",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "q": "Où se trouve la célèbre phrase « Science sans conscience n'est que ruine de l'âme » ?",
   "options": [
    "Dans Pantagruel, ch. 8 (lettre de Gargantua à son fils)",
    "Dans Gargantua, ch. 23",
    "Dans Gargantua, ch. 11",
    "Dans l'abbaye de Thélème"
   ],
   "answer": 0,
   "explain": "Piège classique : elle n'est pas dans Gargantua."
  },
  {
   "id": "qcm-33",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "De quelle œuvre ce texte est-il extrait ?",
   "options": [
    "Discours sur l'origine et les fondements de l'inégalité parmi les hommes",
    "Émile ou De l'éducation",
    "Du contrat social",
    "Les Confessions"
   ],
   "answer": 0,
   "explain": "Première partie du « second Discours »."
  },
  {
   "id": "qcm-34",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Rousseau appartient au siècle…",
   "options": [
    "des Lumières (XVIIIe siècle)",
    "de la Renaissance (XVIe siècle)",
    "du romantisme (XIXe siècle)",
    "de l'humanisme (XVIe siècle)"
   ],
   "answer": 0,
   "explain": "Mais il critique l'idée de progrès."
  },
  {
   "id": "qcm-35",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Selon le chapeau du manuel, quel mot Rousseau invente-t-il ?",
   "options": [
    "Perfectibilité",
    "Humanisme",
    "Laïcité",
    "Civilisation"
   ],
   "answer": 0,
   "explain": "La faculté que l'homme seul possède d'acquérir ce que la nature ne lui donne pas."
  },
  {
   "id": "qcm-36",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Qu'est-ce que la perfectibilité ?",
   "options": [
    "La faculté de se perfectionner, propre à l'homme",
    "La perfection morale de l'homme naturel",
    "L'instinct des animaux",
    "Le progrès des machines"
   ],
   "answer": 0,
   "explain": "« c'est la faculté de se perfectionner ».",
   "cite": true
  },
  {
   "id": "qcm-37",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Quel est le premier critère qui distingue l'homme de l'animal au début du texte ?",
   "options": [
    "La liberté : l'homme peut acquiescer ou résister",
    "La force physique",
    "La parole",
    "Le rire"
   ],
   "answer": 0,
   "explain": "« la Bête obéit » ; l'homme « se reconnaît libre »."
  },
  {
   "id": "qcm-38",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Que dit Rousseau de l'animal ?",
   "options": [
    "Il est au bout de quelques mois ce qu'il sera toute sa vie",
    "Il progresse de génération en génération",
    "Il peut devenir imbécile",
    "Il est plus libre que l'homme"
   ],
   "answer": 0,
   "explain": "Et son espèce est la même après mille ans."
  },
  {
   "id": "qcm-39",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Pourquoi l'homme seul peut-il devenir « imbécile » ?",
   "options": [
    "Il peut perdre ce que sa perfectibilité lui a fait acquérir et tomber plus bas que la bête",
    "Il n'a aucun instinct",
    "Il ne va pas à l'école",
    "Il mange mal"
   ],
   "answer": 0,
   "explain": "La bête n'a rien acquis, donc rien à perdre."
  },
  {
   "id": "qcm-40",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Quelle est la tonalité de la fin du texte ?",
   "options": [
    "Pessimiste : la perfectibilité est source de tous ses malheurs",
    "Optimiste : le progrès rend heureux",
    "Comique",
    "Neutre"
   ],
   "answer": 0,
   "explain": "L'homme devient « le tyran de lui-même et de la nature »."
  },
  {
   "id": "qcm-41",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "« ses lumières et ses erreurs, ses vices et ses vertus » : quel procédé ?",
   "options": [
    "Des antithèses",
    "Une anaphore",
    "Une métaphore filée",
    "Une allitération"
   ],
   "answer": 0,
   "explain": "La perfectibilité produit le meilleur et le pire."
  },
  {
   "id": "qcm-42",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "« Pourquoi l'homme seul est-il sujet à devenir imbécile ? » est…",
   "options": [
    "Une question rhétorique",
    "Un dialogue",
    "Une exclamation",
    "Un ordre à l'impératif"
   ],
   "answer": 0,
   "explain": "Rousseau y répond lui-même : il implique le lecteur."
  },
  {
   "id": "qcm-43",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Que veut dire « imbécile » (note 1) ?",
   "options": [
    "Un être privé de ses facultés intellectuelles",
    "Une insulte",
    "Un enfant",
    "Un animal domestique"
   ],
   "answer": 0,
   "explain": "Sens ancien, pas une insulte."
  },
  {
   "id": "qcm-44",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Qui se moque du Discours en disant qu'on a envie de « marcher à quatre pattes » ?",
   "options": [
    "Voltaire",
    "Diderot",
    "Montesquieu",
    "Victor Hugo"
   ],
   "answer": 0,
   "explain": "Lettre du 30 août 1755."
  },
  {
   "id": "qcm-45",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Quelle expression Rousseau n'a-t-il jamais employée ?",
   "options": [
    "Le « bon sauvage »",
    "La « perfectibilité »",
    "L'« état de nature »",
    "La « pitié »"
   ],
   "answer": 0,
   "explain": "Elle a servi à caricaturer sa pensée."
  },
  {
   "id": "qcm-46",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Le Discours sur l'inégalité a-t-il gagné le prix de l'Académie de Dijon ?",
   "options": [
    "Non : c'est le premier Discours (1750) qui l'avait gagné",
    "Oui, en 1755",
    "Oui, en 1762",
    "Il n'y a jamais eu de concours"
   ],
   "answer": 0,
   "explain": "Le lauréat de ce concours fut l'abbé Talbert."
  },
  {
   "id": "qcm-47",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Quel est le titre du roman de Balzac étudié ?",
   "options": [
    "Louis Lambert",
    "Le Père Goriot",
    "Eugénie Grandet",
    "Illusions perdues"
   ],
   "answer": 0,
   "explain": "Roman d'inspiration autobiographique (1832)."
  },
  {
   "id": "qcm-48",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Où se passe l'extrait ?",
   "options": [
    "Au collège de Vendôme",
    "Au lycée de Rouen",
    "À l'école annexe d'Orléans",
    "À Alger"
   ],
   "answer": 0,
   "explain": "Le pensum « consistait à Vendôme » en lignes à copier."
  },
  {
   "id": "qcm-49",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Dans quelle partie de La Comédie humaine Balzac range-t-il Louis Lambert ?",
   "options": [
    "Les Études philosophiques",
    "Les Scènes de la vie parisienne",
    "Les Scènes de la vie de province",
    "Les Scènes de la vie militaire"
   ],
   "answer": 0,
   "explain": "Roman philosophique et mystique."
  },
  {
   "id": "qcm-50",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Qui est le narrateur ?",
   "options": [
    "Un camarade de Louis Lambert, double de Balzac",
    "Louis Lambert lui-même",
    "Le Régent",
    "Madame de Staël"
   ],
   "answer": 0,
   "explain": "« Nous fûmes, Lambert et moi… »"
  },
  {
   "id": "qcm-51",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Que crie le Régent à Lambert ?",
   "options": [
    "« Vous ne faites rien, Lambert ! »",
    "« Levez-vous ! »",
    "« Ridiculus sum ! »",
    "« Répétez ! »"
   ],
   "answer": 0,
   "explain": "Phrase reprise en italique : une humiliation.",
   "cite": true
  },
  {
   "id": "qcm-52",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Qu'est-ce qu'un pensum à Vendôme ?",
   "options": [
    "Des lignes à copier pendant les récréations",
    "Un séjour au cachot",
    "Une amende",
    "Un devoir de mathématiques"
   ],
   "answer": 0,
   "explain": "Punition qui supprime les récréations."
  },
  {
   "id": "qcm-53",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "« le régime pénitentiaire » des collèges est…",
   "options": [
    "Une métaphore : le collège comparé à une prison",
    "Un terme médical",
    "Une litote",
    "Un compliment"
   ],
   "answer": 0,
   "explain": "Note 2 : pénitentiaire = qui concerne les prisonniers."
  },
  {
   "id": "qcm-54",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "« un coup d'épingle qui blessait Louis au cœur » exprime…",
   "options": [
    "La souffrance morale causée par l'humiliation",
    "Une punition physique réelle",
    "Une maladie de cœur",
    "La joie de Lambert"
   ],
   "answer": 0,
   "explain": "Métaphore de la blessure morale."
  },
  {
   "id": "qcm-55",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "« nous n'avons pas eu six jours de liberté durant nos deux années d'amitié » est…",
   "options": [
    "Une hyperbole",
    "Une litote",
    "Un euphémisme",
    "Une antiphrase"
   ],
   "answer": 0,
   "explain": "Exagération qui dénonce l'excès des punitions."
  },
  {
   "id": "qcm-56",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Qu'est-ce qui sauve les deux amis de l'« abrutissement complet » ?",
   "options": [
    "Les livres de la bibliothèque",
    "Les récréations",
    "Les pensums",
    "Les conseils du Régent"
   ],
   "answer": 0,
   "explain": "La lecture libre émancipe, pas la discipline."
  },
  {
   "id": "qcm-57",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "À qui s'adresse la critique générale de Balzac ?",
   "options": [
    "Aux autorités de l'enseignement public",
    "Au pape",
    "Aux parents",
    "Aux élèves"
   ],
   "answer": 0,
   "explain": "« exigera-t-il l'attention des autorités de l'enseignement public »."
  },
  {
   "id": "qcm-58",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Quel écrit de Lambert est confisqué dans le roman ?",
   "options": [
    "Le Traité de la volonté",
    "Le Traité de l'éducation",
    "Les Pensées",
    "Le Discours de la méthode"
   ],
   "answer": 0,
   "explain": "Confisqué par le Père Haugoult ; Balzac en avait écrit un lui-même."
  },
  {
   "id": "qcm-59",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Quelle opposition ouvre l'extrait ?",
   "options": [
    "La nature libre (air pur, arbres, nuages) / l'enfermement du collège",
    "La ville / la campagne riche",
    "Les riches / les pauvres",
    "Le passé / le futur"
   ],
   "answer": 0,
   "explain": "Lambert regarde le feuillage et les nuages au lieu de travailler."
  },
  {
   "id": "qcm-60",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "De quelle œuvre ce texte est-il l'incipit ?",
   "options": [
    "Madame Bovary",
    "L'Éducation sentimentale",
    "Salammbô",
    "Louis Lambert"
   ],
   "answer": 0,
   "explain": "Premier chapitre de Madame Bovary."
  },
  {
   "id": "qcm-61",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "À quel mouvement rattache-t-on Madame Bovary ?",
   "options": [
    "Au réalisme",
    "Au romantisme",
    "À l'humanisme",
    "Au surréalisme"
   ],
   "answer": 0,
   "explain": "Même si Flaubert refusait l'étiquette."
  },
  {
   "id": "qcm-62",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Qui est « le nouveau » ?",
   "options": [
    "Charles Bovary",
    "Emma Bovary",
    "Louis Lambert",
    "M. Roger"
   ],
   "answer": 0,
   "explain": "Le futur mari d'Emma."
  },
  {
   "id": "qcm-63",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Qui raconte au début du roman ?",
   "options": [
    "Un « nous » collectif : les camarades de classe",
    "Charles lui-même",
    "Emma",
    "Le professeur"
   ],
   "answer": 0,
   "explain": "« Nous étions à l'étude » ; ce « nous » disparaît ensuite."
  },
  {
   "id": "qcm-64",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Qui est M. Roger ?",
   "options": [
    "Le maître d'études",
    "Le proviseur",
    "Le curé du village",
    "Le père de Charles"
   ],
   "answer": 0,
   "explain": "Le Proviseur lui recommande le nouveau."
  },
  {
   "id": "qcm-65",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Que devient le nom du nouveau quand il le crie ?",
   "options": [
    "« Charbovari »",
    "« Ridiculus »",
    "« Quos ego »",
    "« Bovarinus »"
   ],
   "answer": 0,
   "explain": "Nom déformé, repris en chœur par la classe.",
   "cite": true
  },
  {
   "id": "qcm-66",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Que signifie « ridiculus sum » ?",
   "options": [
    "« Je suis ridicule »",
    "« Tu es ridicule »",
    "« Silence ! »",
    "« Assieds-toi »"
   ],
   "answer": 0,
   "explain": "Charles doit copier ce verbe vingt fois.",
   "cite": true
  },
  {
   "id": "qcm-67",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Quel est le rôle de la longue description de la casquette ?",
   "options": [
    "Symboliser Charles : maladroit, disparate, un peu ridicule",
    "Montrer la richesse de sa famille",
    "Décrire la mode de Paris",
    "Faire l'éloge de l'artisanat"
   ],
   "answer": 0,
   "explain": "Sa « laideur muette » évoque « le visage d'un imbécile »."
  },
  {
   "id": "qcm-68",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "« dit le professeur, qui était un homme d'esprit » est…",
   "options": [
    "Ironique : son « esprit » consiste à se moquer de l'élève",
    "Un compliment sincère",
    "Une description neutre",
    "Une métaphore"
   ],
   "answer": 0,
   "explain": "Le professeur participe à la moquerie."
  },
  {
   "id": "qcm-69",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "« c'était là le genre » : que marque l'italique ?",
   "options": [
    "Le jargon et la norme du groupe d'élèves",
    "Un mot latin",
    "Un titre de livre",
    "Une citation de Virgile"
   ],
   "answer": 0,
   "explain": "Le code que Charles ne respecte pas."
  },
  {
   "id": "qcm-70",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Que favorise l'école dans l'incipit de Madame Bovary ?",
   "options": [
    "La conformité (et la stigmatisation de celui qui est différent)",
    "L'émancipation de chacun",
    "La créativité",
    "L'égalité parfaite"
   ],
   "answer": 0,
   "explain": "Le professeur participe au « bannissement » symbolique."
  },
  {
   "id": "qcm-71",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Comment se termine le procès de 1857 ?",
   "options": [
    "Flaubert est acquitté",
    "Flaubert est condamné à la prison",
    "Le livre est interdit pour toujours",
    "Flaubert part en exil"
   ],
   "answer": 0,
   "explain": "Acquitté le 7 février 1857."
  },
  {
   "id": "qcm-72",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "« Madame Bovary, c'est moi » est…",
   "options": [
    "Une phrase apocryphe, absente de ses écrits",
    "La première phrase du roman",
    "Une lettre de Flaubert à Louise Colet",
    "Une réplique d'Emma"
   ],
   "answer": 0,
   "explain": "Rapportée en 1909 par René Descharmes."
  },
  {
   "id": "qcm-73",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "À quoi renvoie « Quos ego » ?",
   "options": [
    "À Virgile (Énéide) : la menace de Neptune aux vents",
    "À Rabelais",
    "À une prière",
    "À un proverbe latin sur la paresse"
   ],
   "answer": 0,
   "explain": "Comparaison héroï-comique du professeur furieux au dieu de la mer."
  },
  {
   "id": "qcm-74",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Pourquoi Charles est-il arrivé tard au collège ?",
   "options": [
    "Ses parents, par économie, l'y ont envoyé le plus tard possible",
    "Il était malade",
    "Il avait été renvoyé d'un autre collège",
    "Il avait voyagé"
   ],
   "answer": 0,
   "explain": "Le curé de son village lui avait commencé le latin."
  },
  {
   "id": "qcm-75",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "Dans quel recueil ce poème a-t-il été publié ?",
   "options": [
    "Les Quatre Vents de l'esprit (1881)",
    "Les Contemplations (1856)",
    "Les Châtiments (1853)",
    "Les Misérables (1862)"
   ],
   "answer": 0,
   "explain": "« Le Livre satirique ». Les Misérables est un roman."
  },
  {
   "id": "qcm-76",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "Quel est le titre du poème dans le recueil ?",
   "options": [
    "« Écrit après la visite d'un bagne »",
    "« Chaque enfant qu'on enseigne »",
    "« Demain, dès l'aube »",
    "« Melancholia »"
   ],
   "answer": 0,
   "explain": "« Chaque enfant qu'on enseigne » est le premier vers."
  },
  {
   "id": "qcm-77",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "En 1881, Hugo est…",
   "options": [
    "Sénateur de la Seine",
    "Député",
    "Ministre de l'Instruction publique",
    "En exil à Guernesey"
   ],
   "answer": 0,
   "explain": "Sénateur de 1876 à sa mort."
  },
  {
   "id": "qcm-78",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "À quel mouvement Hugo appartient-il ?",
   "options": [
    "Au romantisme",
    "Au réalisme",
    "À l'humanisme",
    "Aux Lumières"
   ],
   "answer": 0,
   "explain": "Il en est le chef de file."
  },
  {
   "id": "qcm-79",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "Quelle est la thèse du poème ?",
   "options": [
    "Instruire un enfant, c'est gagner un homme à la société",
    "L'école est inutile aux pauvres",
    "Les voleurs sont incorrigibles",
    "La religion suffit à l'éducation"
   ],
   "answer": 0,
   "explain": "Vers 1, surligné : « thèse principale »."
  },
  {
   "id": "qcm-80",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "Quel argument chiffré Hugo avance-t-il ?",
   "options": [
    "90 voleurs sur 100 au bagne ne sont jamais allés à l'école",
    "La moitié des enfants ne savent pas lire",
    "Un enfant sur dix va au bagne",
    "Cent écoles ont été fermées"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-81",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "« L'ignorance est la nuit qui commence l'abîme » : quel procédé ?",
   "options": [
    "Une métaphore",
    "Une comparaison",
    "Une litote",
    "Un oxymore"
   ],
   "answer": 0,
   "explain": "Ignorance = nuit, sans outil de comparaison."
  },
  {
   "id": "qcm-82",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "Quelle métaphore est filée dans tout le poème ?",
   "options": [
    "La lumière (le savoir) contre la nuit (l'ignorance)",
    "La guerre contre la paix",
    "La mer et la tempête",
    "Les saisons"
   ],
   "answer": 0,
   "explain": "Ombre, nuit, abîme / lampe, lueur, lumière."
  },
  {
   "id": "qcm-83",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "« L'école est sanctuaire autant que la chapelle » exprime…",
   "options": [
    "La sacralisation de l'école",
    "La critique de l'Église",
    "Le refus de la religion",
    "L'ennui de l'école"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-84",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "« Marchez », « Allumons », « Songeons-y » sont…",
   "options": [
    "Des impératifs : visée argumentative, appel à agir",
    "Des indicatifs présents",
    "Des subjonctifs",
    "Des infinitifs"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-85",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "« et qui ne pense pas / Ne vit pas » : quel procédé ?",
   "options": [
    "Un rejet (enjambement) qui met en relief « Ne vit pas »",
    "Une rime riche",
    "Une anaphore",
    "Une question rhétorique"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-86",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "« Des hommes animaux, têtes inachevées » : quel procédé et quel sens ?",
   "options": [
    "Animalisation : sans instruction, l'homme reste inachevé",
    "Personnification de l'école",
    "Éloge des animaux",
    "Comparaison avec des enfants"
   ],
   "answer": 0,
   "explain": "Opposition enfant instruit / hommes animaux."
  },
  {
   "id": "qcm-87",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "Que signifient les derniers vers (or, cuivre, plomb) ?",
   "options": [
    "L'école élève les hommes, l'ignorance les dégrade",
    "L'école coûte trop cher",
    "Il faut payer les instituteurs en or",
    "Les bagnards travaillent dans les mines"
   ],
   "answer": 0,
   "explain": "Image alchimique : antithèse finale.",
   "cite": true
  },
  {
   "id": "qcm-88",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "« Ouvrir une école, c'est fermer une prison »…",
   "options": [
    "N'est pas une phrase de Hugo (attribution fausse)",
    "Est le premier vers du poème",
    "Est tirée des Misérables",
    "Est de Jules Ferry dans sa lettre"
   ],
   "answer": 0,
   "explain": "Absente de ses œuvres ; le Grand Larousse l'attribuait à Louis Jourdan."
  },
  {
   "id": "qcm-89",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "Quel est le mètre du poème ?",
   "options": [
    "L'alexandrin (12 syllabes)",
    "L'octosyllabe",
    "Le décasyllabe",
    "Le vers libre"
   ],
   "answer": 0,
   "explain": "Alexandrins à rimes plates (suivies)."
  },
  {
   "id": "qcm-90",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Que décide la loi du 28 mars 1882 ?",
   "options": [
    "L'instruction primaire obligatoire (6-13 ans) et la laïcité des programmes",
    "La gratuité de l'école primaire",
    "La séparation des Églises et de l'État",
    "La création des écoles normales"
   ],
   "answer": 0,
   "explain": "Gratuité : 16 juin 1881 ; écoles normales : loi Paul Bert (1879)."
  },
  {
   "id": "qcm-91",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Quelles fonctions Ferry occupe-t-il quand il signe la lettre ?",
   "options": [
    "Président du Conseil et ministre de l'Instruction publique",
    "Président de la République",
    "Sénateur de la Seine",
    "Instituteur"
   ],
   "answer": 0,
   "explain": "Du 21 février au 20 novembre 1883."
  },
  {
   "id": "qcm-92",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Selon Ferry, à qui appartient l'instruction religieuse ?",
   "options": [
    "Aux familles et à l'Église",
    "À l'école",
    "À l'État",
    "Aux instituteurs"
   ],
   "answer": 0,
   "explain": "« l'instruction morale à l'école ».",
   "cite": true
  },
  {
   "id": "qcm-93",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Et à qui appartient l'instruction morale ?",
   "options": [
    "À l'école",
    "Aux familles seulement",
    "À l'Église",
    "À l'armée"
   ],
   "answer": 0,
   "explain": "La morale est au « premier rang » du programme.",
   "cite": true
  },
  {
   "id": "qcm-94",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Comment Ferry qualifie-t-il les croyances ?",
   "options": [
    "Personnelles, libres et variables",
    "Communes et indispensables",
    "Fausses et dangereuses",
    "Universelles"
   ],
   "answer": 0,
   "explain": "Elles relèvent du privé.",
   "cite": true
  },
  {
   "id": "qcm-95",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Comment qualifie-t-il les connaissances ?",
   "options": [
    "Communes et indispensables à tous",
    "Personnelles et variables",
    "Réservées aux élites",
    "Religieuses"
   ],
   "answer": 0,
   "explain": "Elles relèvent de l'école.",
   "cite": true
  },
  {
   "id": "qcm-96",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "« Le législateur n'a donc pas entendu faire une œuvre purement négative » : Ferry répond…",
   "options": [
    "À ceux qui voient dans la laïcité un simple vide (une école sans morale)",
    "Aux instituteurs paresseux",
    "Aux élèves",
    "À l'Allemagne"
   ],
   "answer": 0,
   "explain": "La laïcité fonde une morale commune."
  },
  {
   "id": "qcm-97",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Pourquoi comparer la morale au « langage » et au « calcul » ?",
   "options": [
    "Pour la présenter comme universelle et évidente",
    "Pour réduire les heures de morale",
    "Pour critiquer les mathématiques",
    "Pour parler de grammaire latine"
   ],
   "answer": 0,
   "explain": "Des règles « universellement acceptées »."
  },
  {
   "id": "qcm-98",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Quel est l'effet de l'adresse « c'est sur vous, Monsieur » ?",
   "options": [
    "Impliquer personnellement l'instituteur",
    "Menacer l'instituteur",
    "S'adresser au président",
    "Parler d'un élève"
   ],
   "answer": 0,
   "explain": "Chaque instituteur est investi d'une mission."
  },
  {
   "id": "qcm-99",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "L'école de Ferry est-elle neutre ?",
   "options": [
    "Neutre religieusement, mais porteuse d'une morale et de valeurs républicaines",
    "Totalement neutre sur tous les plans",
    "Religieuse et catholique",
    "Sans aucune morale"
   ],
   "answer": 0,
   "explain": "Réponse nuancée attendue."
  },
  {
   "id": "qcm-100",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Dans l'encadré, qui affirme qu'il n'y a pas de justice sans lumières ?",
   "options": [
    "Diderot",
    "Helvétius",
    "Rousseau",
    "Voltaire"
   ],
   "answer": 0,
   "explain": "Helvétius, lui, voulait une éducation d'abord morale."
  },
  {
   "id": "qcm-101",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Quelle loi confie l'enseignement public à un personnel exclusivement laïque ?",
   "options": [
    "La loi Goblet (1886)",
    "La loi Paul Bert (1879)",
    "La loi Guizot (1833)",
    "La loi Falloux (1850)"
   ],
   "answer": 0,
   "explain": "Elle complète les lois Ferry."
  },
  {
   "id": "qcm-102",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Quel test Ferry propose-t-il dans cette lettre pour savoir si l'on peut enseigner une maxime ?",
   "options": [
    "Se demander si un seul père de famille honnête pourrait la refuser",
    "Demander l'avis du curé",
    "Consulter le ministre",
    "Faire voter les élèves"
   ],
   "answer": 0,
   "explain": "Si oui, l'instituteur doit s'abstenir."
  },
  {
   "id": "qcm-103",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "De quelle œuvre ce texte est-il extrait ?",
   "options": [
    "L'Argent (1913)",
    "Notre jeunesse (1910)",
    "Les Misérables",
    "Le Premier Homme"
   ],
   "answer": 0,
   "explain": "Publié dans les Cahiers de la Quinzaine."
  },
  {
   "id": "qcm-104",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Qui sont les « hussards noirs » ?",
   "options": [
    "Les jeunes instituteurs sortis de l'École normale",
    "Des soldats de Napoléon",
    "Des prêtres",
    "Des élèves punis"
   ],
   "answer": 0,
   "explain": "Métaphore créée par Péguy."
  },
  {
   "id": "qcm-105",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Comment Péguy est-il mort ?",
   "options": [
    "Au front, le 5 septembre 1914, à la veille de la bataille de la Marne",
    "En exil en 1885",
    "Dans un accident de voiture en 1960",
    "Dans un camp en 1940"
   ],
   "answer": 0,
   "explain": "Lieutenant d'infanterie, tué près de Villeroy."
  },
  {
   "id": "qcm-106",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Quel était le métier de la mère de Péguy ?",
   "options": [
    "Rempailleuse de chaises",
    "Institutrice",
    "Couturière de la cour",
    "Fermière"
   ],
   "answer": 0,
   "explain": "Un milieu très modeste : Péguy est un boursier."
  },
  {
   "id": "qcm-107",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Quelle revue Péguy a-t-il fondée ?",
   "options": [
    "Les Cahiers de la Quinzaine",
    "Combat",
    "La Revue de Paris",
    "Partisan Review"
   ],
   "answer": 0,
   "explain": "Combat = Camus ; Revue de Paris = Madame Bovary ; Partisan Review = Arendt."
  },
  {
   "id": "qcm-108",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Quelles sont les couleurs de l'uniforme ?",
   "options": [
    "Noir, avec liseré et palmes violets",
    "Bleu, blanc, rouge",
    "Tout blanc",
    "Rouge et or"
   ],
   "answer": 0,
   "explain": "Noir de la sévérité, violet du sacré et du primaire."
  },
  {
   "id": "qcm-109",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Que dit Péguy du violet ?",
   "options": [
    "C'est la couleur des évêques et de l'enseignement primaire",
    "C'est la couleur de la royauté",
    "C'est la couleur du deuil",
    "C'est la couleur de l'armée"
   ],
   "answer": 0,
   "explain": "Le sacré passe de l'Église à l'école.",
   "cite": true
  },
  {
   "id": "qcm-110",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "« beaux comme des hussards noirs » : quel procédé ?",
   "options": [
    "Une comparaison",
    "Une métaphore",
    "Une litote",
    "Une anaphore"
   ],
   "answer": 0,
   "explain": "Présence de l'outil « comme »."
  },
  {
   "id": "qcm-111",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "« Par ces jeunes hussards de la République. Par ces nourrissons de la République. » : quel procédé ?",
   "options": [
    "Anaphore et métaphores de la filiation (la République comme mère)",
    "Oxymore",
    "Euphémisme",
    "Question rhétorique"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-112",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "« Sveltes ; sévères ; sanglés. » : quel procédé ?",
   "options": [
    "Phrase nominale au rythme ternaire, avec allitération en [s]",
    "Chiasme",
    "Antithèse",
    "Hyperbole"
   ],
   "answer": 0,
   "explain": "Rythme martial."
  },
  {
   "id": "qcm-113",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Pourquoi Péguy s'attarde-t-il sur l'uniforme ?",
   "options": [
    "Il en fait le symbole d'une mission civique, sévère et presque sacrée",
    "Pour critiquer le coût des vêtements",
    "Pour se moquer des maîtres",
    "Pour décrire la mode de 1913"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-114",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Quelle est la fonction de la description dans l'extrait ?",
   "options": [
    "Faire l'éloge des instituteurs et construire un mythe républicain",
    "Informer objectivement sur les uniformes",
    "Critiquer l'école",
    "Raconter une punition"
   ],
   "answer": 0,
   "explain": "Question 3 : description argumentative (éloge)."
  },
  {
   "id": "qcm-115",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "À quoi l'École normale est-elle comparée ?",
   "options": [
    "À un régiment inépuisable et à un dépôt de jeunesse et de civisme",
    "À une prison",
    "À un temple païen",
    "À un marché"
   ],
   "answer": 0,
   "explain": "Métaphore militaire filée.",
   "cite": true
  },
  {
   "id": "qcm-116",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Pourquoi l'uniforme « civique » est-il « encore plus militaire » ?",
   "options": [
    "Servir la République comme citoyen est encore plus exigeant",
    "Parce que les maîtres étaient soldats",
    "Parce qu'il était gris",
    "Parce qu'il coûtait cher"
   ],
   "answer": 0,
   "explain": "Paradoxe : le civisme dépasse l'armée en sévérité."
  },
  {
   "id": "qcm-117",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "À qui Camus écrit-il le 19 novembre 1957 ?",
   "options": [
    "À son instituteur, Louis Germain",
    "À sa mère",
    "Au roi de Suède",
    "À M. Bernard"
   ],
   "answer": 0,
   "explain": "M. Bernard est le nom de l'instituteur dans le roman."
  },
  {
   "id": "qcm-118",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Pourquoi écrit-il cette lettre ?",
   "options": [
    "Il vient de recevoir le prix Nobel de littérature",
    "Il vient de publier L'Étranger",
    "Il quitte l'Algérie",
    "Son instituteur vient de mourir"
   ],
   "answer": 0,
   "explain": "Nobel 1957."
  },
  {
   "id": "qcm-119",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Qui est M. Bernard ?",
   "options": [
    "L'instituteur du roman, inspiré de Louis Germain",
    "Le père de Camus",
    "Un personnage de Flaubert",
    "Le proviseur du lycée d'Alger"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-120",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Qu'est-il arrivé au père de Camus ?",
   "options": [
    "Il est mort en 1914, blessé à la bataille de la Marne",
    "Il était instituteur",
    "C'était un riche colon",
    "Il est mort en 1960"
   ],
   "answer": 0,
   "explain": "Camus a grandi sans père."
  },
  {
   "id": "qcm-121",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "« ma première pensée, après ma mère, a été pour vous » montre…",
   "options": [
    "Que l'instituteur occupe une place presque parentale",
    "Que Camus a oublié sa mère",
    "Que Camus reproche quelque chose au maître",
    "Que le maître est son père"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-122",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "« main affectueuse » : quel procédé ?",
   "options": [
    "Une métonymie (la main pour le geste d'aide du maître)",
    "Une hyperbole",
    "Un oxymore",
    "Une litote"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-123",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "« Sans vous, sans cette main… sans votre enseignement » : quel procédé ?",
   "options": [
    "Une anaphore",
    "Un chiasme",
    "Une antithèse",
    "Une prétérition"
   ],
   "answer": 0,
   "explain": "Répétition en tête de groupe : dette totale."
  },
  {
   "id": "qcm-124",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Quelle « faim » l'école de M. Bernard nourrit-elle ?",
   "options": [
    "La faim de la découverte",
    "La faim de richesse",
    "La faim de pouvoir",
    "La faim au sens propre"
   ],
   "answer": 0,
   "explain": "Métaphore de la nourriture.",
   "cite": true
  },
  {
   "id": "qcm-125",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Que critique la comparaison « comme on gave les oies » ?",
   "options": [
    "Un enseignement qui remplit les élèves sans éveiller leur curiosité",
    "La cantine scolaire",
    "Les fermiers",
    "L'école de M. Bernard"
   ],
   "answer": 0,
   "explain": "Les « autres classes », par opposition à celle de M. Bernard."
  },
  {
   "id": "qcm-126",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Que condamne M. Bernard sans discussion ?",
   "options": [
    "Le vol, la délation, l'indélicatesse, la malpropreté",
    "Le jeu, la lecture, le rire",
    "Les bavardages et les retards",
    "La religion"
   ],
   "answer": 0,
   "explain": "L'école transmet des valeurs : elle n'est pas neutre."
  },
  {
   "id": "qcm-127",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Que ressentent les élèves dans la classe de M. Bernard ?",
   "options": [
    "Pour la première fois, ils se sentent exister et considérés",
    "Ils s'ennuient",
    "Ils ont peur du maître",
    "Ils sont punis sans cesse"
   ],
   "answer": 0,
   "explain": "On les juge « dignes de découvrir le monde »."
  },
  {
   "id": "qcm-128",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "À qui Camus dédie-t-il ses Discours de Suède ?",
   "options": [
    "À Louis Germain",
    "À sa mère",
    "À Jean-Paul Sartre",
    "À Francine Camus"
   ],
   "answer": 0,
   "explain": "Les discours du Nobel, publiés en 1958."
  },
  {
   "id": "qcm-129",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Quel texte s'oppose le plus à Camus sur la figure du maître ?",
   "options": [
    "Balzac : le Régent humilie et punit",
    "Hugo",
    "Ferry",
    "Péguy"
   ],
   "answer": 0,
   "explain": "Flaubert aussi montre un professeur qui participe à la moquerie."
  },
  {
   "id": "qcm-130",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Que traduit la formule finale « Je vous embrasse, de toutes mes forces » ?",
   "options": [
    "Une émotion intense, une affection sans réserve",
    "Une formule administrative",
    "De l'ironie",
    "Un reproche"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-131",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Quel est le titre de l'essai d'Arendt ?",
   "options": [
    "« La crise de l'éducation »",
    "« Qu'est-ce que les Lumières ? »",
    "« L'Argent »",
    "« Lettre aux instituteurs »"
   ],
   "answer": 0,
   "explain": "Recueilli dans La Crise de la culture."
  },
  {
   "id": "qcm-132",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Dans quel recueil français se trouve l'essai ?",
   "options": [
    "La Crise de la culture",
    "Les Origines du totalitarisme",
    "Eichmann à Jérusalem",
    "Condition de l'homme moderne"
   ],
   "answer": 0,
   "explain": "Titre anglais : Between Past and Future."
  },
  {
   "id": "qcm-133",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Quelle formule Arendt forge-t-elle après le procès Eichmann ?",
   "options": [
    "La banalité du mal",
    "Le bon sauvage",
    "Les hussards noirs",
    "La perfectibilité"
   ],
   "answer": 0,
   "explain": "Eichmann à Jérusalem (1963)."
  },
  {
   "id": "qcm-134",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Dans quel camp Arendt est-elle internée en 1940 ?",
   "options": [
    "Gurs",
    "Drancy",
    "Auschwitz",
    "Dachau"
   ],
   "answer": 0,
   "explain": "Elle s'en échappe, puis gagne New York en 1941."
  },
  {
   "id": "qcm-135",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Quel paradoxe le texte pose-t-il ?",
   "options": [
    "L'éducation a besoin d'autorité et de tradition, mais le monde moderne n'en a plus",
    "L'école doit être sévère mais amusante",
    "Les enfants sont plus savants que les adultes",
    "L'éducation doit être religieuse et laïque"
   ],
   "answer": 0,
   "explain": "Marqué par « cependant »."
  },
  {
   "id": "qcm-136",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "À qui revient la responsabilité d'une attitude différente envers les enfants ?",
   "options": [
    "À chacun de nous, pas seulement aux professeurs",
    "Aux professeurs seulement",
    "Aux parents seulement",
    "À l'État seulement"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-137",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Où l'autorité et le rapport au passé doivent-ils s'appliquer ?",
   "options": [
    "Au seul domaine de l'éducation",
    "À la politique",
    "Au monde du travail",
    "À toutes les relations entre adultes"
   ],
   "answer": 0,
   "explain": "Ils n'ont pas de valeur générale chez les adultes.",
   "cite": true
  },
  {
   "id": "qcm-138",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Quel est le rôle de l'école selon Arendt ?",
   "options": [
    "Apprendre aux enfants ce qu'est le monde",
    "Leur inculquer l'art de vivre",
    "Les laisser vivre selon leurs propres lois",
    "Les préparer à un métier"
   ],
   "answer": 0,
   "explain": "« et non pas leur inculquer l'art de vivre ».",
   "cite": true
  },
  {
   "id": "qcm-139",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "« devons », « il faudrait », « devrait », « il ne faudrait jamais » : quel procédé ?",
   "options": [
    "La modalisation (verbes de devoir) : ton prescriptif",
    "L'imparfait d'habitude",
    "L'impératif",
    "Le futur simple"
   ],
   "answer": 0,
   "explain": ""
  },
  {
   "id": "qcm-140",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Que marque « cependant » ?",
   "options": [
    "Une opposition : le paradoxe du texte",
    "Une cause",
    "Une conséquence",
    "Un ajout"
   ],
   "answer": 0,
   "explain": "Connecteur d'opposition."
  },
  {
   "id": "qcm-141",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Que représente la « ligne » ?",
   "options": [
    "La séparation nécessaire entre enfants et adultes",
    "Un mur qui isole les enfants",
    "Une ligne d'écriture",
    "La frontière d'un pays"
   ],
   "answer": 0,
   "explain": "On ne traite pas les enfants comme de grandes personnes."
  },
  {
   "id": "qcm-142",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Que refuse Arendt avec l'image du « mur » ?",
   "options": [
    "Que l'enfance devienne un monde autonome, coupé des adultes",
    "Que les enfants aillent à l'école",
    "Que les adultes enseignent",
    "Que les enfants lisent"
   ],
   "answer": 0,
   "explain": "« comme s'ils ne vivaient pas dans le même monde »."
  },
  {
   "id": "qcm-143",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Pourquoi apprendre est-il « tourné vers le passé » ?",
   "options": [
    "Parce que le monde est plus vieux que les enfants",
    "Parce qu'on n'étudie que l'histoire",
    "Parce que les professeurs sont vieux",
    "Parce que l'avenir n'existe pas"
   ],
   "answer": 0,
   "explain": "« toujours plus vieux qu'eux »."
  },
  {
   "id": "qcm-144",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Quel type d'éducation Arendt critique-t-elle ?",
   "options": [
    "L'éducation « progressiste » centrée sur l'enfant autonome",
    "L'éducation humaniste de Ponocrates",
    "L'école de Jules Ferry",
    "L'éducation des hussards noirs"
   ],
   "answer": 0,
   "explain": "Contexte américain des années 1950."
  },
  {
   "id": "qcm-145",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Quel texte relève de l'humanisme de la Renaissance ?",
   "options": [
    "Gargantua (Rabelais)",
    "Le Discours sur l'inégalité (Rousseau)",
    "Madame Bovary (Flaubert)",
    "La Crise de la culture (Arendt)"
   ],
   "answer": 0,
   "explain": "XVIe siècle."
  },
  {
   "id": "qcm-146",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Quel texte est une lettre officielle d'un ministre ?",
   "options": [
    "La « Lettre aux instituteurs » de Ferry",
    "La lettre de Camus à Louis Germain",
    "L'Argent de Péguy",
    "Le Discours de Rousseau"
   ],
   "answer": 0,
   "explain": "La lettre de Camus est une lettre privée.",
   "ns": [
    "ferry-lettre",
    "camus-maitre"
   ]
  },
  {
   "id": "qcm-147",
   "type": "qcm",
   "notion": "balzac-lambert",
   "q": "Quels textes montrent une école qui humilie ?",
   "options": [
    "Balzac et Flaubert",
    "Camus et Péguy",
    "Hugo et Ferry",
    "Rabelais (ch. 23) et Arendt"
   ],
   "answer": 0,
   "explain": "Le Régent de Lambert ; la classe qui rit de Charles.",
   "ns": [
    "balzac-lambert",
    "flaubert-bovary"
   ]
  },
  {
   "id": "qcm-148",
   "type": "qcm",
   "notion": "peguy-hussards",
   "q": "Quel texte fait l'éloge des instituteurs par une image militaire ?",
   "options": [
    "Péguy",
    "Ferry",
    "Hugo",
    "Balzac"
   ],
   "answer": 0,
   "explain": "Les « hussards noirs »."
  },
  {
   "id": "qcm-149",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "q": "Quel texte définit l'homme par la perfectibilité ?",
   "options": [
    "Rousseau",
    "Arendt",
    "Rabelais",
    "Camus"
   ],
   "answer": 0,
   "explain": "Discours sur l'inégalité (1755)."
  },
  {
   "id": "qcm-150",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "q": "Quel auteur sacralise l'école (« sanctuaire ») ?",
   "options": [
    "Hugo",
    "Ferry",
    "Balzac",
    "Flaubert"
   ],
   "answer": 0,
   "explain": "« L'école est sanctuaire autant que la chapelle »."
  },
  {
   "id": "qcm-151",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Quel texte distingue croyances et connaissances ?",
   "options": [
    "Ferry",
    "Péguy",
    "Arendt",
    "Rousseau"
   ],
   "answer": 0,
   "explain": "Croyances personnelles / connaissances communes."
  },
  {
   "id": "qcm-152",
   "type": "qcm",
   "notion": "arendt-crise",
   "q": "Quel texte parle d'une ligne qui ne doit pas devenir un mur ?",
   "options": [
    "Arendt",
    "Balzac",
    "Ferry",
    "Rousseau"
   ],
   "answer": 0,
   "explain": "La séparation enfants / adultes."
  },
  {
   "id": "qcm-153",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Dans quels textes l'homme sans éducation est-il assimilé à un animal ?",
   "options": [
    "Rabelais (ch. 11) et Hugo",
    "Camus et Ferry",
    "Péguy et Arendt",
    "Ferry et Péguy"
   ],
   "answer": 0,
   "explain": "L'écuelle des chiens ; les « hommes animaux ».",
   "ns": [
    "rabelais-adolescence",
    "hugo-chaque-enfant"
   ]
  },
  {
   "id": "qcm-154",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Quel texte présente le plus nettement l'école comme un lieu d'émancipation sociale ?",
   "options": [
    "Camus",
    "Flaubert",
    "Balzac",
    "Rabelais (ch. 11)"
   ],
   "answer": 0,
   "explain": "Le « petit enfant pauvre » devenu prix Nobel."
  },
  {
   "id": "qcm-155",
   "type": "qcm",
   "notion": "ferry-lettre",
   "q": "Quels textes datent de la IIIe République et portent sur l'école laïque ?",
   "options": [
    "Ferry et Péguy",
    "Rabelais et Rousseau",
    "Balzac et Flaubert",
    "Arendt et Rousseau"
   ],
   "answer": 0,
   "explain": "1883 et 1913 (souvenir de 1880).",
   "ns": [
    "ferry-lettre",
    "peguy-hussards"
   ]
  },
  {
   "id": "qcm-156",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "q": "Quel texte est un incipit de roman ?",
   "options": [
    "Flaubert, Madame Bovary",
    "Balzac, Louis Lambert",
    "Camus, Le Premier Homme",
    "Rabelais, Gargantua ch. 23"
   ],
   "answer": 0,
   "explain": "Première page du roman."
  },
  {
   "id": "qcm-157",
   "type": "qcm",
   "notion": "camus-maitre",
   "q": "Quelle œuvre du corpus est posthume ?",
   "options": [
    "Le Premier Homme de Camus",
    "L'Argent de Péguy",
    "Les Quatre Vents de l'esprit de Hugo",
    "Madame Bovary de Flaubert"
   ],
   "answer": 0,
   "explain": "Publié en 1994, 34 ans après la mort de Camus."
  },
  {
   "id": "qcm-158",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "q": "Quel texte critique l'école de manière comique plutôt que polémique ?",
   "options": [
    "Rabelais (ch. 11)",
    "Ferry",
    "Péguy",
    "Arendt"
   ],
   "answer": 0,
   "explain": "Satire par le rire et les proverbes."
  },
  {
   "id": "qcm-159",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « L'ignorance est la nuit qui commence l'abîme » ?",
   "options": [
    "Métaphore",
    "Comparaison",
    "Litote",
    "Hyperbole"
   ],
   "answer": 0,
   "explain": "Ignorance = nuit, sans outil de comparaison."
  },
  {
   "id": "qcm-160",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « et qui ne pense pas / Ne vit pas » ?",
   "options": [
    "Rejet (enjambement)",
    "Rime embrassée",
    "Anaphore",
    "Chiasme"
   ],
   "answer": 0,
   "explain": "La phrase déborde sur le vers suivant pour mettre « Ne vit pas » en relief."
  },
  {
   "id": "qcm-161",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « L'école est sanctuaire autant que la chapelle » ?",
   "options": [
    "Comparaison (sacralisation)",
    "Antithèse",
    "Litote",
    "Allitération"
   ],
   "answer": 0,
   "explain": "Outil « autant que » : l'école égale la chapelle."
  },
  {
   "id": "qcm-162",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « Des hommes animaux, têtes inachevées » ?",
   "options": [
    "Animalisation (métaphore)",
    "Personnification",
    "Euphémisme",
    "Anaphore"
   ],
   "answer": 0,
   "explain": "L'homme sans instruction réduit à l'animal."
  },
  {
   "id": "qcm-163",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « Marchez, la lampe en main, pour qu'il puisse vous suivre » ?",
   "options": [
    "Impératif (exhortation)",
    "Question rhétorique",
    "Litote",
    "Prétérition"
   ],
   "answer": 0,
   "explain": "Le poète s'adresse aux éducateurs pour les faire agir."
  },
  {
   "id": "qcm-164",
   "type": "qcm",
   "notion": "peguy-hussards",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « beaux comme des hussards noirs » ?",
   "options": [
    "Comparaison",
    "Métaphore",
    "Anaphore",
    "Antithèse"
   ],
   "answer": 0,
   "explain": "Outil « comme »."
  },
  {
   "id": "qcm-165",
   "type": "qcm",
   "notion": "peguy-hussards",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « Par ces jeunes hussards de la République. Par ces nourrissons de la République. » ?",
   "options": [
    "Anaphore",
    "Chiasme",
    "Oxymore",
    "Litote"
   ],
   "answer": 0,
   "explain": "Reprise de « Par ces » en tête de phrase."
  },
  {
   "id": "qcm-166",
   "type": "qcm",
   "notion": "peguy-hussards",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « Sveltes ; sévères ; sanglés. » ?",
   "options": [
    "Allitération (et rythme ternaire)",
    "Assonance en [a]",
    "Antithèse",
    "Prétérition"
   ],
   "answer": 0,
   "explain": "Répétition du son [s] dans trois adjectifs."
  },
  {
   "id": "qcm-167",
   "type": "qcm",
   "notion": "peguy-hussards",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « un immense dépôt, gouvernemental, de jeunesse et de civisme » ?",
   "options": [
    "Métaphore (militaire)",
    "Comparaison",
    "Litote",
    "Chiasme"
   ],
   "answer": 0,
   "explain": "L'École normale est un dépôt de troupes."
  },
  {
   "id": "qcm-168",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « ses lumières et ses erreurs, ses vices et ses vertus » ?",
   "options": [
    "Antithèse",
    "Anaphore",
    "Gradation",
    "Euphémisme"
   ],
   "answer": 0,
   "explain": "Mots de sens opposés rapprochés."
  },
  {
   "id": "qcm-169",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « Pourquoi l'homme seul est-il sujet à devenir imbécile ? » ?",
   "options": [
    "Question rhétorique",
    "Exclamation",
    "Impératif",
    "Discours indirect"
   ],
   "answer": 0,
   "explain": "L'auteur y répond lui-même."
  },
  {
   "id": "qcm-170",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « La Nature commande à tout animal, et la Bête obéit » ?",
   "options": [
    "Personnification (allégorie)",
    "Litote",
    "Hyperbole",
    "Oxymore"
   ],
   "answer": 0,
   "explain": "La Nature « commande » : majuscules et verbe humain."
  },
  {
   "id": "qcm-171",
   "type": "qcm",
   "notion": "balzac-lambert",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « nous n'avons pas eu six jours de liberté durant nos deux années d'amitié » ?",
   "options": [
    "Hyperbole",
    "Litote",
    "Euphémisme",
    "Comparaison"
   ],
   "answer": 0,
   "explain": "Exagération."
  },
  {
   "id": "qcm-172",
   "type": "qcm",
   "notion": "balzac-lambert",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « un coup d'épingle qui blessait Louis au cœur » ?",
   "options": [
    "Métaphore",
    "Comparaison",
    "Personnification",
    "Chiasme"
   ],
   "answer": 0,
   "explain": "La phrase du Régent est une piqûre."
  },
  {
   "id": "qcm-173",
   "type": "qcm",
   "notion": "balzac-lambert",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « le régime pénitentiaire observé dans les collèges » ?",
   "options": [
    "Métaphore (le collège = une prison)",
    "Litote",
    "Antiphrase",
    "Chiasme"
   ],
   "answer": 0,
   "explain": "Pénitentiaire = qui concerne les prisonniers."
  },
  {
   "id": "qcm-174",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « dit le professeur, qui était un homme d'esprit » ?",
   "options": [
    "Ironie",
    "Hyperbole",
    "Litote",
    "Métaphore"
   ],
   "answer": 0,
   "explain": "Le narrateur pense le contraire : la plaisanterie est lourde."
  },
  {
   "id": "qcm-175",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « sa laideur muette a des profondeurs d'expression comme le visage d'un imbécile » ?",
   "options": [
    "Comparaison",
    "Métaphore",
    "Anaphore",
    "Chiasme"
   ],
   "answer": 0,
   "explain": "Outil « comme » : la casquette ressemble à son propriétaire."
  },
  {
   "id": "qcm-176",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « Ce fut un vacarme qui s'élança d'un bond, monta en crescendo » ?",
   "options": [
    "Métaphore musicale (gradation)",
    "Litote",
    "Chiasme",
    "Prétérition"
   ],
   "answer": 0,
   "explain": "Le chahut décrit comme un morceau de musique qui enfle."
  },
  {
   "id": "qcm-177",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « mettait la charrue avant les bœufs » ?",
   "options": [
    "Proverbe pris au pied de la lettre",
    "Métaphore filée",
    "Oxymore",
    "Anaphore"
   ],
   "answer": 0,
   "explain": "Jeu sur le sens propre et le sens figuré."
  },
  {
   "id": "qcm-178",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « mordait en riant, riait en mordant » ?",
   "options": [
    "Chiasme",
    "Anaphore",
    "Litote",
    "Euphémisme"
   ],
   "answer": 0,
   "explain": "Structure croisée : mordre / rire / rire / mordre."
  },
  {
   "id": "qcm-179",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « à boire, manger et dormir ; à manger, dormir et boire ; à dormir, boire et manger » ?",
   "options": [
    "Répétition avec permutation",
    "Gradation",
    "Antithèse",
    "Litote"
   ],
   "answer": 0,
   "explain": "Mêmes mots, ordre changé : la vie tourne en rond."
  },
  {
   "id": "qcm-180",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « Monsieur l'Appétit venait » ?",
   "options": [
    "Personnification",
    "Comparaison",
    "Hyperbole",
    "Litote"
   ],
   "answer": 0,
   "explain": "L'appétit devient un personnage."
  },
  {
   "id": "qcm-181",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « n'était médecin qui en sût à la moitié tant comme il faisait » ?",
   "options": [
    "Hyperbole",
    "Litote",
    "Euphémisme",
    "Antithèse"
   ],
   "answer": 0,
   "explain": "Exagération de la réussite de l'élève."
  },
  {
   "id": "qcm-182",
   "type": "qcm",
   "notion": "rabelais-ponocrates",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « Puis… Ce fait… Au commencement… Après… » ?",
   "options": [
    "Connecteurs temporels (chronologie)",
    "Connecteurs d'opposition",
    "Anaphore",
    "Gradation"
   ],
   "answer": 0,
   "explain": "Ils rythment l'emploi du temps."
  },
  {
   "id": "qcm-183",
   "type": "qcm",
   "notion": "camus-maitre",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « Sans vous, sans cette main affectueuse […], sans votre enseignement » ?",
   "options": [
    "Anaphore",
    "Chiasme",
    "Antithèse",
    "Hyperbole"
   ],
   "answer": 0,
   "explain": "Reprise de « sans » : tout vient du maître."
  },
  {
   "id": "qcm-184",
   "type": "qcm",
   "notion": "camus-maitre",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « comme on gave les oies » ?",
   "options": [
    "Comparaison",
    "Métaphore",
    "Métonymie",
    "Litote"
   ],
   "answer": 0,
   "explain": "Outil « comme » : l'élève gavé comme une oie."
  },
  {
   "id": "qcm-185",
   "type": "qcm",
   "notion": "camus-maitre",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « main affectueuse » ?",
   "options": [
    "Métonymie",
    "Métaphore",
    "Oxymore",
    "Hyperbole"
   ],
   "answer": 0,
   "explain": "La main désigne l'aide, le geste du maître."
  },
  {
   "id": "qcm-186",
   "type": "qcm",
   "notion": "arendt-crise",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « devons », « il faudrait », « il ne faudrait jamais » ?",
   "options": [
    "Modalisation (verbes de devoir)",
    "Impératif",
    "Imparfait d'habitude",
    "Futur simple"
   ],
   "answer": 0,
   "explain": "Le texte prescrit ce qu'il faut faire."
  },
  {
   "id": "qcm-187",
   "type": "qcm",
   "notion": "ferry-lettre",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « L'instruction religieuse appartient aux familles et à l'Église, l'instruction morale à l'école. » ?",
   "options": [
    "Parallélisme (et opposition)",
    "Chiasme",
    "Hyperbole",
    "Métaphore"
   ],
   "answer": 0,
   "explain": "Même construction pour deux domaines opposés."
  },
  {
   "id": "qcm-188",
   "type": "qcm",
   "notion": "ferry-lettre",
   "cite": true,
   "label": "Procédé",
   "q": "Quel procédé dans « personnelles, libres et variables » ?",
   "options": [
    "Rythme ternaire (énumération)",
    "Oxymore",
    "Litote",
    "Chiasme"
   ],
   "answer": 0,
   "explain": "Trois adjectifs pour définir les croyances."
  },
  {
   "id": "qcm-189",
   "type": "qcm",
   "notion": "rabelais-adolescence",
   "ns": [
    "rabelais-adolescence",
    "rabelais-ponocrates"
   ],
   "q": "Quel procédé les deux chapitres de Rabelais ont-ils en commun ?",
   "options": [
    "L'imparfait d'habitude et l'énumération",
    "L'impératif et l'anaphore",
    "Le discours direct et le dialogue",
    "L'alexandrin et la rime"
   ],
   "answer": 0,
   "explain": "Ils décrivent tous deux des habitudes, mais l'une abrutit et l'autre forme."
  },
  {
   "id": "qcm-190",
   "type": "qcm",
   "notion": "balzac-lambert",
   "ns": [
    "balzac-lambert",
    "camus-maitre"
   ],
   "q": "Qu'est-ce qui oppose le Régent de Balzac à M. Bernard ?",
   "options": [
    "L'humiliation et la punition face à la considération et à la curiosité éveillée",
    "L'âge des deux maîtres",
    "La matière enseignée",
    "Le pays où ils enseignent"
   ],
   "answer": 0,
   "explain": "Deux figures du maître : celui qui écrase, celui qui élève."
  },
  {
   "id": "qcm-191",
   "type": "qcm",
   "notion": "flaubert-bovary",
   "ns": [
    "flaubert-bovary",
    "camus-maitre"
   ],
   "q": "Quel point commun entre Charles Bovary et le jeune Camus ?",
   "options": [
    "Ce sont des enfants d'origine modeste face à l'école",
    "Ils ont eu le même instituteur",
    "Ils deviennent tous deux écrivains",
    "Ils sont tous deux punis de pensums"
   ],
   "answer": 0,
   "explain": "Mais l'un est humilié, l'autre relevé."
  },
  {
   "id": "qcm-192",
   "type": "qcm",
   "notion": "hugo-chaque-enfant",
   "ns": [
    "hugo-chaque-enfant",
    "ferry-lettre"
   ],
   "q": "Quelle différence essentielle entre Hugo et Ferry ?",
   "options": [
    "Hugo sacralise l'école, Ferry la sépare de l'Église",
    "Hugo est contre l'école, Ferry pour",
    "Hugo parle des lycées, Ferry des universités",
    "Hugo écrit en 1883, Ferry en 1853"
   ],
   "answer": 0,
   "explain": "Mais tous deux voient dans l'instruction une mission morale."
  },
  {
   "id": "qcm-193",
   "type": "qcm",
   "notion": "ferry-lettre",
   "ns": [
    "ferry-lettre",
    "peguy-hussards"
   ],
   "q": "Ferry et Péguy montrent tous deux…",
   "options": [
    "Une école au service de la République, porteuse de valeurs",
    "Une école religieuse",
    "Une école qui humilie les élèves",
    "Une école sans maîtres"
   ],
   "answer": 0,
   "explain": "La loi (Ferry) et le mythe (Péguy)."
  },
  {
   "id": "qcm-194",
   "type": "qcm",
   "notion": "rousseau-perfectibilite",
   "ns": [
    "rousseau-perfectibilite",
    "arendt-crise"
   ],
   "q": "Quelle idée rapproche Rousseau et Arendt ?",
   "options": [
    "L'homme n'est pas achevé à la naissance : l'éducation décide beaucoup",
    "L'enfant doit vivre selon ses propres lois",
    "L'école doit être militaire",
    "La religion doit diriger l'éducation"
   ],
   "answer": 0,
   "explain": "Perfectibilité (Rousseau) ; natalité et transmission (Arendt)."
  },
  {
   "id": "flash-1",
   "type": "flash",
   "notion": "rabelais-adolescence",
   "f": "Rabelais : statut, mouvement ?",
   "b": "v. 1483/1494-1553 · moine puis médecin · humanisme (Renaissance)."
  },
  {
   "id": "flash-2",
   "type": "flash",
   "notion": "rabelais-adolescence",
   "f": "Gargantua : pseudonyme ?",
   "b": "1534 ou 1535 (Lyon) · Alcofribas Nasier (anagramme de François Rabelais)."
  },
  {
   "id": "flash-3",
   "type": "flash",
   "notion": "rabelais-adolescence",
   "f": "Ch. 11 : que fait Gargantua de 3 à 5 ans ?",
   "b": "Il boit, mange et dort « comme tous les petits enfants du pays » (formule répétée en permutant les verbes)."
  },
  {
   "id": "flash-4",
   "type": "flash",
   "notion": "rabelais-adolescence",
   "f": "« Adolescence » dans le titre du ch. 11 ?",
   "b": "La petite enfance (note 1)."
  },
  {
   "id": "flash-5",
   "type": "flash",
   "notion": "rabelais-adolescence",
   "f": "3 procédés clés du ch. 11 ?",
   "b": "Énumération à l'imparfait d'habitude · registre scatologique · proverbes pris au pied de la lettre (sens propre / figuré)."
  },
  {
   "id": "flash-6",
   "type": "flash",
   "notion": "rabelais-adolescence",
   "f": "« mettait la charrue avant les bœufs » (sens figuré) ?",
   "b": "Faire les choses dans le mauvais ordre."
  },
  {
   "id": "flash-7",
   "type": "flash",
   "notion": "rabelais-adolescence",
   "f": "« battait froid » / « revenait à ses moutons » ?",
   "b": "Agir à contretemps / revenir à son sujet."
  },
  {
   "id": "flash-8",
   "type": "flash",
   "notion": "rabelais-adolescence",
   "f": "Comment finit le ch. 11 et qu'en conclure ?",
   "b": "Il mange dans l'écuelle des petits chiens de son père → animalisation : sans éducation, l'enfant reste une bête."
  },
  {
   "id": "flash-9",
   "type": "flash",
   "notion": "rabelais-adolescence",
   "f": "Quel ton domine le chapitre 11 ?",
   "b": "Ironique et satirique : le rire montre un enfant livré à ses instincts."
  },
  {
   "id": "flash-10",
   "type": "flash",
   "notion": "rabelais-ponocrates",
   "f": "Précepteur humaniste / précepteur sophiste ?",
   "b": "Ponocrates (« bourreau de travail ») / Thubal Holoferne."
  },
  {
   "id": "flash-11",
   "type": "flash",
   "notion": "rabelais-ponocrates",
   "f": "Anagnostes ? Séraphin Calobarsy ?",
   "b": "Le page qui lit l'Écriture (« lecteur ») · le médecin qui purge Gargantua (anagramme de l'auteur)."
  },
  {
   "id": "flash-12",
   "type": "flash",
   "notion": "rabelais-ponocrates",
   "f": "Heure du lever de Gargantua ?",
   "b": "Vers 4 heures du matin."
  },
  {
   "id": "flash-13",
   "type": "flash",
   "notion": "rabelais-ponocrates",
   "f": "Contenu de la journée humaniste ?",
   "b": "Bible, observation du ciel, répétitions, 3 h de lecture, jeux de balle, repas savant, cartes pour l'arithmétique, géométrie, astronomie, musique."
  },
  {
   "id": "flash-14",
   "type": "flash",
   "notion": "rabelais-ponocrates",
   "f": "Trois procédés à relever au chapitre 23 ?",
   "b": "L'imparfait d'habitude · les connecteurs de temps (Puis, Ce fait, Au commencement, Après) · les énumérations (aliments, auteurs)."
  },
  {
   "id": "flash-15",
   "type": "flash",
   "notion": "rabelais-ponocrates",
   "f": "Idéal humaniste (4 mots) ?",
   "b": "Savoir encyclopédique · corps + esprit · foi évangélique · pédagogie active."
  },
  {
   "id": "flash-16",
   "type": "flash",
   "notion": "rabelais-ponocrates",
   "f": "« Science sans conscience… » : où ?",
   "b": "Pantagruel, ch. 8 (lettre de Gargantua à son fils). Pas dans Gargantua !"
  },
  {
   "id": "flash-17",
   "type": "flash",
   "notion": "rabelais-ponocrates",
   "f": "« Fais ce que voudras » : où ?",
   "b": "Gargantua, ch. 57 : l'abbaye de Thélème."
  },
  {
   "id": "flash-18",
   "type": "flash",
   "notion": "rabelais-ponocrates",
   "f": "« dîner » chez Rabelais ?",
   "b": "Le repas principal de midi (note 10)."
  },
  {
   "id": "flash-19",
   "type": "flash",
   "notion": "rousseau-perfectibilite",
   "f": "Rousseau : origine, mouvement ?",
   "b": "1712 (Genève) - 1778 · Lumières, mais critique du progrès."
  },
  {
   "id": "flash-20",
   "type": "flash",
   "notion": "rousseau-perfectibilite",
   "f": "Définition de la perfectibilité ?",
   "b": "« La faculté de se perfectionner » : aidée des circonstances, elle développe toutes les autres, dans l'espèce comme dans l'individu."
  },
  {
   "id": "flash-21",
   "type": "flash",
   "notion": "rousseau-perfectibilite",
   "f": "Les deux critères homme / animal ?",
   "b": "1) La liberté (l'homme peut acquiescer ou résister) · 2) la perfectibilité."
  },
  {
   "id": "flash-22",
   "type": "flash",
   "notion": "rousseau-perfectibilite",
   "f": "Pourquoi l'homme peut-il devenir « imbécile » ?",
   "b": "Il peut perdre ce qu'il a acquis (vieillesse, accidents) et retomber « plus bas que la bête même »."
  },
  {
   "id": "flash-23",
   "type": "flash",
   "notion": "rousseau-perfectibilite",
   "f": "Conclusion du texte ?",
   "b": "Pessimiste : la perfectibilité est « la source de tous les malheurs de l'homme », elle le rend « tyran de lui-même et de la nature »."
  },
  {
   "id": "flash-24",
   "type": "flash",
   "notion": "rousseau-perfectibilite",
   "f": "Anecdote Voltaire / Rousseau ?",
   "b": "Lettre du 30 août 1755 : « il prend envie de marcher à quatre pattes quand on lit votre ouvrage »."
  },
  {
   "id": "flash-25",
   "type": "flash",
   "notion": "rousseau-perfectibilite",
   "f": "Paradoxe de l'auteur d'Émile ?",
   "b": "Il a abandonné ses 5 enfants aux Enfants-Trouvés (1746-1752) ; Voltaire le révèle en 1764."
  },
  {
   "id": "flash-26",
   "type": "flash",
   "notion": "rousseau-perfectibilite",
   "f": "Pièges Rousseau ?",
   "b": "Jamais « bon sauvage » · pas de prix de Dijon pour ce Discours (prix de 1750 pour le premier) · « imbécile » = privé de facultés."
  },
  {
   "id": "flash-27",
   "type": "flash",
   "notion": "balzac-lambert",
   "f": "Balzac : collège ?",
   "b": "1799 (Tours) - 1850 · pensionnaire chez les Oratoriens de Vendôme (1807-1813)."
  },
  {
   "id": "flash-28",
   "type": "flash",
   "notion": "balzac-lambert",
   "f": "Louis Lambert : place dans La Comédie humaine ?",
   "b": "1832 (remanié jusqu'en 1835) · Études philosophiques."
  },
  {
   "id": "flash-29",
   "type": "flash",
   "notion": "balzac-lambert",
   "f": "Phrase humiliante du Régent ?",
   "b": "« Vous ne faites rien, Lambert ! » : « un coup d'épingle qui blessait Louis au cœur »."
  },
  {
   "id": "flash-30",
   "type": "flash",
   "notion": "balzac-lambert",
   "f": "Pensum à Vendôme ?",
   "b": "Des lignes à copier pendant les récréations."
  },
  {
   "id": "flash-31",
   "type": "flash",
   "notion": "balzac-lambert",
   "f": "Métaphore de la prison ?",
   "b": "« le régime pénitentiaire observé dans les collèges » (pénitentiaire = qui concerne les prisonniers)."
  },
  {
   "id": "flash-32",
   "type": "flash",
   "notion": "balzac-lambert",
   "f": "Hyperbole de l'extrait ?",
   "b": "Pas « six jours de liberté durant nos deux années d'amitié »."
  },
  {
   "id": "flash-33",
   "type": "flash",
   "notion": "balzac-lambert",
   "f": "Qu'est-ce qui sauve les deux amis ?",
   "b": "Les livres de la bibliothèque, qui évitent « un abrutissement complet »."
  },
  {
   "id": "flash-34",
   "type": "flash",
   "notion": "balzac-lambert",
   "f": "Traité de la volonté ?",
   "b": "Écrit par Lambert (et par Balzac enfant), confisqué par le Père Haugoult."
  },
  {
   "id": "flash-35",
   "type": "flash",
   "notion": "balzac-lambert",
   "f": "Destin de Louis Lambert ?",
   "b": "Folie avant son mariage avec Pauline de Villenoix ; mort à 28 ans."
  },
  {
   "id": "flash-36",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "Flaubert : mouvement, surnom de sa méthode ?",
   "b": "1821 (Rouen) - 1880 · réalisme · le « gueuloir »."
  },
  {
   "id": "flash-37",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "Procès de Madame Bovary ?",
   "b": "Janvier-février 1857 (Pinard accuse, Sénard défend) : acquitté le 7 février 1857."
  },
  {
   "id": "flash-38",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "Qui raconte l'incipit ?",
   "b": "Un « nous » : les camarades de classe (il disparaît ensuite)."
  },
  {
   "id": "flash-39",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "Qui est qui : Proviseur, M. Roger, professeur ?",
   "b": "Le Proviseur amène le nouveau · M. Roger = maître d'études · le professeur interroge et punit."
  },
  {
   "id": "flash-40",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "Charbovari ?",
   "b": "Le nom de Charles Bovary crié et déformé, repris en chœur par la classe."
  },
  {
   "id": "flash-41",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "Ridiculus sum ?",
   "b": "« Je suis ridicule » : à copier vingt fois (punition de Charles)."
  },
  {
   "id": "flash-42",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "Fonction de la description de la casquette ?",
   "b": "Symboliser Charles : disparate, maladroit, sa « laideur muette » comme « le visage d'un imbécile »."
  },
  {
   "id": "flash-43",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "Que montre l'incipit de Madame Bovary sur l'école ?",
   "b": "Elle favorise la conformité : un lieu de stigmatisation sociale où le professeur participe au bannissement symbolique du nouveau."
  },
  {
   "id": "flash-44",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "« Madame Bovary, c'est moi » ?",
   "b": "Phrase apocryphe : absente des écrits de Flaubert (rapportée en 1909)."
  },
  {
   "id": "flash-45",
   "type": "flash",
   "notion": "flaubert-bovary",
   "f": "Quos ego ?",
   "b": "Virgile, Énéide I, 135 : menace interrompue de Neptune aux vents ; comparaison héroï-comique du professeur."
  },
  {
   "id": "flash-46",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "Hugo : mouvement, statut en 1881 ?",
   "b": "1802-1885 · romantisme · sénateur de la Seine (1876-1885), pas député."
  },
  {
   "id": "flash-47",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "Titre du poème dans le recueil d'écriture ?",
   "b": "« Écrit après la visite d'un bagne », Les Quatre Vents de l'esprit (1881), daté de Jersey, 1853."
  },
  {
   "id": "flash-48",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "Premier vers (thèse) ?",
   "b": "« Chaque enfant qu'on enseigne est un homme qu'on gagne. »"
  },
  {
   "id": "flash-49",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "Argument chiffré ?",
   "b": "90 voleurs sur 100 au bagne ne sont jamais allés à l'école."
  },
  {
   "id": "flash-50",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "Métaphore filée du poème ?",
   "b": "Lumière (savoir : lampe, lueur, « Allumons les esprits ») / ténèbres (ignorance : nuit, ombre, abîme)."
  },
  {
   "id": "flash-51",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "Vers de la sacralisation ?",
   "b": "« L'école est sanctuaire autant que la chapelle. »"
  },
  {
   "id": "flash-52",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "Impératifs relevés ?",
   "b": "donnez · Marchez · Allumons · faisons · Songeons-y → visée argumentative."
  },
  {
   "id": "flash-53",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "Rejet à connaître ?",
   "b": "« et qui ne pense pas / Ne vit pas »."
  },
  {
   "id": "flash-54",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "Chute du poème ?",
   "b": "L'école change le cuivre en or ; l'ignorance change l'or en plomb."
  },
  {
   "id": "flash-55",
   "type": "flash",
   "notion": "hugo-chaque-enfant",
   "f": "« Ouvrir une école, c'est fermer une prison » ?",
   "b": "Pas de Hugo (attribution fausse ; le Grand Larousse l'attribuait à Louis Jourdan)."
  },
  {
   "id": "flash-56",
   "type": "flash",
   "notion": "ferry-lettre",
   "f": "Ferry : fonctions ?",
   "b": "1832-1893 · ministre de l'Instruction publique, président du Conseil (1880-1881, 1883-1885)."
  },
  {
   "id": "flash-57",
   "type": "flash",
   "notion": "ferry-lettre",
   "f": "Lois de 1881 et 1882 ?",
   "b": "16 juin 1881 : gratuité · 28 mars 1882 : obligation (6-13 ans) + laïcité des programmes."
  },
  {
   "id": "flash-58",
   "type": "flash",
   "notion": "ferry-lettre",
   "f": "Formule clé de la lettre ?",
   "b": "« L'instruction religieuse appartient aux familles et à l'Église, l'instruction morale à l'école. »"
  },
  {
   "id": "flash-59",
   "type": "flash",
   "notion": "ferry-lettre",
   "f": "Croyances vs connaissances ?",
   "b": "Croyances : « personnelles, libres et variables » · connaissances : « communes et indispensables à tous »."
  },
  {
   "id": "flash-60",
   "type": "flash",
   "notion": "ferry-lettre",
   "f": "« œuvre purement négative » ?",
   "b": "Ce que la loi n'est PAS : elle fonde une éducation nationale sur le devoir et le droit."
  },
  {
   "id": "flash-61",
   "type": "flash",
   "notion": "ferry-lettre",
   "f": "Test du père de famille ?",
   "b": "Ne rien enseigner qu'un seul père de famille honnête puisse refuser de bonne foi."
  },
  {
   "id": "flash-62",
   "type": "flash",
   "notion": "ferry-lettre",
   "f": "Après Ferry ?",
   "b": "Loi Goblet (1886) : personnel laïque · loi du 9 décembre 1905 : séparation des Églises et de l'État."
  },
  {
   "id": "flash-63",
   "type": "flash",
   "notion": "ferry-lettre",
   "f": "Encadré Helvétius / Diderot ?",
   "b": "Helvétius : éducation d'abord morale · Diderot : pas de justice sans lumières (instruire)."
  },
  {
   "id": "flash-64",
   "type": "flash",
   "notion": "peguy-hussards",
   "f": "Péguy : origine, mort ?",
   "b": "1873 (Orléans, mère rempailleuse de chaises) - tué le 5 septembre 1914, veille de la bataille de la Marne."
  },
  {
   "id": "flash-65",
   "type": "flash",
   "notion": "peguy-hussards",
   "f": "Œuvre, souvenir ?",
   "b": "L'Argent (1913) · souvenir de 1880 (école annexe de l'École normale d'Orléans)."
  },
  {
   "id": "flash-66",
   "type": "flash",
   "notion": "peguy-hussards",
   "f": "Hussards noirs ?",
   "b": "Les jeunes instituteurs de la IIIe République (image créée par Péguy)."
  },
  {
   "id": "flash-67",
   "type": "flash",
   "notion": "peguy-hussards",
   "f": "L'uniforme ?",
   "b": "Noir (pantalon, gilet, redingote, casquette plate) avec liseré et palmes violets : un « uniforme civique »."
  },
  {
   "id": "flash-68",
   "type": "flash",
   "notion": "peguy-hussards",
   "f": "Le violet ?",
   "b": "Couleur des évêques ET de l'enseignement primaire."
  },
  {
   "id": "flash-69",
   "type": "flash",
   "notion": "peguy-hussards",
   "f": "Anaphore de la filiation ?",
   "b": "« Par ces gamins… Par ces jeunes hussards de la République. Par ces nourrissons de la République. »"
  },
  {
   "id": "flash-70",
   "type": "flash",
   "notion": "peguy-hussards",
   "f": "L'École normale est…",
   "b": "« un régiment inépuisable », « un immense dépôt, gouvernemental, de jeunesse et de civisme »."
  },
  {
   "id": "flash-71",
   "type": "flash",
   "notion": "peguy-hussards",
   "f": "Revue et engagements ?",
   "b": "Les Cahiers de la Quinzaine (1900) · dreyfusard, socialiste puis catholique."
  },
  {
   "id": "flash-72",
   "type": "flash",
   "notion": "peguy-hussards",
   "f": "Fonction de la description (question 3) ?",
   "b": "Éloge des instituteurs → construction d'un mythe républicain."
  },
  {
   "id": "flash-73",
   "type": "flash",
   "notion": "camus-maitre",
   "f": "Camus : Nobel, famille ?",
   "b": "1913-1960 · Nobel 1957 · père mort en 1914, mère illettrée et à demi sourde."
  },
  {
   "id": "flash-74",
   "type": "flash",
   "notion": "camus-maitre",
   "f": "destinataire de la lettre ?",
   "b": "19 novembre 1957, à son instituteur Louis Germain."
  },
  {
   "id": "flash-75",
   "type": "flash",
   "notion": "camus-maitre",
   "f": "M. Bernard ?",
   "b": "L'instituteur du Premier Homme, inspiré de Louis Germain."
  },
  {
   "id": "flash-76",
   "type": "flash",
   "notion": "camus-maitre",
   "f": "Le Premier Homme ?",
   "b": "Roman autobiographique inachevé, manuscrit retrouvé après l'accident de 1960, publié en 1994."
  },
  {
   "id": "flash-77",
   "type": "flash",
   "notion": "camus-maitre",
   "f": "Quatre expressions à retenir de la lettre de Camus ?",
   "b": "« main affectueuse » · « tendue au petit enfant pauvre » · « le cœur généreux » · « Je vous embrasse, de toutes mes forces »."
  },
  {
   "id": "flash-78",
   "type": "flash",
   "notion": "camus-maitre",
   "f": "Métaphore du Premier Homme ?",
   "b": "La nourriture : l'école nourrit « la faim de la découverte » ; ailleurs on « gave » les élèves comme des oies."
  },
  {
   "id": "flash-79",
   "type": "flash",
   "notion": "camus-maitre",
   "f": "Valeurs de M. Bernard ?",
   "b": "Il condamne le vol, la délation, l'indélicatesse, la malpropreté."
  },
  {
   "id": "flash-80",
   "type": "flash",
   "notion": "camus-maitre",
   "f": "Discours de Suède ?",
   "b": "Les discours du Nobel, dédiés à Louis Germain."
  },
  {
   "id": "flash-81",
   "type": "flash",
   "notion": "arendt-crise",
   "f": "Arendt : exil ?",
   "b": "1906-1975 · fuit l'Allemagne en 1933, internée à Gurs en 1940, New York en 1941."
  },
  {
   "id": "flash-82",
   "type": "flash",
   "notion": "arendt-crise",
   "f": "Le paradoxe (« cependant ») ?",
   "b": "L'éducation ne peut se passer d'autorité ni de tradition, mais le monde moderne n'est plus structuré par elles."
  },
  {
   "id": "flash-83",
   "type": "flash",
   "notion": "arendt-crise",
   "f": "Où s'applique l'autorité ?",
   "b": "« au seul domaine de l'éducation », pas dans le monde des adultes."
  },
  {
   "id": "flash-84",
   "type": "flash",
   "notion": "arendt-crise",
   "f": "Rôle de l'école ?",
   "b": "Apprendre aux enfants ce qu'est le monde, non leur inculquer l'art de vivre."
  },
  {
   "id": "flash-85",
   "type": "flash",
   "notion": "arendt-crise",
   "f": "La ligne et le mur ?",
   "b": "La ligne enfants / adultes est nécessaire ; elle ne doit jamais devenir un mur qui isole l'enfance."
  },
  {
   "id": "flash-86",
   "type": "flash",
   "notion": "arendt-crise",
   "f": "Verbes soulignés ?",
   "b": "devons · doivent · il faudrait · devrait · il ne faudrait jamais → modalisation prescriptive."
  },
  {
   "id": "flash-87",
   "type": "flash",
   "notion": "arendt-crise",
   "f": "Banalité du mal ?",
   "b": "Formule d'Arendt après le procès Eichmann (Eichmann à Jérusalem, 1963)."
  },
  {
   "id": "flash-88",
   "type": "flash",
   "notion": "arendt-crise",
   "f": "Éducation « conservatrice » ?",
   "b": "Conserver le monde pour protéger la nouveauté de chaque enfant (natalité)."
  },
  {
   "id": "fill-1",
   "type": "fill",
   "notion": "hugo-chaque-enfant",
   "text": "Chaque enfant qu'on [[enseigne]] est un [[homme]] qu'on [[gagne]].",
   "explain": "Victor Hugo, Les Quatre Vents de l'esprit."
  },
  {
   "id": "fill-2",
   "type": "fill",
   "notion": "hugo-chaque-enfant",
   "text": "L'école est [[sanctuaire]] autant que la [[chapelle]].",
   "explain": "Victor Hugo, Les Quatre Vents de l'esprit."
  },
  {
   "id": "fill-3",
   "type": "fill",
   "notion": "hugo-chaque-enfant",
   "text": "L'[[ignorance]] est la [[nuit]] qui commence l'abîme.",
   "explain": "Victor Hugo, Les Quatre Vents de l'esprit."
  },
  {
   "id": "fill-4",
   "type": "fill",
   "notion": "hugo-chaque-enfant",
   "text": "[[Allumons]] les esprits, c'est notre [[loi]] première",
   "explain": "Victor Hugo, Les Quatre Vents de l'esprit."
  },
  {
   "id": "fill-5",
   "type": "fill",
   "notion": "hugo-chaque-enfant",
   "text": "Songeons-y bien, l'école en [[or]] change le [[cuivre]]",
   "explain": "Victor Hugo, Les Quatre Vents de l'esprit."
  },
  {
   "id": "fill-6",
   "type": "fill",
   "notion": "ferry-lettre",
   "text": "L'instruction [[religieuse]] appartient aux familles et à l'[[Église]], l'instruction [[morale]] à l'école.",
   "explain": "Jules Ferry, « Lettre aux instituteurs »."
  },
  {
   "id": "fill-7",
   "type": "fill",
   "notion": "ferry-lettre",
   "text": "celui des [[croyances]] qui sont personnelles, libres et variables, et celui des [[connaissances]] qui sont communes et indispensables à tous",
   "explain": "Jules Ferry, « Lettre aux instituteurs »."
  },
  {
   "id": "fill-8",
   "type": "fill",
   "notion": "ferry-lettre",
   "text": "Le législateur n'a donc pas entendu faire une œuvre purement [[négative]].",
   "explain": "Jules Ferry, « Lettre aux instituteurs »."
  },
  {
   "id": "fill-9",
   "type": "fill",
   "notion": "rousseau-perfectibilite",
   "text": "c'est la faculté de se [[perfectionner]]",
   "explain": "Jean-Jacques Rousseau, Discours sur l'origine et les fondements de l'inégalité parmi les hommes (1re partie)."
  },
  {
   "id": "fill-10",
   "type": "fill",
   "notion": "rousseau-perfectibilite",
   "text": "La Nature commande à tout animal, et la [[Bête]] obéit.",
   "explain": "Jean-Jacques Rousseau, Discours sur l'origine et les fondements de l'inégalité parmi les hommes (1re partie)."
  },
  {
   "id": "fill-11",
   "type": "fill",
   "notion": "rousseau-perfectibilite",
   "text": "le rend à la longue le [[tyran]] de lui-même et de la [[nature]]",
   "explain": "Jean-Jacques Rousseau, Discours sur l'origine et les fondements de l'inégalité parmi les hommes (1re partie)."
  },
  {
   "id": "fill-12",
   "type": "fill",
   "notion": "peguy-hussards",
   "text": "Nos jeunes maîtres étaient beaux comme des [[hussards]] [[noirs]].",
   "explain": "Charles Péguy, L'Argent."
  },
  {
   "id": "fill-13",
   "type": "fill",
   "notion": "peguy-hussards",
   "text": "Le [[violet]] n'est pas seulement la couleur des [[évêques]]",
   "explain": "Charles Péguy, L'Argent."
  },
  {
   "id": "fill-14",
   "type": "fill",
   "notion": "peguy-hussards",
   "text": "un immense [[dépôt]], gouvernemental, de jeunesse et de [[civisme]]",
   "explain": "Charles Péguy, L'Argent."
  },
  {
   "id": "fill-15",
   "type": "fill",
   "notion": "balzac-lambert",
   "text": "Vous ne faites [[rien]], Lambert !",
   "explain": "Honoré de Balzac, Louis Lambert."
  },
  {
   "id": "fill-16",
   "type": "fill",
   "notion": "balzac-lambert",
   "text": "le régime [[pénitentiaire]] observé dans les collèges",
   "explain": "Honoré de Balzac, Louis Lambert."
  },
  {
   "id": "fill-17",
   "type": "fill",
   "notion": "flaubert-bovary",
   "text": "vous me copierez vingt fois le verbe [[ridiculus]] [[sum]]",
   "explain": "Gustave Flaubert, Madame Bovary."
  },
  {
   "id": "fill-18",
   "type": "fill",
   "notion": "flaubert-bovary",
   "text": "Nous étions à l'[[étude]], quand le [[Proviseur]] entra",
   "explain": "Gustave Flaubert, Madame Bovary."
  },
  {
   "id": "fill-19",
   "type": "fill",
   "notion": "rabelais-adolescence",
   "text": "comme tous les petits [[enfants]] du [[pays]]",
   "explain": "François Rabelais, Gargantua, chapitre 11."
  },
  {
   "id": "fill-20",
   "type": "fill",
   "notion": "rabelais-adolescence",
   "text": "mettait la [[charrue]] avant les [[bœufs]]",
   "explain": "François Rabelais, Gargantua, chapitre 11."
  },
  {
   "id": "fill-21",
   "type": "fill",
   "notion": "rabelais-ponocrates",
   "text": "S'éveillait donc Gargantua environ [[quatre]] heures du matin.",
   "explain": "François Rabelais, Gargantua, chapitre 23."
  },
  {
   "id": "fill-22",
   "type": "fill",
   "notion": "rabelais-ponocrates",
   "text": "s'exerçant les [[corps]] comme ils avaient les [[âmes]] auparavant exercé",
   "explain": "François Rabelais, Gargantua, chapitre 23."
  },
  {
   "id": "fill-23",
   "type": "fill",
   "notion": "camus-maitre",
   "text": "ma première pensée, après ma [[mère]], a été pour vous",
   "explain": "Albert Camus, Lettre à Louis Germain + Le Premier Homme."
  },
  {
   "id": "fill-24",
   "type": "fill",
   "notion": "camus-maitre",
   "text": "la [[faim]] de la [[découverte]]",
   "explain": "Albert Camus, Lettre à Louis Germain + Le Premier Homme."
  },
  {
   "id": "fill-25",
   "type": "fill",
   "notion": "arendt-crise",
   "text": "apprendre aux enfants ce qu'est le [[monde]]",
   "explain": "Hannah Arendt, La Crise de la culture."
  },
  {
   "id": "match-1",
   "type": "match",
   "part": 1,
   "q": "Associe chaque expression de Rabelais à son sens figuré.",
   "pairs": [
    {
     "l": "« se couvrait d'un sac mouillé »",
     "r": "Il se défendait par une piètre excuse",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« mordait en riant »",
     "r": "Il faisait un reproche mordant en plaisantant",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« crachait souvent dans la sébile »",
     "r": "Il donnait de l'argent à la quête",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« battait froid »",
     "r": "Il agissait à contretemps : « il faut battre le fer quand il est chaud »",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« écorchait le renard »",
     "r": "Il vomissait, car ce travail donne la nausée",
     "n": "rabelais-adolescence"
    }
   ]
  },
  {
   "id": "match-2",
   "type": "match",
   "part": 1,
   "q": "Associe chaque expression de Rabelais à son sens figuré.",
   "pairs": [
    {
     "l": "« disait la patenôtre du singe »",
     "r": "Il remuait les babines, marmonnait des paroles indistinctes",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« menait les truies au foin »",
     "r": "Il changeait de propos",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« revenait à ses moutons »",
     "r": "Il revenait à son sujet",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« battait le chien devant le lion »",
     "r": "Il châtiait un petit devant un puissant, à qui la leçon est destinée",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« mettait la charrue avant les bœufs »",
     "r": "Il faisait les choses dans le mauvais ordre",
     "n": "rabelais-adolescence"
    }
   ]
  },
  {
   "id": "match-3",
   "type": "match",
   "part": 1,
   "q": "Associe chaque expression de Rabelais à son sens figuré.",
   "pairs": [
    {
     "l": "« ferrait les cigales »",
     "r": "Il tentait l'impossible",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« faisait chanter Magnificat à matines »",
     "r": "Il faisait les choses au mauvais moment : le Magnificat se chante le soir",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« ratissait le papier »",
     "r": "Il faisait une chose absurde : c'est le parchemin qu'on racle",
     "n": "rabelais-adolescence"
    },
    {
     "l": "« comptait sans son hôte »",
     "r": "Il se trompait dans ses prévisions et s'exposait à une déconvenue",
     "n": "rabelais-adolescence"
    }
   ]
  },
  {
   "id": "match-4",
   "type": "match",
   "part": 1,
   "q": "Associe chaque personnage à son rôle.",
   "pairs": [
    {
     "l": "Ponocrates",
     "r": "Précepteur humaniste de Gargantua",
     "n": "rabelais-ponocrates"
    },
    {
     "l": "Thubal Holoferne",
     "r": "Précepteur sophiste qui abrutit Gargantua",
     "n": "rabelais-ponocrates"
    },
    {
     "l": "Anagnostes",
     "r": "Page qui lit l'Écriture sainte",
     "n": "rabelais-ponocrates"
    },
    {
     "l": "Séraphin Calobarsy",
     "r": "Médecin qui purge Gargantua",
     "n": "rabelais-ponocrates"
    },
    {
     "l": "Grandgousier",
     "r": "Père de Gargantua",
     "n": "rabelais-adolescence"
    },
    {
     "l": "Charles Bovary",
     "r": "Le « nouveau » de l'incipit",
     "n": "flaubert-bovary"
    }
   ]
  },
  {
   "id": "match-5",
   "type": "match",
   "part": 3,
   "q": "Associe chaque personnage à son rôle.",
   "pairs": [
    {
     "l": "M. Roger",
     "r": "Maître d'études de Madame Bovary",
     "n": "flaubert-bovary"
    },
    {
     "l": "Louis Lambert",
     "r": "Élève surdoué du collège de Vendôme",
     "n": "balzac-lambert"
    },
    {
     "l": "Le Régent",
     "r": "Professeur qui dirige la classe de Lambert",
     "n": "balzac-lambert"
    },
    {
     "l": "Louis Germain",
     "r": "Instituteur réel de Camus",
     "n": "camus-maitre"
    },
    {
     "l": "M. Bernard",
     "r": "Instituteur du Premier Homme",
     "n": "camus-maitre"
    },
    {
     "l": "Les hussards noirs",
     "r": "Jeunes instituteurs de la IIIe République",
     "n": "peguy-hussards"
    }
   ]
  },
  {
   "id": "match-6",
   "type": "match",
   "part": 4,
   "q": "Associe chaque auteur à son œuvre.",
   "pairs": [
    {
     "l": "Rabelais",
     "r": "Gargantua",
     "n": "rabelais-adolescence"
    },
    {
     "l": "Rousseau",
     "r": "Discours sur l'inégalité",
     "n": "rousseau-perfectibilite"
    },
    {
     "l": "Balzac",
     "r": "Louis Lambert",
     "n": "balzac-lambert"
    },
    {
     "l": "Flaubert",
     "r": "Madame Bovary",
     "n": "flaubert-bovary"
    },
    {
     "l": "Hugo",
     "r": "Les Quatre Vents de l'esprit",
     "n": "hugo-chaque-enfant"
    }
   ]
  },
  {
   "id": "match-7",
   "type": "match",
   "part": 4,
   "q": "Associe chaque auteur à son œuvre.",
   "pairs": [
    {
     "l": "Ferry",
     "r": "Lettre aux instituteurs",
     "n": "ferry-lettre"
    },
    {
     "l": "Péguy",
     "r": "L'Argent",
     "n": "peguy-hussards"
    },
    {
     "l": "Camus",
     "r": "Lettre à Louis Germain",
     "n": "camus-maitre"
    },
    {
     "l": "Arendt",
     "r": "La Crise de la culture",
     "n": "arendt-crise"
    }
   ]
  }
 ],
 "authors": [
  "François Rabelais",
  "Rabelais",
  "Jean-Jacques Rousseau",
  "Rousseau",
  "Honoré de Balzac",
  "Balzac",
  "Gustave Flaubert",
  "Flaubert",
  "Victor Hugo",
  "Hugo",
  "Jules Ferry",
  "Ferry",
  "Charles Péguy",
  "Péguy",
  "Albert Camus",
  "Camus",
  "Hannah Arendt",
  "Arendt",
  "Voltaire",
  "Diderot",
  "Helvétius",
  "Virgile",
  "Ponocratès",
  "Ponocrates"
 ],
 "works": [
  "Gargantua",
  "Pantagruel",
  "Discours sur l'origine et les fondements de l'inégalité parmi les hommes",
  "Louis Lambert",
  "Madame Bovary",
  "Les Quatre Vents de l'esprit",
  "Les Contemplations",
  "Les Misérables",
  "L'Argent",
  "Le Premier Homme",
  "La Crise de la culture",
  "Lettre aux instituteurs"
 ]
});
