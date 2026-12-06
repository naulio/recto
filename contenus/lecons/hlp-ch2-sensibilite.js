/* Recto · Spécialité HLP, chapitre 2 : Les expressions de la sensibilité.
   Axe 1 : la recherche de soi. Introduction et parties I à IV : le goût, la sensibilité artistique, le paysage. */
Recto.add("hlp-ch2-sensibilite", (function () {

  /* Les deux citations du chapitre, recopiées telles quelles */
  const HUME = "Tout objet qui tend à causer du plaisir à son possesseur, et qui, en d'autres termes, est la cause propre du plaisir, plaît sûrement au spectateur par une subtile sympathie avec le possesseur.";
  const KANT = "Lorsque j'aime une œuvre, je ne peux [...] faire autrement qu'estimer que cet objet doit contenir un principe de satisfaction pour tous.";

  const parts = [
    { n: 0, roman: "", name: "Introduction", label: "Introduction", title: "Du goût au paysage",
      metaphor: "", essence: "Ce que l'on ressent devant une œuvre, une nature, une ville : est-ce seulement personnel ? Comment le former, le partager, le dire ?" },
    { n: 1, roman: "I", name: "Partie I", label: "Le goût", title: "Le goût et le jugement de goût",
      metaphor: "Chacun ses goûts ?", essence: "Hume, le goût collectif et culturel, l'accord de l'affect et de l'intellect, le jugement réfléchissant de Kant." },
    { n: 2, roman: "II", name: "Partie II", label: "La sensibilité artistique", title: "L'artiste, la catharsis et l'éducation de la sensibilité",
      metaphor: "Apprendre à voir", essence: "La contemplation, la forme propre et la catharsis d'Aristote, l'acuité sensible." },
    { n: 3, roman: "III", name: "Partie III", label: "Du bucolique au sublime", title: "Le paysage, du bucolique au sublime",
      metaphor: "La nature qui charme, puis qui dépasse", essence: "Virgile, shanshui, la découpe du paysage, le romantisme, le sublime, le paysage ambivalent et réflexif." },
    { n: 4, roman: "IV", name: "Partie IV", label: "Souffrance et ville", title: "Le paysage, miroir de la souffrance, et le paysage urbain",
      metaphor: "La nature, la ville et nous", essence: "Machiavel, Emma Bovary, Scheler, Baudelaire, Montaigne ; Haussmann, le flâneur, Balzac et Zola." }
  ];

  /* ---------------- LE COURS, PAGE PAR PAGE ---------------- */
  const course = [
    /* ---------- Introduction ---------- */
    { id: "fil", part: 0, sec: "Introduction", title: "Du goût au paysage : le fil du chapitre",
      lead: "Devant une œuvre, une nature, une ville : que ressent-on, et comment le former, le partager, le dire ?",
      body: [
        "Le chapitre part d'une impression que chacun connaît : devant une œuvre, on *ressent* quelque chose. Ce *sentiment* est-il seulement personnel, ou peut-il être partagé et discuté ?",
        "Le parcours se fait en trois temps. Il montre d'abord que le *jugement esthétique* est à la fois affectif et rationnel : ==partagé, et pourtant universalisable==. Il montre ensuite que ce jugement se *forme* : l'artiste transmet une perception épurée du réel, et la fréquentation des œuvres affine la sensibilité.",
        "Il suit enfin l'évolution du *regard sur le paysage* : du charme bucolique antique à l'ambivalence romantique (sublime, angoisse, retour sur soi), jusqu'au paysage urbain moderne. Le paysage illustre ce que l'art fait percevoir : ==une découpe symbolique du réel== qui éveille la sensibilité et renvoie l'humain à lui-même et à sa souffrance."
      ],
      side: [
        { k: "def", w: "Jugement esthétique", t: "Jugement par lequel on apprécie ou non une œuvre, un objet, un paysage : il mêle sentiment et raison." }
      ],
      key: "Trois questions : le goût est-il universel ? Comment la sensibilité se forme-t-elle ? Que révèle le paysage de l'humain ?",
      ns: ["fil"] },

    { id: "chacun", part: 0, sec: "Introduction", title: "« Chacun ses goûts » : une fausse évidence",
      lead: "Quand une discussion sur une œuvre s'arrête sur « chacun ses goûts », elle s'arrête trop tôt.",
      body: [
        "Il faut garder en tête, dès qu'on aborde la philosophie, que la formule « chacun ses goûts » est *fausse*. Elle donne l'impression de conclure, mais elle ramène la discussion à zéro : ==croire que le goût n'est qu'un sentiment, c'est se tromper==.",
        "Le chapitre la défait en deux gestes. D'abord, le goût n'est pas propre à chacun : il est *collectif*, il se *partage*, il dépend de la *culture*. Ensuite, il faut distinguer deux énoncés : ==« j'aime bien », qui est subjectif, et « c'est bien », qui prétend valoir pour tous==.",
        "Le problème est de comprendre comment on passe de l'un à l'autre sans quitter le jugement de goût."
      ],
      side: [
        { k: "warn", t: "Le piège : conclure par « chacun ses goûts ». Le goût s'argumente, se partage et vise l'universel." }
      ],
      key: "« Chacun ses goûts » est faux. Il faut passer du « j'aime bien » (subjectif) au « c'est bien » (qui vise tous).",
      ns: ["chacun"] },

    /* ---------- I. Le goût ---------- */
    { id: "hume", part: 1, sec: "A. Le goût comme sentiment", title: "Le goût comme sentiment : Hume",
      lead: "Au départ, tout le monde a l'impression que le goût est un sentiment.",
      body: [
        "On ressent un *intérêt*, une appréciation, une attirance envers un objet : ici un objet d'art, mais le propos vaut pour d'autres objets. *David Hume*, dans le *Traité de la nature humaine* (1739-1740), décrit cette attirance comme une *subtile sympathie*.",
        "Hume écrit que l'objet plaît « *sûrement* » : la formule marque qu'il n'a pas de certitude absolue. Définir un sentiment n'a rien d'évident, puisqu'il est ==subjectif== : nul n'a accès à la subjectivité d'autrui, et personne n'accède entièrement à la sienne. On peut seulement comprendre qu'un objet plaise ou non.",
        "D'où une définition volontairement *large* : qu'une chose plaise est une sorte de ==réciprocité==, une empathie avec l'objet, qui renvoie quelque chose d'intéressant."
      ],
      side: [
        { k: "q", t: HUME, a: "David Hume, Traité de la nature humaine (1739-1740)" }
      ],
      key: "Pour Hume, le goût est un sentiment : un objet plaît par une subtile sympathie. La définition reste volontairement large.",
      ns: ["hume"] },

    { id: "limites", part: 1, sec: "A. Le goût comme sentiment", title: "Deux limites de cette définition",
      lead: "Réduire le goût à un sentiment pose deux problèmes.",
      body: [
        "*Première limite : l'art est mis en concurrence avec la nature.* Un coucher de soleil, la pluie, une cascade peuvent causer le même plaisir. Or la concurrence ne tourne pas à l'avantage de l'art : la nature est accessible avant lui et ==directement liée aux sens==. Il n'y a rien à comprendre : cela plaît ou non.",
        "*Seconde limite : le goût devient relatif à chacun.* On en vient à dire : ce que j'aime est de l'art, ce que je n'aime pas n'en est pas. C'est une confusion fréquente : ==tout ce qui est beau n'est pas de l'art==. Un dribble ou un but extraordinaire au football peut « confiner à l'art », sans en être : il n'y a pas d'*intention de l'artiste*.",
        "Le goût ne peut donc pas se réduire à un sentiment personnel : il faut chercher ce qui le fonde."
      ],
      side: [
        { k: "def", w: "Beau et art", t: "Le beau peut se trouver dans la nature ou dans un geste sportif ; l'art suppose en plus l'intention d'un artiste." }
      ],
      key: "Le sentiment seul met l'art en concurrence avec la nature et rend le goût relatif. Tout ce qui est beau n'est pas de l'art.",
      ns: ["limites"] },

    { id: "collectif", part: 1, sec: "A. Le goût comme sentiment", title: "Le goût est collectif et culturel",
      lead: "Le goût n'est pas propre à chacun : le constat est quotidien.",
      body: [
        "*Le goût est collectif.* De nombreuses personnes ont la même appréciation pour une même musique, un même film, un même livre. Il est faux que chacun ait des goûts différents ; reste à se demander pourquoi cette collectivité existe.",
        "*Le goût se partage.* On peut faire découvrir une œuvre à quelqu'un, ou se la faire faire découvrir : le goût est « contagieux », il se propage de personne en personne. Certains films, d'abord diffusés dans quelques salles, connaissent ensuite un succès mondial (Star Wars) ; un film très promu peut au contraire échouer.",
        "*Le goût est aussi le résultat de la culture.* Le mot « aussi » compte : le goût n'est pas *que* culturel, car nul ne peut tout connaître et chacun forge sa culture avec ce qu'il perçoit. Mais ==l'inculture dessert le goût==."
      ],
      side: [
        { k: "ex", w: "Un seul style", t: "Celui qui se cantonne à un seul style de musique développe moins son goût que celui qui explore un large éventail." }
      ],
      key: "Le goût est collectif, il se partage (il est contagieux) et il est aussi le résultat de la culture : l'inculture le dessert.",
      ns: ["collectif"] },

    { id: "accord", part: 1, sec: "B. Du « j'aime bien » au « c'est bien »", title: "Un accord entre l'affect et l'intellect",
      lead: "Pour passer du « j'aime bien » au « c'est bien », il faut comprendre ce que c'est que faire l'expérience du beau.",
      body: [
        "Chaque fois qu'on apprécie une œuvre, un accord se produit entre deux éléments hétérogènes, présents chez tous les humains : le *sentiment* (j'aime, je n'aime pas), c'est l'*affect* ; et l'*intellect*. Le « moi » en jeu est ==universel==.",
        "Pour Kant, le beau est l'expérience d'un accord entre l'*imagination* (côté sentiments) et l'*entendement* (côté raison). Cela ne vaut pas que pour l'art : goûter un plat, regarder des vêtements (la mode) mêle de la même façon affect et raison.",
        "*La preuve par l'argumentation.* Lorsqu'une personne aime une œuvre et qu'une autre non, on cherche à convaincre : ==la raison est à l'intérieur du goût==, non extérieure à lui. Il ne s'agit pas de réussir à convaincre, mais de trouver des arguments (le jeu des acteurs, l'histoire…)."
      ],
      side: [
        { k: "def", w: "Affect et intellect", t: "L'affect : le sentiment (j'aime, je n'aime pas). L'intellect : la raison, qui comprend et argumente." }
      ],
      key: "Le beau est un accord entre affect (imagination) et intellect (entendement). Qu'on sache argumenter prouve que la raison est dans le goût.",
      ns: ["accord", "argumenter"] },

    { id: "reflechissant", part: 1, sec: "C. Le jugement réfléchissant", title: "Le jugement réfléchissant (Kant)",
      lead: "Ce mélange d'affect et de raison est ce que Kant appelle le jugement réfléchissant.",
      body: [
        "Dans la *Critique de la faculté de juger* (1790), Kant nomme *jugement réfléchissant* le jugement de goût. Il est « réfléchissant » parce qu'il a un rapport avec la raison, et parce qu'il ==produit lui-même sa propre universalité==, faute de concept.",
        "Le beau n'a pas de *concept* : sinon il suffirait, comme en mathématiques, de respecter des règles pour faire de l'art. Or l'art déborde les règles. Le goût, lié au beau, n'a donc pas de concept non plus.",
        "D'où la différence avec le *jugement logique* (un calcul, un raisonnement en histoire ou en littérature). Celui-ci obéit à des normes : ne pas se contredire, ne pas aller à l'encontre de la vérité et de la réalité. ==Le jugement de goût n'a ni fondement ni norme précise.=="
      ],
      side: [
        { k: "def", w: "Jugement réfléchissant", t: "Celui qui produit sa propre universalité faute de concept." }
      ],
      key: "Le jugement de goût est réfléchissant : sans concept ni norme, à la différence du jugement logique, il produit lui-même son universalité.",
      ns: ["reflechissant"] },

    { id: "universalite", part: 1, sec: "C. Le jugement réfléchissant", title: "Le goût produit sa propre universalité",
      lead: "Quand on aime une œuvre, on espère que d'autres l'aimeront.",
      body: [
        "Faute de concept, le jugement de goût *produit lui-même son universalité* : quand j'apprécie quelque chose, ==j'espère que d'autres l'apprécieront==. Kant écrit que celui qui aime une œuvre ne peut faire autrement que d'estimer qu'elle contient un *principe de satisfaction pour tous*.",
        "Cette universalité n'est pas celle d'une loi scientifique comme la gravitation : elle n'est ni démontrée ni imposée, elle est ==visée==. Passer du « j'aime bien » au « c'est bien », c'est précisément viser l'accord des autres.",
        "Kant opère ici un *renversement* : tout le monde le comprenait et le vivait intuitivement, mais il le rend *explicite*."
      ],
      side: [
        { k: "q", t: KANT, a: "Emmanuel Kant, Critique de la faculté de juger (1790)" }
      ],
      key: "Le jugement de goût vise un « principe de satisfaction pour tous » : une universalité visée, pas une loi comme la gravitation.",
      ns: ["universalite"] },

    { id: "autrui", part: 1, sec: "D. Le goût suppose autrui", title: "Le goût suppose toujours autrui",
      lead: "On n'aime jamais seul : même en appréciant, on ne peut se défaire des autres.",
      body: [
        "Cela ne veut pas dire penser à tout le monde à chaque fois, mais être un *représentant du goût* comme n'importe qui, inclus dans sa culture (avec des variations d'une civilisation à l'autre, mais aussi des points communs).",
        "Plusieurs preuves. On est toujours capable de faire écouter une musique ou découvrir un film : ==le goût est conçu comme partageable==, parce que l'humain vit en société. Les *musées* existent parce que l'art se partage ; si le goût n'était que subjectif, il n'y en aurait pas, et l'art n'aurait pas pu éclore, car personne n'aurait pu se faire connaître.",
        "L'*art grec*, venu jusqu'à nous depuis des millénaires, plaît encore : ce n'est donc pas subjectif. Marx s'étonnait déjà que l'on puisse encore apprécier les statues grecques."
      ],
      side: [
        { k: "ex", w: "Les musées", t: "Un goût purement subjectif n'aurait aucune raison de rassembler des œuvres pour que d'autres les voient." }
      ],
      key: "Le goût suppose autrui : il est partageable (musées, œuvres qui traversent les siècles comme l'art grec).",
      ns: ["autrui"] },

    /* ---------- II. La sensibilité artistique ---------- */
    { id: "contemplation", part: 2, sec: "A. Contemplation et catharsis", title: "La contemplation de l'artiste",
      lead: "Pour transmettre ce qu'il perçoit, l'artiste doit d'abord le contempler.",
      body: [
        "Les artistes, notamment les écrivains, font un important *travail de contemplation* : ce qu'ils perçoivent doit leur inspirer quelque chose. Cette contemplation permet de saisir la *forme propre* (ou forme pure) d'une chose, expression qui vient d'*Aristote*.",
        "Pour transmettre ce qu'il ressent du réel, l'artiste doit ensuite accomplir ce qu'Aristote appelle la *catharsis*. Le mot est grec et signifie ==« épurer, purification »== (la traduction est double). Aristote en parle dans *La Poétique* ; *poétique* vient du grec *poiesis*, « créer » : c'est l'art de créer.",
        "Difficulté : Aristote n'explique pas le terme. Il reprend les règles repérées dans la *tragédie* grecque (Eschyle, Sophocle, Euripide), déjà constituée avant lui. Pour les Grecs, le mot allait de soi ; pour les modernes, c'est un casse-tête."
      ],
      side: [
        { k: "def", w: "Poétique", t: "Du grec poiesis, « créer » : l'art de créer." }
      ],
      key: "Contempler, c'est saisir la forme propre d'une chose ; l'artiste la transmet par la catharsis (Aristote, La Poétique).",
      ns: ["contemplation"] },

    { id: "catharsis", part: 2, sec: "A. Contemplation et catharsis", title: "La catharsis : saisir l'essentiel",
      lead: "L'artiste ne montre pas la réalité telle quelle : il en saisit l'essentiel.",
      body: [
        "La catharsis tient en trois gestes. L'artiste ==saisit ce qu'il y a d'essentiel== dans un moment (un événement historique, un fait divers) ; il doit pour cela être *empathique*, affecté par l'événement. Il *épure* la réalité, de façon que le spectateur soit touché seulement du point de vue *sensible*. Il *symbolise*.",
        "Le défi est de taille : dans une tragédie comme dans un film, personne ne meurt vraiment, c'est une *illusion*. Pourtant, avec quelques mots, on nous touche alors qu'on sait que c'est faux, et certaines œuvres peuvent même nous transformer. ==On voit que la catharsis réussit parce qu'on est ému.==",
        "L'artiste doit donc faire ressentir sensiblement ce qu'il y a à percevoir de sensible."
      ],
      side: [
        { k: "warn", t: "La catharsis ne consiste pas à montrer la réalité : elle en saisit l'essentiel et l'épure." }
      ],
      key: "La catharsis (forme propre) : saisir l'essentiel, épurer la réalité, symboliser, pour toucher le spectateur de façon sensible.",
      ns: ["catharsis"] },

    { id: "acuite", part: 2, sec: "B. Éduquer sa sensibilité", title: "Apprendre à voir : l'acuité sensible",
      lead: "La sensibilité artistique n'est pas donnée une fois pour toutes : elle s'éduque.",
      body: [
        "C'est par la *fréquentation des œuvres d'art* que le jugement esthétique se perfectionne et s'approfondit. La sensibilité gagne en *acuité* au fil des œuvres rencontrées.",
        "L'acuité est le fait de devenir de plus en plus affûté, précis, fin dans son jugement esthétique ; l'acuité visuelle, par analogie, est le fait de voir très bien.",
        "Il faut donc ==« apprendre à voir »== : éduquer sa sensibilité artistique, quel que soit l'art, pour être touché (ou non) par ce que proposent les artistes. Le *spectre* des émotions et des sentiments s'élargit : on devient plus apte à percevoir, par exemple, l'horreur de la guerre. Ce point rejoint la partie I : *l'inculture dessert le goût*."
      ],
      side: [
        { k: "def", w: "Acuité", t: "Fait d'être de plus en plus affûté, précis, fin dans son jugement esthétique." }
      ],
      key: "Il faut apprendre à voir : fréquenter les œuvres affine la sensibilité (acuité) et élargit le spectre des émotions.",
      ns: ["acuite"] },

    /* ---------- III. Du bucolique au sublime ---------- */
    { id: "bucolique", part: 3, sec: "A. Les espaces bucoliques", title: "Les espaces bucoliques : Virgile",
      lead: "Depuis l'Antiquité, les poètes font l'éloge du charme des lieux naturels.",
      body: [
        "Depuis la poésie antique, les poètes veulent faire l'éloge du charme des lieux naturels, jugés presque idylliques : une campagne accueillante, des montagnes fabuleuses. Ces lieux sont les *espaces bucoliques*.",
        "L'auteur le plus caractéristique est romain : *Virgile*, dans les *Géorgiques*. Il décrit champs, montagnes, cascades, fleuves, prairies, assez précisément pour que ceux qui n'y ont pas accès ==voient ces lieux à travers les mots==. Il veut rendre ses lecteurs *esthètes* : contempler sans y être.",
        "Paradoxe : ce que décrit Virgile, ce sont surtout des lieux où les paysans travaillent, dans un labeur très pénible, sans percevoir leur beauté. Par de simples mots, il renverse une situation de pénibilité en situation de ==contemplation== : une projection de sensibilité sur l'autre."
      ],
      side: [
        { k: "def", w: "Esthète", t: "Celui qui apprécie un lieu, un endroit, une personne." }
      ],
      key: "Les espaces bucoliques sont des lieux charmants, idylliques ; Virgile (Géorgiques) les fait voir et apprécier par les mots.",
      ns: ["bucolique"] },

    { id: "mot-paysage", part: 3, sec: "A. Les espaces bucoliques", title: "Le mot « paysage » : de la Chine à la France",
      lead: "Le mot n'a pas la même histoire en Chine et en Occident.",
      body: [
        "En Chine, « paysage » se dit *shanshui* : littéralement « monts et rivières » (shan, les monts ; shui, les rivières). Le terme date du IVᵉ siècle ; il figure parmi les plus anciens termes renvoyant au paysage, d'après la *philologie*, la science de l'origine des mots. Les *maîtres calligraphes* avaient une appréciation particulière du paysage : certains écrivaient directement sur des rochers, des cascades.",
        "Leurs écrits expliquent le *Tao*, le chemin à suivre pour arriver à contempler : c'est au lecteur de ==trouver sa voie d'entrée==.",
        "En France, le mot arrive beaucoup plus tard : il apparaît au *XVIᵉ siècle* et désigne alors une ==étendue de pays==, ce que l'on voit d'un seul aspect. On peut le rapprocher de Descartes, pour qui toute chose est étendue dans l'espace."
      ],
      side: [
        { k: "def", w: "Shanshui", t: "« Monts et rivières » : le mot chinois pour dire paysage." }
      ],
      key: "Shanshui (« monts et rivières ») dès le IVᵉ siècle en Chine ; en français, « paysage » apparaît au XVIᵉ siècle : une étendue de pays.",
      ns: ["paysage"] },

    { id: "decoupe", part: 3, sec: "A. Les espaces bucoliques", title: "Le paysage, une découpe",
      lead: "Une étendue de pays n'est jamais perçue en entier : le regard choisit.",
      body: [
        "En se promenant, on ne perçoit qu'une infime partie de l'ensemble (à gauche, devant, à droite, derrière). Volontairement ou non, le regard *découpe* ce qu'il perçoit en séquences, en images ; et ==l'une de ces découpes devient représentative==, le *symbole* de tout ce qui a été perçu dans le lieu.",
        "*Victor Hugo*, dans *Les Contemplations*, fait une découpe poétique du paysage : par ses métaphores, il donne à percevoir tel ou tel lieu.",
        "*Nicolas Poussin* (XVIIᵉ siècle) illustre le paysage bucolique en peinture. Dans *Paysage avec Diogène* (milieu du XVIIᵉ siècle, Louvre), une rivière coule en S au premier plan, la forêt occupe la gauche, quelques personnages sont en bas à droite, les lignes fuient vers un ciel au fond. *Les Quatre Saisons* sont aussi des paysages bucoliques."
      ],
      side: [
        { k: "def", w: "Paysage (découpe)", t: "Une découpe de l'étendue perçue, dont une partie symbolise l'ensemble." }
      ],
      key: "Le paysage est une découpe symbolique de l'étendue perçue : Hugo la fait en mots, Poussin en peinture bucolique.",
      ns: ["paysage"] },

    { id: "romantisme", part: 3, sec: "B. Romantisme et nature", title: "Romantisme : la nature qui dépasse l'humain",
      lead: "Du paysage charmant au paysage qui interpelle : le romantisme change le rapport à la nature.",
      body: [
        "Environ cent cinquante ans après Poussin, le *romantisme*, courant littéraire, travaille la psychologie des personnages et les sentiments, et montre ==la tragédie du vécu humain==. La nature n'est plus simplement belle à voir : elle *interpelle*, parce qu'elle nous *dépasse*. On est subjugué par ses forces.",
        "*Freud*, dans *Malaise dans la civilisation* (1930), décrit ce sentiment : l'humanité s'est sentie, tout le temps, toute petite face à la nature, qu'elle ne parvient pas à dominer (tremblement de terre, éruption volcanique, simple orage). Les sciences devaient aider à la comprendre, mais elles rabaissent aussi : on mesure que les connaissances sont infinies. La *technologie* n'aide pas tant : elle peut être effroyable, directement (les armes) ou indirectement (conséquences environnementales)."
      ],
      side: [
        { k: "def", w: "Romantisme", t: "Courant littéraire qui travaille la psychologie des personnages et les sentiments, et montre la tragédie du vécu humain." }
      ],
      key: "Pour les romantiques, la nature n'est plus seulement charmante : elle dépasse l'humain (Freud), qui se sent tout petit.",
      ns: ["romantisme"] },

    { id: "sublime", part: 3, sec: "B. Romantisme et nature", title: "Le sublime",
      lead: "Une nouvelle forme de beauté : ce qui impressionne et dépasse.",
      body: [
        "Au XVIIIᵉ siècle, deux philosophes mettent en avant une nouvelle catégorie esthétique : le *sublime*. L'Irlandais *Edmund Burke* le traite dans sa *Recherche philosophique sur l'origine de nos idées du sublime et du beau* (1757), *Emmanuel Kant* dans la *Critique de la faculté de juger* (1790).",
        "Le sublime désigne à la fois ce qu'on trouve ==superbe, merveilleux== et la puissance de la nature, qui domine totalement l'humain et à laquelle on ne peut faire face : la tempête, le chaos, le raz-de-marée, le volcan en éruption. Il est *merveilleux mais effrayant* : réellement dangereux.",
        "Ce sublime inspire les artistes : *Le Radeau de la Méduse* de Géricault, *Turner*, qui montre le gigantisme d'une nature potentiellement terrible, *Delacroix*, dont les paysages sont perturbés par le vent et l'orage."
      ],
      side: [
        { k: "def", w: "Sublime", t: "Le merveilleux mêlé à la puissance de la nature qui domine l'humain : à la fois admirable et effrayant." }
      ],
      key: "Le sublime (Burke, Kant) : l'humain est dépassé par la puissance de la nature, merveilleuse et effrayante à la fois.",
      ns: ["sublime"] },

    { id: "ambivalent", part: 3, sec: "C. Un paysage ambivalent", title: "Un paysage ambivalent, fantastique, réflexif",
      lead: "Le paysage plaît et inquiète à la fois : il devient un miroir.",
      body: [
        "Dès lors, les paysages ne sont plus simplement bucoliques : ils deviennent *ambivalents*, car ils plaisent mais inquiètent. Un sentiment ambivalent peut produire de l'*angoisse* : on ne sait plus quoi en penser, on trouve cela merveilleux et dangereux.",
        "Devenu un inconnu, le paysage devient un *milieu fantastique* : on y imagine d'abord des êtres merveilleux (elfes, fées, trolls), puis des êtres violents et destructeurs (Mary Shelley). Il est alors à la fois lieu d'*exploration naturelle* (on le décrit tel qu'il est) et d'*exploration imaginaire* (rites, cultes, monde fantasmagorique).",
        "Cette exploration imaginaire explore aussi l'*intériorité du sujet* : c'est un *mouvement réflexif*, qui fait revenir à soi. ==Le monde imaginaire est un miroir de l'humain==, qui s'y réinterroge, comme dans les films d'horreur."
      ],
      side: [
        { k: "def", w: "Ambivalent", t: "Qui plaît mais inquiète : un tel sentiment peut produire de l'angoisse." },
        { k: "def", w: "Mouvement réflexif", t: "Mouvement qui fait revenir à soi, comme le reflet d'un miroir." }
      ],
      key: "Le paysage romantique est ambivalent (il plaît, il inquiète), fantastique, et sert de miroir : un mouvement réflexif qui ramène à soi.",
      ns: ["ambivalent", "reflexif"] },

    /* ---------- IV. Souffrance et ville ---------- */
    { id: "vecu-1", part: 4, sec: "A. Le paysage, miroir de la souffrance", title: "Les lieux traversés, image du vécu humain",
      lead: "Le sujet romantique fantasme un monde irréel et, par là, se saisit lui-même.",
      body: [
        "Les *lieux traversés* deviennent l'image de la souffrance humaine, du *vécu humain*. Même des œuvres qui paraissent éloignées reprennent ce vécu : dans *Star Wars*, le rapport au père, la tentation de devenir méchant, le côté obscur de la Force. ==L'humain peut être méchant.==",
        "*Machiavel*, dans *Le Prince*, fait comprendre que l'humain peut tout vouloir, dans les limites de ce qui est humainement atteignable, donc aussi vouloir le mal. Pour que l'État reste pérenne, le prince doit, s'il le faut, aller à l'encontre de l'humanité et de la religion.",
        "Le paysage, naturel ou imaginaire, n'est donc pas qu'un décor : il renvoie à l'humain sa propre part sombre."
      ],
      side: [
        { k: "ex", w: "Les films d'horreur", t: "Les personnages vont où ils ne devraient pas aller : le spectateur y retrouve ses peurs." }
      ],
      key: "Les lieux traversés sont l'image du vécu humain : l'humain peut être méchant et vouloir le mal (Machiavel).",
      ns: ["vecu"] },

    { id: "vecu-2", part: 4, sec: "A. Le paysage, miroir de la souffrance", title: "Emma Bovary : l'ennui et la souffrance",
      lead: "Un roman qui fait de la souffrance humaine son sujet.",
      body: [
        "*Madame Bovary*, roman de *Flaubert* paru en 1857, illustre le romantisme et la souffrance. Emma s'ennuie profondément de la répétition de sa vie quotidienne et de son couple. Elle espère retrouver l'amour, trompe son mari, puis découvre que cela n'apporte rien et s'ennuie de nouveau, passant de main en main.",
        "Emma se croit très intelligente et cultivée, comme la bourgeoisie de l'époque : le personnage est presque aussi absurde que ceux des films d'horreur, qui vont là où il ne faut pas aller.",
        "Le message : ==les sentiments sont aussi une souffrance==, qui la rattrape quand elle pense lui échapper, fuir sa vie. Au-delà de l'absurdité du personnage, son histoire est ==l'histoire de la souffrance humaine==."
      ],
      side: [
        { k: "ex", w: "Emma Bovary", t: "L'ennui, l'amour qui ne tient pas ses promesses, la souffrance qui rattrape : le vécu humain en miniature." }
      ],
      key: "Emma Bovary (Flaubert, 1857) s'ennuie, aime, s'ennuie encore : la souffrance la rattrape toujours.",
      ns: ["vecu"] },

    { id: "souffrance", part: 4, sec: "A. Le paysage, miroir de la souffrance", title: "Scheler, Baudelaire, Montaigne : la souffrance",
      lead: "Trois auteurs, une même idée : le vécu humain est entaché de souffrance.",
      body: [
        "*Max Scheler*, dans *Le Sens de la souffrance*, rappelle que l'on a toujours l'impression de pouvoir échapper aux aléas de la vie, mais que ==la souffrance rattrape toujours==.",
        "*Baudelaire*, dans *Les Fleurs du mal* (1857), joue sur la métaphore du titre : ce ne sont pas les fleurs qui sont mauvaises. Les fleurs représentent le vécu humain, et ce vécu est ==entaché de souffrance==.",
        "Chez *Montaigne* (*Essais*), on retrouve l'idée qu'être heureux n'est que la satisfaction de ne pas souffrir, le plaisir d'échapper à la souffrance. Conséquence : ne pas aimer par peur de souffrir revient à ne pas vivre.",
        "Si la nature, et la nature humaine, renvoient à l'humain sa souffrance, l'humain a pu vouloir créer un *paysage artificiel* : le paysage urbain."
      ],
      side: [
        { k: "warn", t: "Dans Les Fleurs du mal, le « mal » est la souffrance du vécu humain, non une accusation contre les fleurs." }
      ],
      key: "Pour Scheler et Baudelaire, la souffrance rattrape toujours et entache le vécu ; chez Montaigne, être heureux, c'est ne pas souffrir.",
      ns: ["souffrance"] },

    { id: "ville", part: 4, sec: "B. Le paysage urbain", title: "Le paysage urbain : de la ville à la ville pensée",
      lead: "La ville moderne est un paysage totalement artificiel, lié à la modernité.",
      body: [
        "Jusqu'au XIXᵉ siècle, les villes n'étaient pas pensées comme des lieux rassurants et agréables à vivre : plutôt des *lieux de transition*. Deux changements : l'*exode rural* et la *révolution industrielle* conduisent à vivre en ville pour travailler, devenir salarié dans les usines ; la ville devient un *lieu de vie*, que l'on peut modifier pour la rendre agréable.",
        "Paris en est l'exemple. Avant *Haussmann*, ses rues sont étroites, boueuses, presque sans pavés. Les travaux d'Haussmann (de 1853 à 1870) rasent de nombreux immeubles ; naît alors un ==esthétisme de la perspective==, on crée des jardins. Paris, éclairée la nuit par des réverbères au gaz, devient la *ville lumière*.",
        "Ces mutations font de la ville un lieu d'*inspiration*, mais aussi de *contestation* : avec les usines et les travailleurs naissent les premières contestations sociales. Marx et Engels publient le *Manifeste du Parti communiste* en 1848."
      ],
      side: [
        { k: "def", w: "Paysage urbain", t: "Paysage totalement artificiel, lié à la modernité." }
      ],
      key: "Exode rural, révolution industrielle, Haussmann (1853-1870) : la ville devient un lieu de vie pensé, d'inspiration et de contestation.",
      ns: ["ville"] },

    { id: "flaneur", part: 4, sec: "B. Le paysage urbain", title: "Baudelaire, le flâneur et les peintres",
      lead: "La ville attire et angoisse : la même ambiguïté que face à la nature.",
      body: [
        "*Baudelaire* écrit sur l'urbanisme : certains de ses poèmes sont inspirés par les transformations de Paris. Comme face à la nature, il montre une *ambiguïté* : les villes deviennent ==attractives, mais restent angoissantes== et impressionnantes. Il en parle dans la section « Tableaux parisiens » des *Fleurs du mal*, et dans *Le Spleen de Paris*, recueil distinct. On y est confronté à une nouveauté et à d'énormes destructions ; le rapport à l'esthétisme devient totalement nouveau : on se laisse transporter, la ville devient un lieu touristique.",
        "Le *flâneur* se promène dans Paris tout en étant emporté par la foule, indépendamment de sa volonté (comme dans un flot), et cherche à contenter sa curiosité.",
        "Les peintres s'en inspirent : l'*impressionnisme* est inspiré par l'urbanisme ; le *divisionnisme* (Seurat), par la modification extraordinaire des villes avec l'arrivée des usines."
      ],
      side: [
        { k: "def", w: "Flâneur", t: "Celui qui se balade dans la ville, mais est emporté par la foule." }
      ],
      key: "Baudelaire montre une ville attractive mais angoissante ; le flâneur est emporté par la foule ; impressionnisme et divisionnisme s'en inspirent.",
      ns: ["flaneur"] },

    { id: "romanciers", part: 4, sec: "B. Le paysage urbain", title: "Les romanciers : Balzac et Zola",
      lead: "La ville entre dans le roman et oriente les destins.",
      body: [
        "*Balzac*, dans *La Comédie humaine*, fait de Paris un lieu qui compte. Dans *Le Père Goriot* (1834-1835), *Rastignac* est presque guidé par la ville, qui lui indique la voie à suivre pour devenir riche.",
        "*Zola*, avec *Nana* (1880), suit son héroïne à travers le Paris du *Second Empire* (1852-1870), au moment où commencent les transformations de la ville. Nana passe de logements modestes aux hôtels particuliers, avec toutes les horreurs qui lui arrivent.",
        "Dans les deux romans, ==la ville n'est pas un simple décor== : elle oriente les personnages. Du paysage naturel au paysage urbain, le regard sur ce qui nous entoure reste ce par quoi l'humain se découvre lui-même."
      ],
      side: [
        { k: "ex", w: "Rastignac", t: "Le personnage est presque guidé par la ville : elle lui indique la voie à suivre pour devenir riche." }
      ],
      key: "Balzac (Le Père Goriot, 1834-1835) et Zola (Nana, 1880) font de la ville un acteur du roman, qui oriente les destins.",
      ns: ["romanciers"] }
  ];

  /* ---------------- FICHES ---------------- */
  const notions = {
    "fil": { part: 0, title: "Du goût au paysage",
      essentiel: "Le chapitre montre que le jugement esthétique est à la fois affectif et rationnel, partagé et universalisable ; que ce jugement se forme par la fréquentation des œuvres, l'artiste transmettant une perception épurée du réel ; puis que le regard sur le paysage évolue, du charme bucolique à l'ambivalence romantique et au paysage urbain.",
      retenir: ["Le jugement esthétique mêle sentiment et raison.", "Il se forme : l'artiste épure le réel, les œuvres affinent la sensibilité.", "Le paysage évolue : bucolique, romantique, urbain.", "Le paysage est une découpe symbolique du réel qui renvoie l'humain à lui-même."],
      citation: "", piege: "Ne pas traiter le goût, la sensibilité et le paysage comme trois sujets séparés : le paysage illustre ce que l'art fait percevoir.",
      video: "le goût jugement esthétique sensibilité paysage philosophie HLP" },
    "chacun": { part: 0, title: "« Chacun ses goûts » : une fausse évidence",
      essentiel: "La formule « chacun ses goûts » est fausse : elle ramène la discussion à zéro. Le goût est collectif, il se partage, il dépend de la culture. Il faut distinguer « j'aime bien » (subjectif) et « c'est bien » (qui prétend valoir pour tous).",
      retenir: ["« Chacun ses goûts » ne conclut rien.", "Le goût est collectif, partagé, culturel.", "« J'aime bien » : subjectif.", "« C'est bien » : prétention à l'universel."],
      citation: "", piege: "Conclure une discussion sur une œuvre par « chacun ses goûts » : le goût s'argumente.",
      video: "chacun ses goûts philosophie jugement de goût" },
    "hume": { part: 1, title: "Le goût comme sentiment : Hume",
      essentiel: "Pour Hume, le goût est un sentiment : on ressent un intérêt, une attirance envers un objet, par une subtile sympathie. Le mot « sûrement » marque l'absence de certitude absolue : un sentiment est subjectif, donc difficile à définir. La définition est volontairement large.",
      retenir: ["Le goût est une attirance envers un objet.", "Subtile sympathie : une réciprocité, une empathie avec l'objet.", "« Sûrement » : pas de certitude absolue.", "Nul n'a accès à la subjectivité d'autrui."],
      citation: HUME, piege: "Hume décrit un sentiment : cette définition reste insuffisante, et le chapitre la dépasse.",
      video: "Hume goût sentiment subtile sympathie" },
    "limites": { part: 1, title: "Les limites du goût comme sentiment",
      essentiel: "Définir le goût comme un sentiment a deux limites. L'art est mis en concurrence avec la nature, qui est accessible avant lui et directement liée aux sens. Et le goût devient relatif à chacun : ce que j'aime est de l'art, ce que je n'aime pas n'en est pas. Or tout ce qui est beau n'est pas de l'art : il y faut l'intention d'un artiste.",
      retenir: ["L'art concurrencé par la nature (coucher de soleil, cascade).", "La nature plaît directement aux sens : rien à comprendre.", "Le goût devient relatif : confusion entre aimer et art.", "Tout ce qui est beau n'est pas de l'art : intention de l'artiste."],
      citation: "", piege: "Confondre « beau » et « art » : un but de football peut être très beau sans être de l'art.",
      video: "différence beau et art intention de l'artiste philosophie" },
    "collectif": { part: 1, title: "Le goût est collectif et culturel",
      essentiel: "Le goût n'est pas propre à chacun : beaucoup de personnes apprécient les mêmes musiques, films, livres. Il se partage, il est contagieux (Star Wars). Il est aussi le résultat de la culture, mais pas seulement : nul ne connaît tout. L'inculture dessert le goût.",
      retenir: ["Le goût est collectif.", "Le goût se partage : il est contagieux.", "Il est aussi le résultat de la culture, et pas seulement.", "L'inculture dessert le goût."],
      citation: "", piege: "Le mot « aussi » compte : le goût n'est pas uniquement le produit de la culture.",
      video: "le goût est-il culturel philosophie" },
    "accord": { part: 1, title: "Un accord entre l'affect et l'intellect",
      essentiel: "Apprécier une œuvre, c'est faire l'expérience d'un accord entre deux éléments hétérogènes présents chez tous : l'affect (le sentiment) et l'intellect. Pour Kant, le beau est un accord entre l'imagination et l'entendement. Cela vaut aussi pour un plat, la mode.",
      retenir: ["Deux éléments hétérogènes : affect et intellect.", "Le « moi » en jeu est universel.", "Kant : accord de l'imagination et de l'entendement.", "Cela vaut aussi pour la cuisine et la mode."],
      citation: "", piege: "Réduire le beau au seul affect : l'intellect y participe toujours.",
      video: "Kant beau imagination entendement accord" },
    "argumenter": { part: 1, title: "La raison est dans le goût : l'argumentation",
      essentiel: "Quand deux personnes ne partagent pas le même avis sur une œuvre, on cherche à convaincre. Cela prouve que la raison est à l'intérieur du goût : celui qui apprécie peut trouver des arguments (le jeu des acteurs, l'histoire). L'exercice scolaire « pourquoi a-t-on aimé cette œuvre ? » repose sur cette idée. Les goûts diffèrent quand l'accord ne se produit pas chez l'autre.",
      retenir: ["On argumente pour défendre ce qu'on aime.", "La raison est à l'intérieur du goût.", "Peu importe qu'on convainque : on sait argumenter.", "Les goûts diffèrent quand l'accord ne se produit pas."],
      citation: "", piege: "Argumenter ne veut pas dire réussir à convaincre l'autre.",
      video: "argumenter goût préférences philosophie" },
    "reflechissant": { part: 1, title: "Le jugement réfléchissant (Kant)",
      essentiel: "Kant nomme jugement réfléchissant le jugement de goût : il a un rapport avec la raison et il produit lui-même sa propre universalité faute de concept. Le beau n'a pas de concept ; le jugement de goût n'a donc ni fondement ni norme précise, à la différence du jugement logique qui obéit à des normes (non-contradiction, respect de la vérité et de la réalité).",
      retenir: ["Jugement réfléchissant : produit sa propre universalité faute de concept.", "Le beau n'a pas de concept : l'art déborde les règles.", "Jugement logique : normes, non-contradiction, vérité.", "Jugement de goût : ni fondement ni norme précise."],
      citation: "", piege: "Ne pas confondre jugement de goût et jugement logique : le premier n'a pas de norme précise.",
      video: "Kant jugement réfléchissant Critique de la faculté de juger" },
    "universalite": { part: 1, title: "Le goût produit sa propre universalité",
      essentiel: "Quand j'apprécie, j'espère que d'autres apprécieront : le jugement de goût produit lui-même son universalité. Pour Kant, celui qui aime une œuvre estime qu'elle contient un principe de satisfaction pour tous. Cette universalité n'est pas celle d'une loi comme la gravitation : elle est visée. Kant rend explicite ce que chacun vivait implicitement.",
      retenir: ["J'espère que d'autres apprécieront.", "Un principe de satisfaction pour tous.", "Pas une loi scientifique comme la gravitation.", "Kant rend explicite ce qui était vécu implicitement."],
      citation: KANT, piege: "L'universalité du goût n'est pas démontrée comme une loi physique : elle est visée, espérée.",
      video: "Kant principe de satisfaction pour tous universalité du goût" },
    "autrui": { part: 1, title: "Le goût suppose toujours autrui",
      essentiel: "On ne peut se défaire des autres en appréciant : on est un représentant du goût, inclus dans sa culture. Le goût est partageable : on fait écouter une musique, découvrir un film ; les musées existent parce que l'art se partage ; l'art n'aurait pas pu éclore si le goût était purement subjectif ; l'art grec plaît encore après des millénaires.",
      retenir: ["Un représentant du goût, inclus dans sa culture.", "Le goût est partageable : l'humain vit en société.", "Les musées montrent que l'art se partage.", "L'art grec plaît encore : ce n'est pas subjectif."],
      citation: "", piege: "Être un représentant du goût ne veut pas dire penser à tout le monde à chaque fois.",
      video: "le goût suppose autrui musée art grec philosophie" },
    "contemplation": { part: 2, title: "La contemplation et la forme propre",
      essentiel: "Les artistes font un travail de contemplation pour que ce qu'ils perçoivent leur inspire quelque chose. Cela permet de saisir la forme propre (ou forme pure) d'une chose, expression d'Aristote, avant de la transmettre par la catharsis. Aristote en parle dans La Poétique (du grec poiesis, créer) et reprend les règles de la tragédie.",
      retenir: ["Un travail de contemplation.", "Saisir la forme propre (forme pure) : Aristote.", "La Poétique : l'art de créer (poiesis).", "Aristote reprend les règles de la tragédie grecque."],
      citation: "", piege: "Aristote n'explique pas le terme de catharsis : il reprend les règles de la tragédie.",
      video: "Aristote Poétique catharsis forme propre" },
    "catharsis": { part: 2, title: "La catharsis : saisir l'essentiel",
      essentiel: "La catharsis, mot grec signifiant épurer, purification, est le fait que l'artiste ne montre pas la réalité mais en saisit l'essentiel : empathique, affecté par l'événement, il épure la réalité pour que le spectateur soit touché du seul point de vue sensible. Il symbolise. Malgré l'illusion (personne ne meurt vraiment), l'œuvre émeut et peut transformer.",
      retenir: ["Épurer : saisir l'essentiel du réel.", "L'artiste est empathique, affecté par l'événement.", "Symboliser : on est ému alors qu'on sait que c'est faux.", "Faire ressentir sensiblement ce qu'il y a de sensible à percevoir."],
      citation: "", piege: "La catharsis n'est pas la reproduction de la réalité : c'est son épuration.",
      video: "catharsis Aristote tragédie définition" },
    "acuite": { part: 2, title: "Apprendre à voir : l'acuité sensible",
      essentiel: "La fréquentation des œuvres d'art perfectionne le jugement esthétique : la sensibilité gagne en acuité, c'est-à-dire en précision et en finesse, comme l'acuité visuelle est le fait de voir très bien. Il faut « apprendre à voir » : éduquer sa sensibilité, quel que soit l'art, pour élargir le spectre des émotions et percevoir par exemple l'horreur de la guerre.",
      retenir: ["La fréquentation des œuvres affine le jugement.", "Acuité : être affûté, précis, fin.", "« Il faut apprendre à voir ».", "Le spectre des émotions s'élargit."],
      citation: "", piege: "La sensibilité artistique ne se reçoit pas toute faite : elle s'éduque.",
      video: "éduquer sa sensibilité artistique apprendre à voir" },
    "bucolique": { part: 3, title: "Les espaces bucoliques : Virgile",
      essentiel: "Depuis la poésie antique, les poètes font l'éloge du charme des lieux naturels presque idylliques : ce sont les espaces bucoliques. Virgile, poète romain, les décrit dans les Géorgiques assez précisément pour que ceux qui n'y ont pas accès les voient à travers les mots, et pour rendre ses lecteurs esthètes. Paradoxe : il décrit des lieux de travail pénible, qu'il transforme en contemplation.",
      retenir: ["Espaces bucoliques : lieux naturels charmants, idylliques.", "Virgile, Géorgiques : décrire pour faire voir.", "L'esthète apprécie un lieu, une personne.", "Des mots renversent la pénibilité en contemplation."],
      citation: "", piege: "Virgile est un poète romain.",
      video: "Virgile Géorgiques paysage bucolique" },
    "paysage": { part: 3, title: "Le paysage : un mot, une découpe",
      essentiel: "En Chine, le paysage se dit shanshui, « monts et rivières », dès le IVᵉ siècle ; les maîtres calligraphes écrivent sur les rochers et leurs écrits expliquent le Tao. En français, le mot apparaît au XVIᵉ siècle et désigne une étendue de pays. Le regard découpe cette étendue, et une découpe devient le symbole de l'ensemble (Hugo, Poussin).",
      retenir: ["Shanshui : monts et rivières, dès le IVᵉ siècle.", "Français : paysage au XVIᵉ siècle, étendue de pays.", "Le regard découpe : une découpe symbolise l'ensemble.", "Hugo, Les Contemplations ; Poussin, paysages bucoliques."],
      citation: "", piege: "Un paysage n'est jamais perçu en entier : il est toujours une découpe.",
      video: "shanshui paysage chinois monts et rivières" },
    "romantisme": { part: 3, title: "Romantisme : la nature qui dépasse l'humain",
      essentiel: "Le romantisme, courant littéraire, travaille la psychologie des personnages et les sentiments et montre la tragédie du vécu humain. La nature y interpelle, parce qu'elle dépasse l'humain. Freud, dans Malaise dans la civilisation (1930), explique que l'humanité s'est sentie toute petite face à la nature. Les sciences rabaissent aussi, et la technologie peut être effroyable.",
      retenir: ["Romantisme : psychologie, sentiments, tragédie du vécu.", "La nature interpelle, car elle nous dépasse.", "Freud : l'humain petit face à la nature.", "Sciences et technologie : des limites."],
      citation: "", piege: "La nature romantique n'est pas seulement belle à voir : elle interpelle.",
      video: "romantisme nature Freud malaise dans la civilisation" },
    "sublime": { part: 3, title: "Le sublime",
      essentiel: "Le sublime est la nouvelle catégorie esthétique du XVIIIᵉ siècle (Burke, 1757 ; Kant, 1790). Il désigne l'humain dépassé par la puissance de la nature, à la fois merveilleuse et effrayante : tempête, chaos, raz-de-marée, volcan. Il inspire Géricault (Le Radeau de la Méduse), Turner, Delacroix.",
      retenir: ["Une nouvelle catégorie esthétique, une nouvelle forme de beauté.", "Burke (irlandais, 1757), Kant (1790).", "Merveilleux et effrayant à la fois.", "Radeau de la Méduse, Turner, Delacroix."],
      citation: "", piege: "Le sublime n'est pas que l'effroi : il mêle l'admiration et la crainte.",
      video: "sublime Kant Burke nature esthétique" },
    "ambivalent": { part: 3, title: "Ambivalence, fantastique et miroir",
      essentiel: "Le paysage romantique plaît mais inquiète : il est ambivalent, et peut produire de l'angoisse. Inconnu, il devient un milieu fantastique (elfes, fées, trolls, puis êtres violents : Mary Shelley), d'exploration naturelle et imaginaire. Cette exploration explore aussi l'intériorité du sujet : un mouvement réflexif, qui fait revenir à soi comme un miroir.",
      retenir: ["Ambivalent : il plaît mais inquiète.", "Un milieu fantastique, d'abord féérique puis angoissant.", "Exploration naturelle et exploration imaginaire.", "Mouvement réflexif : le monde imaginaire est un miroir de l'humain."],
      citation: "", piege: "Ambivalent ne veut pas dire indifférent : le paysage attire et inquiète en même temps.",
      video: "paysage romantique ambivalent fantastique" },
    "reflexif": { part: 3, title: "Le mouvement réflexif",
      essentiel: "Le mouvement réflexif est un mouvement qui fait revenir à soi, comme le reflet d'un miroir. Le monde imaginaire du paysage romantique permet d'explorer l'intériorité du sujet : on se met dans des situations psychologiquement tendues, comme dans les films d'horreur. L'humain s'y réinterroge.",
      retenir: ["Revenir à soi, comme le reflet d'un miroir.", "Explorer l'intériorité du sujet.", "Le monde imaginaire est un miroir de l'humain.", "Le sujet romantique se saisit lui-même en fantasmant un monde irréel."],
      citation: "", piege: "Le paysage imaginaire n'est pas une évasion : il ramène l'humain à lui-même.",
      video: "mouvement réflexif miroir romantisme sujet" },
    "vecu": { part: 4, title: "Le vécu humain : Machiavel et Emma Bovary",
      essentiel: "Les lieux traversés deviennent l'image du vécu humain et de sa souffrance. Machiavel, dans Le Prince, fait comprendre que l'humain peut vouloir le mal ; le prince doit parfois aller à l'encontre de l'humanité et de la religion. Dans Madame Bovary (Flaubert, 1857), Emma s'ennuie, aime, s'ennuie de nouveau : la souffrance la rattrape quand elle pense lui échapper.",
      retenir: ["Les lieux traversés : l'image du vécu humain.", "Machiavel : l'humain peut vouloir le mal.", "Emma Bovary : ennui, amour, ennui encore.", "Son histoire est l'histoire de la souffrance humaine."],
      citation: "", piege: "Madame Bovary date de 1857 ; Emma est absurde mais pas un cas isolé : elle illustre la souffrance humaine.",
      video: "Madame Bovary ennui romantisme Flaubert" },
    "souffrance": { part: 4, title: "Scheler, Baudelaire, Montaigne : la souffrance",
      essentiel: "Scheler (Le Sens de la souffrance) : on croit pouvoir échapper aux aléas de la vie, mais la souffrance rattrape toujours. Baudelaire (Les Fleurs du mal) : les fleurs représentent le vécu humain, entaché de souffrance. Montaigne (Essais) : être heureux, c'est ne pas souffrir. Ne pas aimer par peur de souffrir revient à ne pas vivre.",
      retenir: ["Scheler : la souffrance rattrape toujours.", "Baudelaire : le vécu humain est entaché de souffrance.", "Montaigne : être heureux, c'est échapper à la souffrance.", "Fuir la souffrance en n'aimant pas, c'est ne pas vivre."],
      citation: "", piege: "Dans Les Fleurs du mal, ce ne sont pas les fleurs qui sont mauvaises : elles représentent le vécu humain.",
      video: "Baudelaire Les Fleurs du mal souffrance Scheler" },
    "ville": { part: 4, title: "Le paysage urbain et Haussmann",
      essentiel: "Le paysage urbain est un paysage totalement artificiel, lié à la modernité. Avec l'exode rural et la révolution industrielle (XIXᵉ siècle), la ville devient un lieu de vie que l'on peut modifier. Les travaux d'Haussmann (1853-1870) rasent d'anciens quartiers et créent perspectives et jardins ; Paris devient la ville lumière. La ville inspire et suscite la contestation (Manifeste du Parti communiste, 1848).",
      retenir: ["Paysage urbain : artificiel, lié à la modernité.", "Exode rural et révolution industrielle au XIXᵉ siècle.", "Haussmann, 1853-1870 : perspective, jardins, ville lumière.", "Inspiration, mais aussi contestation sociale."],
      citation: "", piege: "Le Manifeste du Parti communiste date de 1848 ; les travaux d'Haussmann vont de 1853 à 1870.",
      video: "Haussmann transformation de Paris paysage urbain" },
    "flaneur": { part: 4, title: "Baudelaire, le flâneur, les peintres",
      essentiel: "Baudelaire montre face à la ville la même ambiguïté que face à la nature : elle attire mais angoisse (Tableaux parisiens dans Les Fleurs du mal ; Le Spleen de Paris, recueil distinct). Le flâneur se promène, emporté par la foule, et contente sa curiosité. Impressionnisme et divisionnisme (Seurat) s'inspirent de la ville.",
      retenir: ["Baudelaire : ville attractive mais angoissante.", "Tableaux parisiens, section des Fleurs du mal.", "Flâneur : emporté par la foule, curieux.", "Impressionnisme, divisionnisme (Seurat)."],
      citation: "", piege: "Le Spleen de Paris est un recueil distinct des Fleurs du mal.",
      video: "Baudelaire flâneur Paris Haussmann" },
    "romanciers": { part: 4, title: "Les romanciers : Balzac et Zola",
      essentiel: "Balzac, dans La Comédie humaine (Le Père Goriot, 1834-1835), montre Rastignac presque guidé par la ville, qui lui indique la voie pour devenir riche. Zola, dans Nana (1880), suit son héroïne dans le Paris du Second Empire (1852-1870), au moment où la ville se transforme. Dans les deux romans, la ville oriente les personnages.",
      retenir: ["Balzac : La Comédie humaine, Le Père Goriot.", "Rastignac, guidé par la ville.", "Zola : Nana, Paris du Second Empire (1852-1870).", "La ville n'est pas un simple décor."],
      citation: "", piege: "Le Second Empire commence en 1852 (coup d'État en 1851) et s'achève en 1870.",
      video: "Balzac Zola Paris roman Rastignac Nana" }
  };

  /* ---------------- EXERCICES ---------------- */
  const exercises = [];
  const cnt = {};
  const add = (type, list) => list.forEach(e => { cnt[type] = (cnt[type] || 0) + 1; exercises.push(Object.assign({ id: type + "-" + cnt[type], type }, e)); });

  add("qcm", [
    { notion: "fil", q: "Dans quel ordre le chapitre avance-t-il ?",
      options: ["Le jugement de goût, la sensibilité artistique, puis le paysage", "Le paysage, le jugement de goût, puis la sensibilité artistique", "La sensibilité artistique, la ville, puis le jugement de goût", "Le sublime, le goût, puis le paysage bucolique"], answer: 0,
      explain: "Le goût (partie I), la sensibilité qui se forme (II), puis le regard sur le paysage (III et IV)." },
    { notion: "fil", q: "Que montre le paysage dans l'ensemble du chapitre ?",
      options: ["Une découpe symbolique du réel qui renvoie l'humain à lui-même", "Une copie exacte de la nature, sans interprétation", "Un décor sans lien avec la sensibilité", "Un objet réservé aux seuls peintres"], answer: 0,
      explain: "Le paysage illustre ce que l'art fait percevoir et ramène l'humain à sa souffrance." },
    { notion: "chacun", q: "Que dit-on de la formule « chacun ses goûts » ?",
      options: ["Qu'elle est fausse et ramène la discussion à zéro", "Qu'elle résume la thèse de Kant", "Qu'elle prouve que le goût est purement inné", "Qu'elle est vraie pour les arts mais fausse pour la nature"], answer: 0,
      explain: "Le goût est collectif, partagé, argumentable." },
    { notion: "chacun", q: "Que sépare la distinction « j'aime bien » / « c'est bien » ?",
      options: ["Un énoncé subjectif et un énoncé qui prétend valoir pour tous", "Un jugement sur l'art et un jugement sur la nature", "Un goût inné et un goût acquis", "Un jugement logique et un calcul mathématique"], answer: 0,
      explain: "Le chapitre explique comment on passe de l'un à l'autre." },
    { notion: "hume", q: "Comment Hume décrit-il l'attirance qu'on éprouve pour un objet ?",
      options: ["Comme une subtile sympathie avec l'objet", "Comme un calcul des avantages de l'objet", "Comme un accord entre imagination et entendement", "Comme une purification de l'âme"], answer: 0,
      explain: "Hume, Traité de la nature humaine : l'objet plaît par une subtile sympathie." },
    { notion: "hume", q: "Que marque le mot « sûrement » chez Hume ?",
      options: ["L'absence de certitude absolue : un sentiment est subjectif et difficile à définir", "La certitude que tous les hommes aiment la même chose", "L'idée que le goût est une science exacte", "Le refus de toute définition du goût"], answer: 0,
      explain: "Nul n'a accès à la subjectivité d'autrui : la définition est volontairement large." },
    { notion: "limites", q: "Pourquoi la concurrence avec la nature ne tourne-t-elle pas à l'avantage de l'art ?",
      options: ["La nature est accessible avant l'art et directement liée aux sens", "La nature est toujours plus belle que n'importe quelle œuvre", "L'art ne plaît qu'aux savants", "La nature est le produit d'une intention d'artiste"], answer: 0,
      explain: "Un coucher de soleil plaît sans rien avoir à comprendre." },
    { notion: "limites", q: "Qu'est-ce qui sépare le beau de l'art ?",
      options: ["L'intention de l'artiste", "Le prix de l'objet", "Le nombre de personnes qui l'aiment", "La rareté de l'objet"], answer: 0,
      explain: "Un but de football peut être beau sans être de l'art : il n'y a pas d'intention de l'artiste." },
    { notion: "collectif", q: "Que montre le fait que beaucoup de personnes aiment la même musique ?",
      options: ["Que le goût est collectif et non propre à chacun", "Que le goût est une affaire de hasard", "Que la musique ne demande aucune culture", "Que le goût est identique chez tous les peuples"], answer: 0,
      explain: "Il est faux que chacun ait des goûts différents." },
    { notion: "collectif", q: "Que signifie le mot « aussi » dans « le goût est aussi le résultat de la culture » ?",
      options: ["Le goût n'est pas uniquement culturel", "Le goût est entièrement culturel", "Le goût ne dépend jamais de la culture", "Le goût est le contraire de la culture"], answer: 0,
      explain: "Nul ne peut tout connaître : chacun forge sa culture avec ce qu'il perçoit." },
    { notion: "accord", q: "Entre quoi se produit l'accord de l'expérience du beau, selon Kant ?",
      options: ["L'imagination et l'entendement", "La nature et l'art", "Le plaisir et l'utilité", "La mémoire et la volonté"], answer: 0,
      explain: "Côté sentiments (imagination) et côté raison (entendement)." },
    { notion: "accord", q: "Pourquoi goûter un plat relève-t-il du même mélange que regarder une œuvre ?",
      options: ["Il mêle aussi affect et raison", "Il ne mobilise que les sens", "Il dépend uniquement de la mode", "Il suppose une intention d'artiste"], answer: 0,
      explain: "Ce n'est pas propre à l'art : un plat, une boisson, des vêtements mêlent affect et intellect." },
    { notion: "argumenter", q: "Qu'est-ce qui montre que la raison est à l'intérieur du goût ?",
      options: ["On cherche à convaincre celui qui n'aime pas ce qu'on aime", "On aime sans pouvoir expliquer pourquoi", "Les goûts sont tous identiques", "On évite de parler de ce qu'on aime"], answer: 0,
      explain: "Celui qui apprécie est capable de trouver des arguments pour défendre ce qu'il apprécie." },
    { notion: "argumenter", q: "Que prouve l'exercice scolaire « pourquoi a-t-on aimé cette œuvre ? »",
      options: ["Qu'on sait intuitivement que le goût a à voir avec la raison", "Que le goût est une affaire de mémoire", "Que seul un expert sait ce qui est beau", "Que le goût n'a aucune règle"], answer: 0,
      explain: "S'il existe, c'est qu'on sait que le goût peut s'expliquer." },
    { notion: "reflechissant", q: "Pourquoi le jugement de goût est-il dit « réfléchissant » ?",
      options: ["Il a un rapport avec la raison et produit lui-même son universalité", "Il reflète les goûts de la majorité", "Il applique un concept à un cas", "Il se contente de décrire une sensation"], answer: 0,
      explain: "Kant, Critique de la faculté de juger (1790)." },
    { notion: "reflechissant", q: "Qu'est-ce qui distingue le jugement logique du jugement de goût ?",
      options: ["Il obéit à des normes : non-contradiction, respect de la vérité et de la réalité", "Il ne demande aucune connaissance", "Il n'a besoin d'aucun argument", "Il porte uniquement sur l'art"], answer: 0,
      explain: "Le jugement de goût n'a ni fondement ni norme précise." },
    { notion: "universalite", q: "Que signifie « produire sa propre universalité » ?",
      options: ["Quand j'apprécie, j'espère que d'autres apprécieront", "Imposer son goût à tous", "Appliquer une loi scientifique", "Montrer que tous les goûts se valent"], answer: 0,
      explain: "L'universalité est visée, non démontrée." },
    { notion: "universalite", q: "En quoi l'universalité du goût diffère-t-elle d'une loi comme la gravitation ?",
      options: ["Elle n'est ni démontrée ni imposée : elle est visée", "Elle est vérifiée par l'expérience", "Elle vaut seulement pour un peuple", "Elle suppose un concept du beau"], answer: 0,
      explain: "Il s'agit d'un principe de satisfaction pour tous, pas d'une loi physique." },
    { notion: "autrui", q: "Que prouve l'existence des musées ?",
      options: ["Que l'art se partage : le goût n'est pas purement subjectif", "Que l'art est réservé aux riches", "Que le goût est inné", "Que la nature est moins belle que l'art"], answer: 0,
      explain: "Si le goût n'était que subjectif, on n'aurait pas fait de musées." },
    { notion: "autrui", q: "Que montre le fait que l'art grec plaise encore ?",
      options: ["Que le goût n'est pas purement subjectif", "Que l'art grec est le seul vrai art", "Que le goût ne change jamais", "Que la technique des Grecs était simple"], answer: 0,
      explain: "Venu jusqu'à nous depuis des millénaires, il plaît encore : ce n'est pas subjectif." },
    { notion: "contemplation", q: "Que permet la contemplation de l'artiste ?",
      options: ["Saisir la forme propre d'une chose", "Copier la réalité sans rien changer", "Se détacher de toute émotion", "Appliquer des règles mathématiques"], answer: 0,
      explain: "L'expression « forme propre » (ou forme pure) vient d'Aristote." },
    { notion: "contemplation", q: "Dans quel ouvrage Aristote parle-t-il de la catharsis ?",
      options: ["La Poétique", "La République", "Les Contemplations", "Les Géorgiques"], answer: 0,
      explain: "Poétique vient de poiesis, créer : l'art de créer." },
    { notion: "catharsis", q: "Que fait l'artiste dans la catharsis ?",
      options: ["Il saisit l'essentiel et épure la réalité", "Il reproduit fidèlement un fait divers", "Il évite toute émotion", "Il explique le réel par des concepts"], answer: 0,
      explain: "Le spectateur doit être touché seulement du point de vue sensible." },
    { notion: "catharsis", q: "Pourquoi peut-on dire que la catharsis réussit, malgré l'illusion ?",
      options: ["Parce qu'on est ému alors qu'on sait que c'est faux", "Parce que le spectateur croit que c'est vrai", "Parce que l'artiste explique son procédé", "Parce que personne ne meurt vraiment"], answer: 0,
      explain: "Dans une tragédie, personne ne meurt vraiment, et pourtant l'œuvre touche." },
    { notion: "acuite", q: "Comment la sensibilité artistique se perfectionne-t-elle ?",
      options: ["Par la fréquentation des œuvres d'art", "Par la lecture de règles esthétiques", "Par l'isolement et le silence", "Par la seule intuition"], answer: 0,
      explain: "La sensibilité gagne en acuité au fil des œuvres rencontrées." },
    { notion: "acuite", q: "Que signifie « acuité » appliquée au jugement esthétique ?",
      options: ["Être de plus en plus affûté, précis, fin", "Être de plus en plus rapide", "Être de plus en plus sévère", "Être de plus en plus indifférent"], answer: 0,
      explain: "Par analogie avec l'acuité visuelle : voir très bien." },
    { notion: "bucolique", q: "Que sont les espaces bucoliques ?",
      options: ["Des lieux naturels charmants, presque idylliques", "Des paysages de tempête", "Des quartiers de ville modernes", "Des lieux de travail industriel"], answer: 0,
      explain: "Une campagne accueillante, des montagnes fabuleuses." },
    { notion: "bucolique", q: "Quel est le paradoxe des Géorgiques de Virgile ?",
      options: ["Il décrit comme beaux des lieux où les paysans peinent sans en voir la beauté", "Il décrit des lieux qu'il n'a jamais vus", "Il rejette toute description de la nature", "Il écrit pour les seuls paysans lettrés"], answer: 0,
      explain: "Par des mots, il renverse la pénibilité en contemplation." },
    { notion: "paysage", q: "Que signifie shanshui ?",
      options: ["Monts et rivières", "Voie et chemin", "Terre et ciel", "Forêt et jardin"], answer: 0,
      explain: "Le mot chinois pour paysage, attesté dès le IVᵉ siècle." },
    { notion: "paysage", q: "Pourquoi le paysage est-il une découpe ?",
      options: ["Le regard ne perçoit qu'une partie de l'étendue, dont l'une devient symbole de l'ensemble", "Le peintre coupe la toile en morceaux", "Le paysage est toujours cadré par une fenêtre", "Le mot vient du verbe découper"], answer: 0,
      explain: "Volontairement ou non, le regard découpe en images." },
    { notion: "romantisme", q: "Qu'est-ce qui change dans le rapport romantique à la nature ?",
      options: ["Elle interpelle car elle dépasse l'humain", "Elle devient un simple décor", "Elle est désormais maîtrisée par la technique", "Elle cesse d'inspirer les artistes"], answer: 0,
      explain: "On est subjugué par les forces de la nature." },
    { notion: "romantisme", q: "Que décrit Freud dans Malaise dans la civilisation, à propos de la nature ?",
      options: ["L'humain s'est senti tout petit face à la nature qu'il ne domine pas", "L'humain a toujours dominé la nature", "La nature n'est que le produit de la technique", "La nature est mauvaise par essence"], answer: 0,
      explain: "Tremblement de terre, éruption volcanique, simple orage." },
    { notion: "sublime", q: "Qui met en avant le sublime comme catégorie esthétique ?",
      options: ["Burke et Kant", "Aristote et Platon", "Hume et Hegel", "Virgile et Hugo"], answer: 0,
      explain: "Burke (1757) et Kant (1790)." },
    { notion: "sublime", q: "Quelle est la caractéristique du sublime ?",
      options: ["Il est à la fois merveilleux et effrayant", "Il est toujours rassurant", "Il est réservé aux jardins", "Il suppose l'intention d'un artiste"], answer: 0,
      explain: "La tempête, le chaos, le volcan : impressionnants et pourtant sublimes." },
    { notion: "ambivalent", q: "Qu'est-ce qu'un paysage ambivalent ?",
      options: ["Un paysage qui plaît mais inquiète", "Un paysage sans intérêt", "Un paysage purement imaginaire", "Un paysage uniquement urbain"], answer: 0,
      explain: "L'ambivalence peut produire de l'angoisse." },
    { notion: "ambivalent", q: "Pourquoi le paysage devient-il un milieu fantastique ?",
      options: ["Devenu un inconnu, on y crée des mondes et des êtres merveilleux puis violents", "Parce qu'il est mieux connu des savants", "Parce qu'il disparaît des villes", "Parce que l'art se détourne de la nature"], answer: 0,
      explain: "Elfes, fées, trolls, puis des êtres destructeurs (Mary Shelley)." },
    { notion: "reflexif", q: "Que désigne le mouvement réflexif ?",
      options: ["Un mouvement qui fait revenir à soi, comme un miroir", "Un mouvement d'évasion loin de soi", "Un mouvement de foule", "Un mouvement d'exploration géographique"], answer: 0,
      explain: "Le monde imaginaire est un miroir de l'humain." },
    { notion: "reflexif", q: "Que permet l'exploration imaginaire du paysage ?",
      options: ["Explorer l'intériorité du sujet", "Décrire exactement les lieux", "Échapper à toute émotion", "Mesurer les forces de la nature"], answer: 0,
      explain: "On se met dans des situations psychologiquement tendues, et l'humain se réinterroge." },
    { notion: "vecu", q: "Que fait comprendre Machiavel dans Le Prince, selon le chapitre ?",
      options: ["Que l'humain peut vouloir le mal", "Que l'humain est toujours bon", "Que la nature est mauvaise", "Que la religion suffit à gouverner"], answer: 0,
      explain: "Le prince doit, s'il le faut, aller à l'encontre de l'humanité et de la religion." },
    { notion: "vecu", q: "Pourquoi Emma Bovary souffre-t-elle ?",
      options: ["Elle s'ennuie, espère l'amour, puis s'ennuie de nouveau", "Elle est privée de toute culture", "Elle vit dans la misère", "Elle ne connaît jamais l'amour"], answer: 0,
      explain: "Les sentiments sont aussi une souffrance qui la rattrape." },
    { notion: "souffrance", q: "Que représentent les fleurs dans Les Fleurs du mal ?",
      options: ["Le vécu humain, entaché de souffrance", "La beauté pure de la nature", "Les péchés des poètes", "Les jardins de Paris"], answer: 0,
      explain: "Ce ne sont pas les fleurs qui sont mauvaises." },
    { notion: "souffrance", q: "Quelle idée retrouve-t-on chez Montaigne dans les Essais ?",
      options: ["Être heureux, c'est ne pas souffrir", "Le bonheur est dans la richesse", "La souffrance est un mythe", "Le bonheur est dans l'ennui"], answer: 0,
      explain: "Le plaisir d'échapper à la souffrance." },
    { notion: "ville", q: "Quels changements du XIXᵉ siècle font de la ville un lieu de vie ?",
      options: ["L'exode rural et la révolution industrielle", "La Révolution française et l'Empire", "L'invention de l'imprimerie", "Le retour à la campagne"], answer: 0,
      explain: "On va vivre en ville pour travailler dans les usines." },
    { notion: "ville", q: "Qu'apportent les travaux d'Haussmann à Paris ?",
      options: ["Une esthétique de la perspective, des jardins, l'éclairage au gaz", "La disparition des usines", "Le retour des rues étroites", "Un repli de la ville sur elle-même"], answer: 0,
      explain: "Ils rasent de nombreux immeubles et font de Paris la ville lumière." },
    { notion: "flaneur", q: "Qui est le flâneur ?",
      options: ["Celui qui se promène dans la ville, emporté par la foule", "Celui qui fuit la ville", "Un peintre impressionniste", "Un ouvrier d'usine"], answer: 0,
      explain: "Il cherche aussi à contenter sa curiosité." },
    { notion: "flaneur", q: "Quelle est l'attitude de Baudelaire face à la ville ?",
      options: ["Une ambiguïté : attractive mais angoissante", "Un rejet total", "Une admiration sans réserve", "L'indifférence"], answer: 0,
      explain: "La même ambiguïté que face à la nature." },
    { notion: "romanciers", q: "Que montre Rastignac dans Le Père Goriot ?",
      options: ["Un personnage presque guidé par la ville vers la richesse", "Un paysan nostalgique", "Un poète refusant la ville", "Un ouvrier en révolte"], answer: 0,
      explain: "La ville lui indique la voie à suivre pour devenir riche." },
    { notion: "romanciers", q: "Dans quel Paris se déroule Nana de Zola ?",
      options: ["Le Paris du Second Empire, en pleine transformation", "Le Paris médiéval", "Le Paris de la Révolution", "Le Paris de la Libération"], answer: 0,
      explain: "Second Empire : 1852-1870." }
  ]);

  /* Explications de texte : les deux citations du chapitre */
  add("qcm", [
    { notion: "hume", passage: HUME,
      src: "David Hume, Traité de la nature humaine (1739-1740)", q: "Que veut dire Hume par « subtile sympathie » ?",
      options: ["Une empathie, une réciprocité entre le spectateur et l'objet", "Une ruse du spectateur pour obtenir l'objet", "Un jugement logique sur l'objet", "Une haine déguisée envers le possesseur"], answer: 0,
      explain: "Le plaisir ressenti passe de l'objet ou de son possesseur au spectateur." },
    { notion: "hume", passage: HUME,
      src: "David Hume, Traité de la nature humaine (1739-1740)", q: "Que rapproche Hume du goût dans ce passage ?",
      options: ["Le sentiment de plaisir", "Le concept du beau", "Le calcul de l'utilité", "La règle de l'art"], answer: 0,
      explain: "Le goût est rapproché d'un sentiment : il plaît par sympathie." },
    { notion: "universalite", passage: KANT,
      src: "Emmanuel Kant, Critique de la faculté de juger (1790)", q: "Que veut dire « principe de satisfaction pour tous » ?",
      options: ["Celui qui aime une œuvre estime que tous devraient l'aimer", "Tout le monde aime nécessairement la même chose", "Une loi scientifique du plaisir", "Un impôt payé pour les musées"], answer: 0,
      explain: "L'universalité est visée par le jugement de goût." },
    { notion: "universalite", passage: KANT,
      src: "Emmanuel Kant, Critique de la faculté de juger (1790)", q: "Que montre l'expression « je ne peux faire autrement » ?",
      options: ["Que cette prétention est spontanée : on ne peut s'empêcher de juger ainsi", "Que l'on obéit à un ordre", "Que le goût est une loi de la nature", "Que l'on doute de ce qu'on aime"], answer: 0,
      explain: "Kant rend explicite ce que chacun vit implicitement." }
  ]);

  add("vf", [
    { notion: "fil", s: "Le chapitre suit l'évolution du regard sur le paysage, du bucolique à l'urbain.", a: true, explain: "Bucolique, romantique, urbain." },
    { notion: "fil", s: "Le goût, la sensibilité et le paysage sont trois sujets sans lien.", a: false, explain: "Le paysage illustre ce que l'art fait percevoir." },
    { notion: "chacun", s: "Dire « chacun ses goûts » est le sommet de la réflexion sur l'art.", a: false, explain: "C'est une formule fausse, qui ramène la discussion à zéro." },
    { notion: "chacun", s: "« C'est bien » prétend valoir pour tous, à la différence de « j'aime bien ».", a: true, explain: "Passage du subjectif à l'universel." },
    { notion: "hume", s: "Hume décrit le goût comme une subtile sympathie.", a: true, explain: "Traité de la nature humaine." },
    { notion: "hume", s: "Pour Hume, le goût est une connaissance démontrée par la raison.", a: false, explain: "Pour Hume, c'est un sentiment." },
    { notion: "limites", s: "Tout ce qui est beau est de l'art.", a: false, explain: "L'art suppose l'intention de l'artiste." },
    { notion: "limites", s: "La nature plaît directement aux sens, sans rien à comprendre.", a: true, explain: "D'où la concurrence avec l'art." },
    { notion: "collectif", s: "Le goût est contagieux : il se propage de personne en personne.", a: true, explain: "Exemple : Star Wars." },
    { notion: "collectif", s: "L'inculture n'a aucun effet sur le goût.", a: false, explain: "L'inculture dessert le goût." },
    { notion: "accord", s: "Le beau est un accord entre l'imagination et l'entendement.", a: true, explain: "Selon Kant." },
    { notion: "accord", s: "Le goût relève uniquement de l'affect.", a: false, explain: "L'intellect y participe aussi." },
    { notion: "argumenter", s: "Argumenter prouve que la raison est à l'intérieur du goût.", a: true, explain: "On cherche à convaincre celui qui n'aime pas." },
    { notion: "argumenter", s: "Argumenter suppose de convaincre effectivement l'autre.", a: false, explain: "Il suffit de savoir trouver des arguments." },
    { notion: "reflechissant", s: "Le jugement de goût obéit à des normes précises comme le jugement logique.", a: false, explain: "Il n'a ni fondement ni norme précise." },
    { notion: "reflechissant", s: "Le beau n'a pas de concept.", a: true, explain: "Sinon il suffirait de respecter des règles pour faire de l'art." },
    { notion: "universalite", s: "L'universalité du goût est celle d'une loi comme la gravitation.", a: false, explain: "Elle est visée, non démontrée." },
    { notion: "universalite", s: "Kant explicite ce que chacun comprenait intuitivement.", a: true, explain: "Un renversement : de l'implicite à l'explicite." },
    { notion: "autrui", s: "Les musées existent parce que l'art se partage.", a: true, explain: "Un goût purement subjectif n'en aurait pas besoin." },
    { notion: "autrui", s: "Apprécier une œuvre se fait toujours indépendamment des autres.", a: false, explain: "Le goût suppose toujours autrui." },
    { notion: "contemplation", s: "L'expression « forme propre » vient d'Aristote.", a: true, explain: "Elle désigne ce que l'artiste saisit par sa contemplation." },
    { notion: "contemplation", s: "Aristote explique en détail le sens de la catharsis.", a: false, explain: "Il reprend les règles de la tragédie sans expliquer le terme." },
    { notion: "catharsis", s: "La catharsis consiste à montrer la réalité telle quelle.", a: false, explain: "Elle épure la réalité et en saisit l'essentiel." },
    { notion: "catharsis", s: "L'artiste doit être empathique, affecté par l'événement.", a: true, explain: "Il saisit l'essentiel pour toucher le spectateur." },
    { notion: "acuite", s: "La sensibilité artistique est donnée une fois pour toutes.", a: false, explain: "Elle s'éduque par la fréquentation des œuvres." },
    { notion: "acuite", s: "« Il faut apprendre à voir » : éduquer sa sensibilité élargit le spectre des émotions.", a: true, explain: "On devient plus apte à être touché." },
    { notion: "bucolique", s: "Virgile est un poète grec.", a: false, explain: "Il est romain." },
    { notion: "bucolique", s: "Virgile fait voir des lieux à ceux qui n'y ont pas accès.", a: true, explain: "Par des descriptions précises." },
    { notion: "paysage", s: "En français, le mot « paysage » apparaît au XVIᵉ siècle.", a: true, explain: "Il désigne une étendue de pays." },
    { notion: "paysage", s: "Shanshui signifie « les voies et les chemins ».", a: false, explain: "Shanshui : monts et rivières." },
    { notion: "romantisme", s: "Pour les romantiques, la nature est seulement belle à voir.", a: false, explain: "Elle interpelle, car elle dépasse l'humain." },
    { notion: "romantisme", s: "Malaise dans la civilisation est de Freud.", a: true, explain: "Publié en 1930." },
    { notion: "sublime", s: "Edmund Burke est un philosophe irlandais.", a: true, explain: "Recherche philosophique sur l'origine de nos idées du sublime et du beau (1757)." },
    { notion: "sublime", s: "Le Radeau de la Méduse est de Turner.", a: false, explain: "Il est de Géricault." },
    { notion: "ambivalent", s: "Un sentiment ambivalent peut produire de l'angoisse.", a: true, explain: "On trouve cela merveilleux et dangereux." },
    { notion: "ambivalent", s: "Le paysage romantique reste purement bucolique.", a: false, explain: "Il devient ambivalent et fantastique." },
    { notion: "reflexif", s: "Le mouvement réflexif fait revenir à soi, comme un miroir.", a: true, explain: "L'humain s'y réinterroge." },
    { notion: "reflexif", s: "Le monde imaginaire éloigne le sujet de lui-même.", a: false, explain: "Il explore au contraire l'intériorité du sujet." },
    { notion: "vecu", s: "Madame Bovary est un roman de Flaubert, paru en 1857.", a: true, explain: "Emma s'ennuie, aime, souffre." },
    { notion: "vecu", s: "Machiavel pense que l'humain est incapable de vouloir le mal.", a: false, explain: "Il fait comprendre que l'humain peut vouloir le mal." },
    { notion: "souffrance", s: "Max Scheler a écrit Le Sens de la souffrance.", a: true, explain: "La souffrance rattrape toujours." },
    { notion: "souffrance", s: "Les Fleurs du mal condamnent les fleurs, jugées mauvaises.", a: false, explain: "Les fleurs représentent le vécu humain." },
    { notion: "ville", s: "Les travaux d'Haussmann vont de 1853 à 1870.", a: true, explain: "Ils transforment Paris." },
    { notion: "ville", s: "Le Manifeste du Parti communiste date de 1848.", a: true, explain: "Marx et Engels." },
    { notion: "flaneur", s: "Le Spleen de Paris est un recueil distinct des Fleurs du mal.", a: true, explain: "Baudelaire a écrit les deux." },
    { notion: "flaneur", s: "Le flâneur domine la foule et la guide.", a: false, explain: "Il est emporté par la foule." },
    { notion: "romanciers", s: "Dans Le Père Goriot, Rastignac est presque guidé par la ville.", a: true, explain: "Balzac, La Comédie humaine." },
    { notion: "romanciers", s: "Nana de Zola se déroule au Moyen Âge.", a: false, explain: "Dans le Paris du Second Empire." }
  ]);

  add("fill", [
    { notion: "chacun", plain: true, text: "« [[Chacun]] ses goûts » est une formule [[fausse]] : elle ramène la discussion à zéro.", explain: "Le goût est collectif et argumentable." },
    { notion: "limites", plain: true, text: "Tout ce qui est [[beau]] n'est pas de l'[[art]] : il y faut l'[[intention]] de l'artiste.", explain: "Un but de football peut être beau sans être de l'art." },
    { notion: "hume", text: "Tout objet […] plaît sûrement au spectateur par une [[subtile]] [[sympathie]] avec le possesseur.", explain: "Hume, Traité de la nature humaine." },
    { notion: "universalite", text: "[…] cet objet doit contenir un principe de [[satisfaction]] pour [[tous]].", explain: "Kant, Critique de la faculté de juger." },
    { notion: "accord", plain: true, text: "Le beau est un accord entre l'[[imagination]] et l'[[entendement]].", explain: "Côté sentiments et côté raison (Kant)." },
    { notion: "reflechissant", plain: true, text: "Le jugement réfléchissant produit sa propre [[universalité]] faute de [[concept]].", explain: "Il n'a ni fondement ni norme précise." },
    { notion: "contemplation", plain: true, text: "« Poétique » vient du grec [[poiesis]], « [[créer]] » : l'art de créer.", explain: "Aristote, La Poétique." },
    { notion: "catharsis", plain: true, text: "La catharsis consiste à [[épurer]] la réalité pour en saisir l'[[essentiel]].", explain: "L'artiste symbolise et touche le spectateur." },
    { notion: "acuite", plain: true, text: "Il faut apprendre à [[voir]] : la sensibilité gagne en [[acuité|acuite]] au fil des œuvres.", explain: "Affûtée, précise, fine." },
    { notion: "bucolique", plain: true, text: "Virgile, poète [[romain]], décrit les lieux charmants dans les [[Géorgiques|Georgiques]].", explain: "Des espaces bucoliques." },
    { notion: "paysage", plain: true, text: "Shanshui signifie « [[monts]] et [[rivières]] » ; en français, « paysage » désigne d'abord une [[étendue]] de pays.", explain: "Le mot apparaît au XVIᵉ siècle." },
    { notion: "sublime", plain: true, text: "Le sublime est à la fois [[merveilleux]] et [[effrayant]] : l'humain est dépassé par la nature.", explain: "Burke et Kant." },
    { notion: "ambivalent", plain: true, text: "Un paysage [[ambivalent]] plaît mais [[inquiète]] : il peut produire de l'angoisse.", explain: "Il devient aussi un milieu fantastique." },
    { notion: "souffrance", plain: true, text: "Dans Les [[Fleurs]] du [[mal]], les fleurs représentent le vécu humain, entaché de souffrance.", explain: "Baudelaire." },
    { notion: "ville", plain: true, text: "Les travaux d'Haussmann vont de [[1853]] à [[1870]] ; le Manifeste du Parti communiste date de [[1848]].", explain: "Dates à connaître." },
    { notion: "flaneur", plain: true, text: "Le [[flâneur|flaneur]] se promène dans Paris, emporté par la [[foule]].", explain: "Il cherche aussi à contenter sa curiosité." },
    { notion: "romanciers", plain: true, text: "[[Rastignac]] est un personnage du Père Goriot de [[Balzac]].", explain: "La ville lui indique la voie à suivre." }
  ]);

  add("part", [
    { notion: "hume", a: 1, quote: HUME, explain: "Partie I : Hume, le goût comme sentiment." },
    { notion: "universalite", a: 1, quote: KANT, explain: "Partie I : Kant et l'universalité du goût." },
    { notion: "collectif", a: 1, quote: "Le goût est collectif, il se partage, et l'inculture le dessert.", explain: "Partie I : le goût collectif et culturel." },
    { notion: "catharsis", a: 2, quote: "L'artiste ne montre pas la réalité : il en saisit l'essentiel et l'épure.", explain: "Partie II : la catharsis." },
    { notion: "acuite", a: 2, quote: "Il faut apprendre à voir : la fréquentation des œuvres affine la sensibilité.", explain: "Partie II : l'acuité sensible." },
    { notion: "paysage", a: 3, quote: "Le paysage est une découpe de l'étendue perçue, dont une partie symbolise l'ensemble.", explain: "Partie III : le paysage comme découpe." },
    { notion: "sublime", a: 3, quote: "Le sublime est à la fois merveilleux et effrayant : la nature dépasse l'humain.", explain: "Partie III : le sublime." },
    { notion: "souffrance", a: 4, quote: "Les fleurs représentent le vécu humain, entaché de souffrance.", explain: "Partie IV : Baudelaire, Les Fleurs du mal." },
    { notion: "flaneur", a: 4, quote: "Le flâneur se promène dans la ville, emporté par la foule.", explain: "Partie IV : le paysage urbain." }
  ]);

  add("order", [
    { part: 0, notion: "fil", q: "Remettre dans l'ordre les parties du chapitre.",
      items: ["Le goût et le jugement de goût", "L'artiste, la catharsis et l'éducation de la sensibilité", "Le paysage, du bucolique au sublime", "Le paysage, miroir de la souffrance, et le paysage urbain"],
      explain: "Parties I à IV." },
    { part: 1, notion: "hume", ns: ["hume", "collectif", "accord", "reflechissant", "autrui"], q: "Retracer la partie I, du « j'aime bien » au « c'est bien ».",
      items: ["Le goût comme sentiment (Hume)", "Un goût collectif et culturel", "Un accord entre l'affect et l'intellect", "Le jugement réfléchissant (Kant)", "Un goût qui suppose toujours autrui"],
      explain: "Du sentiment subjectif à l'universalité visée." },
    { part: 2, notion: "contemplation", ns: ["contemplation", "catharsis", "acuite"], q: "Retracer le chemin de l'artiste et du spectateur.",
      items: ["Contempler pour saisir la forme propre", "Saisir l'essentiel et épurer la réalité", "Symboliser pour toucher le spectateur", "Fréquenter les œuvres : l'acuité sensible"],
      explain: "De la contemplation à l'éducation de la sensibilité." },
    { part: 3, notion: "bucolique", ns: ["bucolique", "paysage", "romantisme", "sublime", "ambivalent"], q: "Retracer l'évolution du regard sur la nature (partie III).",
      items: ["Les espaces bucoliques (Virgile)", "Le paysage, une découpe (Poussin)", "La nature qui dépasse l'humain (romantisme)", "Le sublime (Burke, Kant)", "Un paysage ambivalent et réflexif"],
      explain: "Du charme à l'angoisse." },
    { part: 4, notion: "vecu", ns: ["vecu", "souffrance", "ville", "flaneur"], q: "Retracer la partie IV.",
      items: ["Le vécu humain : Machiavel, Emma Bovary", "La souffrance : Scheler, Baudelaire, Montaigne", "Le paysage urbain, paysage artificiel", "Baudelaire, le flâneur et les peintres"],
      explain: "De la souffrance au paysage urbain." },
    { part: 3, notion: "bucolique", ns: ["bucolique", "sublime", "ville", "romantisme"], q: "Remettre dans l'ordre chronologique.",
      items: ["Virgile, Les Géorgiques", "Poussin, Paysage avec Diogène", "Kant, Critique de la faculté de juger (1790)", "Haussmann transforme Paris (1853-1870)", "Freud, Malaise dans la civilisation (1930)"],
      explain: "De l'Antiquité au XXᵉ siècle." }
  ]);

  add("match", [
    { part: 0, q: "Associer chaque mot à son sens.",
      pairs: [
        { l: "Shanshui", r: "Monts et rivières", n: "paysage" },
        { l: "Catharsis", r: "Épuration, purification", n: "catharsis" },
        { l: "Acuité", r: "Finesse du jugement", n: "acuite" },
        { l: "Esthète", r: "Celui qui apprécie un lieu", n: "bucolique" },
        { l: "Flâneur", r: "Emporté par la foule", n: "flaneur" },
        { l: "Ambivalent", r: "Plaît mais inquiète", n: "ambivalent" }
      ], explain: "Les mots du chapitre." },
    { part: 1, q: "Associer chaque auteur à son idée (parties I et II).",
      pairs: [
        { l: "Hume", r: "Le goût, une subtile sympathie", n: "hume" },
        { l: "Kant", r: "Un principe de satisfaction pour tous", n: "universalite" },
        { l: "Aristote", r: "La catharsis, dans La Poétique", n: "contemplation" },
        { l: "Marx", r: "S'étonne qu'on apprécie encore les statues grecques", n: "autrui" }
      ], explain: "Les auteurs de la partie I et le point de départ de la partie II." },
    { part: 3, q: "Associer chaque œuvre à son auteur (partie III).",
      pairs: [
        { l: "Les Géorgiques", r: "Virgile", n: "bucolique" },
        { l: "Les Contemplations", r: "Victor Hugo", n: "paysage" },
        { l: "Paysage avec Diogène", r: "Poussin", n: "paysage" },
        { l: "Le Radeau de la Méduse", r: "Géricault", n: "sublime" },
        { l: "Malaise dans la civilisation", r: "Freud", n: "romantisme" }
      ], explain: "Du paysage bucolique au sublime." },
    { part: 4, q: "Associer chaque œuvre à son auteur (partie IV).",
      pairs: [
        { l: "Le Prince", r: "Machiavel", n: "vecu" },
        { l: "Madame Bovary", r: "Flaubert", n: "vecu" },
        { l: "Le Sens de la souffrance", r: "Scheler", n: "souffrance" },
        { l: "Les Fleurs du mal", r: "Baudelaire", n: "souffrance" },
        { l: "Le Père Goriot", r: "Balzac", n: "romanciers" },
        { l: "Nana", r: "Zola", n: "romanciers" }
      ], explain: "La souffrance, puis la ville." },
    { part: 4, q: "Associer chaque œuvre à sa date.",
      pairs: [
        { l: "Recherche philosophique sur l'origine de nos idées du sublime et du beau", r: "1757", n: "sublime" },
        { l: "Critique de la faculté de juger", r: "1790", n: "reflechissant" },
        { l: "Manifeste du Parti communiste", r: "1848", n: "ville" },
        { l: "Madame Bovary", r: "1857", n: "vecu" },
        { l: "Nana", r: "1880", n: "romanciers" },
        { l: "Malaise dans la civilisation", r: "1930", n: "romantisme" }
      ], explain: "Des dates à connaître, du XVIIIᵉ au XXᵉ siècle." },
    { part: 3, q: "Associer chaque notion à son idée (partie III).",
      pairs: [
        { l: "Espaces bucoliques", r: "Lieux charmants, idylliques", n: "bucolique" },
        { l: "Romantisme", r: "La nature dépasse l'humain", n: "romantisme" },
        { l: "Sublime", r: "Merveilleux et effrayant", n: "sublime" },
        { l: "Paysage ambivalent", r: "Il plaît mais inquiète", n: "ambivalent" },
        { l: "Mouvement réflexif", r: "Revenir à soi comme un miroir", n: "reflexif" }
      ], explain: "Du bucolique au miroir." }
  ]);

  add("sort", [
    { part: 1, q: "Jugement logique ou jugement de goût ? Classer chaque idée.",
      buckets: ["Jugement logique", "Jugement de goût"],
      items: [
        { t: "Obéit à des normes précises", b: 0, n: "reflechissant" },
        { t: "Interdit de dire une chose et son contraire", b: 0, n: "reflechissant" },
        { t: "Un calcul mathématique", b: 0, n: "reflechissant" },
        { t: "N'a pas de concept", b: 1, n: "reflechissant" },
        { t: "Produit lui-même son universalité", b: 1, n: "universalite" },
        { t: "Vise un principe de satisfaction pour tous", b: 1, n: "universalite" }
      ], explain: "Le jugement de goût n'a ni fondement ni norme précise." },
    { part: 1, q: "Subjectif ou plus qu'un sentiment ? Classer ces idées sur le goût.",
      buckets: ["Le goût est subjectif", "Le goût n'est pas qu'un sentiment"],
      items: [
        { t: "Une subtile sympathie avec l'objet", b: 0, n: "hume" },
        { t: "Nul n'a accès à la subjectivité d'autrui", b: 0, n: "hume" },
        { t: "Ce que j'aime est de l'art", b: 0, n: "limites" },
        { t: "Le goût est collectif", b: 1, n: "collectif" },
        { t: "On argumente pour défendre ce qu'on aime", b: 1, n: "argumenter" },
        { t: "Les musées existent parce que l'art se partage", b: 1, n: "autrui" },
        { t: "L'inculture dessert le goût", b: 1, n: "collectif" }
      ], explain: "Le chapitre défait la formule « chacun ses goûts »." },
    { part: 1, q: "Affect ou intellect ? Classer chaque élément.",
      buckets: ["Affect", "Intellect"],
      items: [
        { t: "J'aime, je n'aime pas", b: 0, n: "accord" },
        { t: "L'imagination, côté sentiments", b: 0, n: "accord" },
        { t: "Être ému par une tragédie", b: 0, n: "catharsis" },
        { t: "L'entendement, côté raison", b: 1, n: "accord" },
        { t: "Trouver des arguments", b: 1, n: "argumenter" },
        { t: "Mobiliser des connaissances artistiques", b: 1, n: "acuite" }
      ], explain: "Le beau est l'accord de ces deux éléments." },
    { part: 3, q: "Paysage bucolique ou paysage romantique ?",
      buckets: ["Bucolique", "Romantique"],
      items: [
        { t: "Virgile, Les Géorgiques", b: 0, n: "bucolique" },
        { t: "Poussin, Les Quatre Saisons", b: 0, n: "paysage" },
        { t: "Un lieu charmant, presque idyllique", b: 0, n: "bucolique" },
        { t: "La nature qui dépasse l'humain", b: 1, n: "romantisme" },
        { t: "Turner et Delacroix", b: 1, n: "sublime" },
        { t: "Un milieu fantastique et angoissant", b: 1, n: "ambivalent" },
        { t: "Le Radeau de la Méduse", b: 1, n: "sublime" }
      ], explain: "Du charme à l'ambivalence." },
    { part: 4, q: "Souffrance du vécu humain ou paysage urbain ?",
      buckets: ["La souffrance", "Le paysage urbain"],
      items: [
        { t: "Scheler : la souffrance rattrape toujours", b: 0, n: "souffrance" },
        { t: "Les fleurs, image du vécu humain", b: 0, n: "souffrance" },
        { t: "Emma Bovary", b: 0, n: "vecu" },
        { t: "Haussmann et la ville lumière", b: 1, n: "ville" },
        { t: "Le flâneur", b: 1, n: "flaneur" },
        { t: "Rastignac guidé par la ville", b: 1, n: "romanciers" },
        { t: "Seurat et le divisionnisme", b: 1, n: "flaneur" }
      ], explain: "De la souffrance à la ville artificielle." },
    { part: 3, q: "Classer ces noms par époque.",
      buckets: ["Antiquité", "XVIIᵉ-XVIIIᵉ siècles", "XIXᵉ siècle", "XXᵉ siècle"],
      items: [
        { t: "Aristote", b: 0, n: "contemplation" },
        { t: "Virgile", b: 0, n: "bucolique" },
        { t: "Poussin", b: 1, n: "paysage" },
        { t: "Burke", b: 1, n: "sublime" },
        { t: "Kant", b: 1, n: "reflechissant" },
        { t: "Baudelaire", b: 2, n: "flaneur" },
        { t: "Flaubert", b: 2, n: "vecu" },
        { t: "Zola", b: 2, n: "romanciers" },
        { t: "Freud", b: 3, n: "romantisme" }
      ], explain: "Un repère pour situer chaque auteur." }
  ]);

  add("schema", [
    { part: 1, layout: "flow", q: "Compléter le raisonnement de la partie I.",
      nodes: [
        { cap: "A", t: "Le goût semble un sentiment (Hume)" },
        { cap: "A", slot: "Mais le goût est collectif et culturel", n: "collectif" },
        { cap: "A", slot: "La raison est dans le goût : on argumente", n: "argumenter" },
        { cap: "B", slot: "Le jugement réfléchissant produit son universalité", n: "reflechissant" },
        { cap: "B", slot: "Le goût suppose toujours autrui : il se partage", n: "autrui" }
      ],
      distract: ["Le goût est purement subjectif", "Le beau a un concept précis"],
      explain: "Du sentiment subjectif à l'universalité visée." },
    { part: 2, layout: "flow", q: "Compléter le chemin de l'artiste.",
      nodes: [
        { cap: "A", t: "L'artiste contemple ce qu'il perçoit" },
        { cap: "A", slot: "Il saisit la forme propre, l'essentiel", n: "contemplation" },
        { cap: "A", slot: "Il épure et symbolise : la catharsis", n: "catharsis" },
        { cap: "B", t: "Le spectateur est ému malgré l'illusion" },
        { cap: "B", slot: "La fréquentation des œuvres affine la sensibilité", n: "acuite" }
      ],
      distract: ["Il copie la réalité", "Il évite toute émotion"],
      explain: "De la contemplation à l'éducation de la sensibilité." },
    { part: 3, layout: "flow", q: "Compléter l'évolution du regard sur le paysage.",
      nodes: [
        { cap: "A", t: "Virgile : décrire pour faire voir" },
        { cap: "A", slot: "Le paysage est une découpe symbolique", n: "paysage" },
        { cap: "B", slot: "Le romantisme : la nature dépasse l'humain", n: "romantisme" },
        { cap: "B", slot: "Le sublime : merveilleux et effrayant", n: "sublime" },
        { cap: "B", slot: "Un paysage ambivalent, qui devient un miroir", n: "ambivalent" }
      ],
      distract: ["Un paysage sans émotion", "La nature enfin dominée"],
      explain: "Du charme bucolique à l'ambivalence romantique." },
    { part: 1, layout: "tree", q: "Compléter l'arbre du goût.",
      root: "Peut-on fonder le goût ?",
      branches: [
        [{ slot: "Hume", n: "hume" }, { t: "Un sentiment subjectif" }, { slot: "Une subtile sympathie", n: "hume" }],
        [{ slot: "Un goût collectif", n: "collectif" }, { t: "Il se partage" }, { slot: "L'inculture le dessert", n: "collectif" }],
        [{ slot: "Kant", n: "reflechissant" }, { t: "Un jugement réfléchissant" }, { slot: "Un principe de satisfaction pour tous", n: "universalite" }]
      ],
      distract: ["Aristote", "Chacun ses goûts"],
      explain: "Du sentiment à l'universalité visée." },
    { part: 4, layout: "tree", q: "Compléter l'arbre du paysage, miroir de l'humain.",
      root: "Que révèle le paysage de l'humain ?",
      branches: [
        [{ slot: "Machiavel, Emma Bovary", n: "vecu" }, { t: "Le vécu humain" }, { slot: "L'humain peut vouloir le mal", n: "vecu" }],
        [{ slot: "Scheler, Baudelaire", n: "souffrance" }, { t: "Le vécu est entaché" }, { slot: "La souffrance rattrape toujours", n: "souffrance" }],
        [{ slot: "Haussmann", n: "ville" }, { t: "Un paysage artificiel" }, { slot: "Une ville pensée, lieu de vie", n: "ville" }]
      ],
      distract: ["Virgile", "Un paysage purement bucolique"],
      explain: "Du paysage naturel au paysage urbain." }
  ]);

  add("grid", [
    { part: 1, q: "Cocher ce que soutient chaque auteur, d'après le chapitre.",
      cols: ["Hume", "Kant"],
      rows: [
        { t: "Le goût est une subtile sympathie", a: [1, 0], n: "hume" },
        { t: "« Plaît sûrement » : pas de certitude absolue", a: [1, 0], n: "hume" },
        { t: "Le jugement réfléchissant", a: [0, 1], n: "reflechissant" },
        { t: "Un principe de satisfaction pour tous", a: [0, 1], n: "universalite" },
        { t: "L'accord de l'imagination et de l'entendement", a: [0, 1], n: "accord" }
      ], explain: "Deux manières de penser le goût : sentiment, puis universalité visée." },
    { part: 3, q: "Paysage bucolique ou paysage romantique ?",
      cols: ["Bucolique", "Romantique"],
      rows: [
        { t: "Un lieu charmant, presque idyllique", a: [1, 0], n: "bucolique" },
        { t: "Virgile, Les Géorgiques", a: [1, 0], n: "bucolique" },
        { t: "Poussin, Les Quatre Saisons", a: [1, 0], n: "paysage" },
        { t: "Un sentiment ambivalent, qui peut angoisser", a: [0, 1], n: "ambivalent" },
        { t: "Turner, Delacroix", a: [0, 1], n: "sublime" },
        { t: "Un milieu fantastique", a: [0, 1], n: "ambivalent" }
      ], explain: "Le paysage romantique plaît mais inquiète." },
    { part: 3, q: "Chine ou France : l'histoire du mot « paysage ».",
      cols: ["Chine", "France"],
      rows: [
        { t: "Monts et rivières", a: [1, 0], n: "paysage" },
        { t: "Dès le IVᵉ siècle", a: [1, 0], n: "paysage" },
        { t: "Les maîtres calligraphes et le Tao", a: [1, 0], n: "paysage" },
        { t: "Une étendue de pays", a: [0, 1], n: "paysage" },
        { t: "Apparition au XVIᵉ siècle", a: [0, 1], n: "paysage" }
      ], explain: "Deux histoires du mot." },
    { part: 4, q: "Cocher l'auteur de chaque œuvre ou idée.",
      cols: ["Baudelaire", "Flaubert", "Balzac", "Zola"],
      rows: [
        { t: "Les Fleurs du mal", a: [1, 0, 0, 0], n: "souffrance" },
        { t: "Madame Bovary", a: [0, 1, 0, 0], n: "vecu" },
        { t: "Le Père Goriot et Rastignac", a: [0, 0, 1, 0], n: "romanciers" },
        { t: "Nana", a: [0, 0, 0, 1], n: "romanciers" },
        { t: "Tableaux parisiens", a: [1, 0, 0, 0], n: "flaneur" }
      ], explain: "Quatre écrivains, quatre regards sur la souffrance et la ville." }
  ]);

  add("flash", [
    { notion: "fil", f: "Quel est le fil du chapitre ?", b: "Le jugement esthétique (affectif et rationnel, universalisable), sa formation (catharsis, acuité), puis le regard sur le paysage, du bucolique à l'urbain." },
    { notion: "chacun", f: "Pourquoi « chacun ses goûts » est-il faux ?", b: "Le goût est collectif, partagé, culturel et argumentable. Il faut passer du « j'aime bien » (subjectif) au « c'est bien » (qui prétend valoir pour tous)." },
    { notion: "hume", f: "Comment Hume définit-il le goût ?", b: "Un sentiment : l'objet plaît par une subtile sympathie. « Sûrement » marque l'absence de certitude absolue ; la définition reste volontairement large." },
    { notion: "limites", f: "Quelles sont les deux limites du goût défini comme sentiment ?", b: "L'art est concurrencé par la nature (directement liée aux sens) ; le goût devient relatif à chacun (ce que j'aime est de l'art). Tout ce qui est beau n'est pas de l'art." },
    { notion: "collectif", f: "En quoi le goût est-il collectif et culturel ?", b: "Beaucoup partagent les mêmes goûts, il se propage (contagieux), il est aussi culturel. L'inculture dessert le goût." },
    { notion: "accord", f: "Qu'est-ce que faire l'expérience du beau ?", b: "Un accord entre l'affect et l'intellect ; pour Kant, entre l'imagination et l'entendement. Cela vaut aussi pour un plat ou la mode." },
    { notion: "argumenter", f: "Pourquoi l'argumentation prouve-t-elle que la raison est dans le goût ?", b: "On cherche à convaincre l'autre : celui qui apprécie peut trouver des arguments (jeu d'acteurs, histoire). Les goûts diffèrent quand l'accord ne se produit pas." },
    { notion: "reflechissant", f: "Qu'est-ce que le jugement réfléchissant ?", b: "Celui qui produit sa propre universalité faute de concept (Kant, 1790). Sans norme précise, il diffère du jugement logique (non-contradiction, vérité)." },
    { notion: "universalite", f: "Quelle universalité vise le goût ?", b: "Un principe de satisfaction pour tous : j'espère que d'autres apprécieront. Ce n'est pas une loi comme la gravitation : elle est visée, non démontrée." },
    { notion: "autrui", f: "Pourquoi le goût suppose-t-il toujours autrui ?", b: "Le goût est partageable (on fait écouter, découvrir), les musées existent, l'art a pu éclore, l'art grec plaît encore après des millénaires." },
    { notion: "contemplation", f: "Que permet la contemplation de l'artiste ?", b: "Saisir la forme propre d'une chose (Aristote), avant de la transmettre par la catharsis. La Poétique : poiesis, créer." },
    { notion: "catharsis", f: "Qu'est-ce que la catharsis ?", b: "Épurer, purification : l'artiste saisit l'essentiel du réel, empathique, l'épure et le symbolise ; le spectateur est touché de façon sensible, malgré l'illusion." },
    { notion: "acuite", f: "Que veut dire « il faut apprendre à voir » ?", b: "La fréquentation des œuvres affine la sensibilité (acuité) et élargit le spectre des émotions." },
    { notion: "bucolique", f: "Que sont les espaces bucoliques, et qui les chante ?", b: "Des lieux naturels charmants, presque idylliques ; Virgile (Géorgiques) les décrit pour les faire voir et rendre ses lecteurs esthètes." },
    { notion: "paysage", f: "Que montrent shanshui et la découpe du paysage ?", b: "Shanshui : monts et rivières, dès le IVᵉ siècle. En français, XVIᵉ siècle : étendue de pays. Le regard découpe, et une découpe symbolise l'ensemble (Hugo, Poussin)." },
    { notion: "romantisme", f: "Qu'est-ce que le rapport romantique à la nature ?", b: "La nature interpelle car elle dépasse l'humain (Freud, Malaise dans la civilisation, 1930) ; le romantisme montre la tragédie du vécu humain." },
    { notion: "sublime", f: "Qu'est-ce que le sublime ?", b: "Une catégorie esthétique (Burke, 1757 ; Kant, 1790) : l'humain dépassé par la nature, merveilleuse et effrayante. Géricault, Turner, Delacroix." },
    { notion: "ambivalent", f: "Pourquoi le paysage romantique est-il ambivalent et fantastique ?", b: "Il plaît mais inquiète (angoisse) ; devenu inconnu, il accueille des êtres merveilleux puis violents ; exploration naturelle et imaginaire." },
    { notion: "reflexif", f: "Qu'est-ce que le mouvement réflexif ?", b: "Un mouvement qui fait revenir à soi, comme un miroir : le monde imaginaire explore l'intériorité du sujet." },
    { notion: "vecu", f: "Que montrent Machiavel et Emma Bovary ?", b: "Machiavel : l'humain peut vouloir le mal. Emma Bovary (Flaubert, 1857) : ennui, amour, ennui, souffrance qui rattrape." },
    { notion: "souffrance", f: "Que disent Scheler, Baudelaire et Montaigne de la souffrance ?", b: "Scheler : la souffrance rattrape toujours. Baudelaire : le vécu humain en est entaché. Montaigne : être heureux, c'est ne pas souffrir." },
    { notion: "ville", f: "Comment la ville devient-elle un paysage ?", b: "Exode rural et révolution industrielle (XIXᵉ siècle) ; Haussmann (1853-1870) : perspective, jardins, ville lumière. Inspiration et contestation (Manifeste, 1848)." },
    { notion: "flaneur", f: "Qu'est-ce que le flâneur, et quelle ambiguïté chez Baudelaire ?", b: "Il se promène, emporté par la foule. Baudelaire : la ville attire mais angoisse. Impressionnisme et divisionnisme s'en inspirent." },
    { notion: "romanciers", f: "Quel rôle joue la ville chez Balzac et chez Zola ?", b: "Rastignac est guidé par la ville (Le Père Goriot, 1834-1835) ; Nana traverse le Paris du Second Empire (1880)." }
  ]);

  add("qcm", [
    { notion: "limites", q: "Pourquoi un coucher de soleil concurrence-t-il l'art ?",
      options: ["Il cause le même plaisir sans rien à comprendre", "Il est toujours plus rare qu'une œuvre", "Il est créé par un artiste", "Il demande une longue culture"], answer: 0,
      explain: "La nature est directement liée aux sens." },
    { notion: "contemplation", q: "Comment s'appelle l'expression d'Aristote pour ce que l'artiste saisit ?",
      options: ["La forme propre (ou forme pure)", "Le concept du beau", "L'idée innée", "Le chef-d'œuvre"], answer: 0,
      explain: "L'artiste saisit la forme propre par la contemplation." },
    { notion: "paysage", q: "Quel peintre a réalisé Paysage avec Diogène et Les Quatre Saisons ?",
      options: ["Nicolas Poussin", "Turner", "Delacroix", "Géricault"], answer: 0,
      explain: "Poussin, XVIIᵉ siècle : des paysages bucoliques." },
    { notion: "ville", q: "Que devient Paris sous Haussmann ?",
      options: ["La ville lumière, éclairée la nuit par des réverbères au gaz", "Une ville médiévale protégée", "Une ville sans jardins", "Un village de campagne"], answer: 0,
      explain: "Travaux de 1853 à 1870." },
    { notion: "souffrance", q: "Quel livre de Scheler est cité ?",
      options: ["Le Sens de la souffrance", "Le Malaise dans la civilisation", "Les Fleurs du mal", "La Poétique"], answer: 0,
      explain: "La souffrance rattrape toujours." },
    { notion: "flaneur", q: "À quelle œuvre appartient la section « Tableaux parisiens » ?",
      options: ["Les Fleurs du mal", "Le Spleen de Paris", "Madame Bovary", "Nana"], answer: 0,
      explain: "Le Spleen de Paris est un recueil distinct." }
  ]);

  add("vf", [
    { notion: "accord", s: "Le goût d'un plat mêle aussi affect et raison.", a: true, explain: "Ce n'est pas propre à l'art." },
    { notion: "acuite", s: "L'acuité sensible gagne en finesse au fil des œuvres rencontrées.", a: true, explain: "La fréquentation affine le jugement." },
    { notion: "sublime", s: "Le sublime désigne une nature rassurante et charmante.", a: false, explain: "Il mêle merveilleux et effrayant." },
    { notion: "romanciers", s: "Le Second Empire va de 1852 à 1870.", a: true, explain: "Le coup d'État date de 1851." }
  ]);

  /* Sujets d'essai : le chapitre n'étudie pas de texte, donc pas de « tx » */
  add("build", [
    { part: 1, ns: ["hume", "limites", "collectif", "accord", "argumenter", "reflechissant", "universalite", "autrui"],
      q: "Le goût est-il purement subjectif ?",
      els: [
        { t: "Le goût semble un sentiment : une subtile sympathie avec l'objet (Hume)", ok: true },
        { t: "Mais il est collectif, se partage et dépend de la culture", ok: true },
        { t: "La raison est dans le goût : on sait argumenter", ok: true },
        { t: "Le jugement réfléchissant produit sa propre universalité (Kant)", ok: true },
        { t: "Chacun ses goûts : toute discussion est donc inutile", ok: false, why: "Contraire au chapitre : cette formule ramène la discussion à zéro." },
        { t: "Shanshui signifie monts et rivières", ok: false, why: "Hors sujet : une question sur le paysage, non sur le goût." },
        { t: "Haussmann transforme Paris entre 1853 et 1870", ok: false, why: "Hors sujet." }
      ],
      prob: "Si l'on goûte une œuvre par un sentiment que nul ne peut éprouver à la place d'un autre, comment ce goût pourrait-il prétendre à autre chose qu'à une préférence personnelle ?",
      plan: ["Le goût semble subjectif : un sentiment, une subtile sympathie (Hume), dont nul n'a accès à la subjectivité d'autrui.", "Pourtant le goût est collectif, se partage et dépend de la culture ; la raison y est présente, puisqu'on argumente.", "Le jugement de goût produit lui-même son universalité (Kant) : un principe de satisfaction pour tous, visé et non démontré."],
      cit: KANT },
    { part: 1, ns: ["chacun", "collectif", "argumenter", "universalite"],
      q: "« Chacun ses goûts » : cette formule suffit-elle à clore une discussion sur une œuvre ?",
      els: [
        { t: "La formule paraît respecter la diversité des sentiments", ok: true },
        { t: "Le goût est pourtant collectif et se partage", ok: true },
        { t: "On cherche à convaincre : la raison est à l'intérieur du goût", ok: true },
        { t: "Passer du « j'aime bien » au « c'est bien » vise l'accord des autres", ok: true },
        { t: "Les goûts sont tous identiques", ok: false, why: "Le chapitre ne dit pas cela : le goût est partagé, non identique." },
        { t: "Les musées prouvent que l'art est inutile", ok: false, why: "Contresens : ils prouvent que l'art se partage." },
        { t: "Emma Bovary s'ennuie", ok: false, why: "Hors sujet." }
      ],
      prob: "Dire « chacun ses goûts » protège la liberté de chacun ; mais n'interdit-on pas ainsi toute discussion sur ce qui fait la valeur d'une œuvre ?",
      plan: ["La formule semble juste : un sentiment est subjectif, nul n'a accès à celui d'autrui.", "Elle est insuffisante : le goût est collectif, culturel, argumentable ; l'inculture le dessert.", "Le « c'est bien » vise l'universel : on espère que d'autres apprécieront, et l'on sait dire pourquoi."],
      cit: KANT },
    { part: 2, ns: ["acuite", "collectif", "catharsis", "contemplation"],
      q: "Faut-il éduquer sa sensibilité pour apprécier l'art ?",
      els: [
        { t: "La sensibilité gagne en acuité au fil des œuvres rencontrées", ok: true },
        { t: "Il faut apprendre à voir : le spectre des émotions s'élargit", ok: true },
        { t: "L'inculture dessert le goût", ok: true },
        { t: "L'artiste doit faire ressentir sensiblement ce qu'il y a de sensible à percevoir", ok: true },
        { t: "La sensibilité artistique est donnée à la naissance", ok: false, why: "Contraire au chapitre : elle s'éduque." },
        { t: "Haussmann rase de nombreux immeubles", ok: false, why: "Hors sujet." },
        { t: "Le flâneur est emporté par la foule", ok: false, why: "Hors sujet." }
      ],
      prob: "L'émotion semble immédiate et personnelle ; l'éducation de la sensibilité ne risque-t-elle pas de la remplacer par un savoir ?",
      plan: ["La sensibilité paraît naturelle : on aime ou non, sans rien à comprendre.", "Mais la fréquentation des œuvres affine le jugement (acuité) et élargit le spectre des émotions ; l'inculture dessert le goût.", "Éduquer la sensibilité, c'est apprendre à voir, pour recevoir ce que l'artiste a saisi de l'essentiel."] },
    { part: 2, ns: ["contemplation", "catharsis", "paysage"],
      q: "L'artiste doit-il montrer la réalité ou en saisir l'essentiel ?",
      els: [
        { t: "Il contemple pour saisir la forme propre d'une chose (Aristote)", ok: true },
        { t: "Il épure la réalité de façon à toucher le spectateur du seul point de vue sensible", ok: true },
        { t: "Il symbolise : on est ému alors qu'on sait que c'est faux", ok: true },
        { t: "Le paysage est une découpe symbolique de la réalité perçue", ok: true },
        { t: "L'artiste ne peut pas être affecté par ce qu'il perçoit", ok: false, why: "Contraire au chapitre : il doit être empathique." },
        { t: "Les travaux d'Haussmann durent jusqu'en 1870", ok: false, why: "Hors sujet." },
        { t: "Max Scheler écrit Le Sens de la souffrance", ok: false, why: "Hors sujet." }
      ],
      prob: "Si l'art devait seulement montrer la réalité, le spectateur n'aurait besoin de rien d'autre que du réel : en quoi l'essentiel que saisit l'artiste le dépasse-t-il ?",
      plan: ["Montrer la réalité semble la tâche de l'art : l'événement, le fait divers, le lieu perçu.", "Mais l'artiste saisit l'essentiel : il contemple, épure, symbolise (catharsis, découpe du paysage).", "C'est ce travail qui émeut malgré l'illusion et peut transformer le spectateur."] },
    { part: 3, ns: ["limites", "bucolique", "paysage", "sublime", "romantisme"],
      q: "Faut-il préférer la contemplation de la nature à celle des œuvres d'art ?",
      els: [
        { t: "La nature plaît directement aux sens, sans rien à comprendre", ok: true },
        { t: "Virgile fait voir des lieux et rend ses lecteurs esthètes par les mots", ok: true },
        { t: "Le paysage est une découpe symbolique : l'art le fait percevoir", ok: true },
        { t: "La nature romantique dépasse l'humain : le sublime inspire les artistes", ok: true },
        { t: "La nature est toujours rassurante", ok: false, why: "Contraire au chapitre : elle peut effrayer (sublime)." },
        { t: "Le goût est le résultat de la seule culture", ok: false, why: "Le goût n'est pas que culturel." },
        { t: "Balzac écrit Le Père Goriot", ok: false, why: "Hors sujet." }
      ],
      prob: "La nature plaît sans effort, alors que l'œuvre demande de comprendre ; mais est-ce dans la nature seule qu'on apprend à voir ?",
      plan: ["La nature a l'avantage de l'immédiat : accessible avant l'art, directement liée aux sens.", "Mais l'art fait voir autrement : Virgile par les mots, Poussin ou Hugo par la découpe symbolique du paysage.", "Et la nature romantique dépasse l'humain : le sublime devient un objet d'art qui révèle à l'humain sa place."] },
    { part: 3, ns: ["sublime", "romantisme", "ambivalent"],
      q: "Le sublime est-il une forme de beauté ?",
      els: [
        { t: "Burke et Kant en font une nouvelle catégorie esthétique, une nouvelle forme de beauté", ok: true },
        { t: "Il mêle le merveilleux à la puissance de la nature", ok: true },
        { t: "Il est ambivalent : il plaît mais inquiète", ok: true },
        { t: "Il inspire Géricault, Turner, Delacroix", ok: true },
        { t: "Le sublime est ce qui est toujours rassurant", ok: false, why: "Il est effrayant autant qu'admirable." },
        { t: "Le flâneur flâne dans Paris", ok: false, why: "Hors sujet." },
        { t: "Le jugement logique obéit à des normes", ok: false, why: "Hors sujet." }
      ],
      prob: "Le beau plaît ; le sublime effraie autant qu'il émerveille : peut-on encore parler de beauté quand l'humain est dépassé ?",
      plan: ["Le sublime est une forme de beauté : Burke et Kant l'érigent en catégorie esthétique, ce qu'on trouve merveilleux.", "Mais il se distingue du beau charmant (bucolique) : puissance de la nature, danger, angoisse.", "Il est donc une beauté ambivalente, qui plaît parce qu'elle inquiète et renvoie l'humain à sa petitesse (Freud)."] },
    { part: 3, ns: ["sublime", "ambivalent", "catharsis", "vecu"],
      q: "Peut-on éprouver du plaisir devant ce qui nous effraie ?",
      els: [
        { t: "Le sublime est merveilleux et effrayant à la fois", ok: true },
        { t: "Un sentiment ambivalent plaît et inquiète", ok: true },
        { t: "Dans une tragédie, on est ému alors qu'on sait que c'est faux", ok: true },
        { t: "Les films d'horreur retrouvent chez le spectateur ses propres peurs", ok: true },
        { t: "Ce qui effraie ne peut jamais plaire", ok: false, why: "Le sublime prouve le contraire." },
        { t: "Haussmann éclaire Paris au gaz", ok: false, why: "Hors sujet." },
        { t: "Le shanshui désigne les monts et rivières", ok: false, why: "Hors sujet." }
      ],
      prob: "La peur semble s'opposer au plaisir ; comment une œuvre peut-elle faire éprouver l'un par l'autre ?",
      plan: ["Peur et plaisir paraissent s'exclure : on fuit ce qui effraie.", "Le sublime et le paysage ambivalent montrent le contraire : le merveilleux se mêle au danger, l'angoisse attire.", "L'art le permet par l'illusion (catharsis) : on sait que c'est faux, on est ému, et l'on se réinterroge sur soi."] },
    { part: 3, ns: ["paysage", "reflexif", "ambivalent", "vecu", "souffrance"],
      q: "Les paysages nous parlent-ils de la nature ou de nous-mêmes ?",
      els: [
        { t: "Le paysage est une découpe du regard : une partie symbolise l'ensemble", ok: true },
        { t: "Le monde imaginaire est un miroir de l'humain (mouvement réflexif)", ok: true },
        { t: "Les lieux traversés deviennent l'image du vécu humain", ok: true },
        { t: "Baudelaire : les fleurs représentent le vécu humain, entaché de souffrance", ok: true },
        { t: "Le paysage est toujours une copie fidèle de la nature", ok: false, why: "Contraire au chapitre : il est une découpe symbolique." },
        { t: "Hume définit le goût comme un sentiment", ok: false, why: "Hors sujet." },
        { t: "Les musées montrent que l'art se partage", ok: false, why: "Hors sujet." }
      ],
      prob: "Le paysage paraît d'abord un morceau de nature ; mais ce que le regard y découpe, et ce qu'il y projette, ne dit-il pas autant de celui qui regarde ?",
      plan: ["Le paysage parle de la nature : l'étendue de pays, décrite telle qu'elle est (exploration naturelle).", "Mais il est découpé par le regard, devient ambivalent, fantastique, réflexif : un miroir de l'humain.", "Les lieux traversés disent le vécu et la souffrance humaine (Emma Bovary, Les Fleurs du mal)."] },
    { part: 4, ns: ["ville", "flaneur", "romanciers", "paysage"],
      q: "La ville peut-elle être un paysage au même titre que la nature ?",
      els: [
        { t: "Le paysage urbain est totalement artificiel, lié à la modernité", ok: true },
        { t: "Haussmann (1853-1870) crée perspectives et jardins : la ville est pensée", ok: true },
        { t: "Baudelaire et le flâneur : une ville attractive et angoissante", ok: true },
        { t: "Balzac et Zola : la ville oriente les destins", ok: true },
        { t: "La ville n'a jamais inspiré les artistes", ok: false, why: "Contraire au chapitre : impressionnisme, divisionnisme, romans." },
        { t: "Aristote écrit La Poétique", ok: false, why: "Hors sujet." },
        { t: "Kant oppose jugement logique et jugement de goût", ok: false, why: "Hors sujet." }
      ],
      prob: "Un paysage est d'abord ce que l'on voit d'une étendue de pays ; une ville entièrement construite peut-elle en offrir un, comme la nature ?",
      plan: ["La ville diffère de la nature : elle est artificielle, pensée, longtemps lieu de transition.", "Pourtant elle devient un paysage : lieu de vie transformé (Haussmann), ambigu comme la nature chez Baudelaire, regardé par le flâneur et les peintres.", "Les romanciers (Balzac, Zola) en font un acteur : le paysage urbain, comme la nature, renvoie l'humain à lui-même."] },
    { part: 4, ns: ["catharsis", "souffrance", "vecu", "acuite"],
      q: "L'art peut-il rendre supportable la souffrance ?",
      els: [
        { t: "L'art épure la réalité : la catharsis touche du seul point de vue sensible", ok: true },
        { t: "Emma Bovary, Les Fleurs du mal : l'art donne forme au vécu souffrant", ok: true },
        { t: "La souffrance rattrape toujours (Scheler)", ok: true },
        { t: "Fuir la souffrance en n'aimant pas, c'est ne pas vivre", ok: true },
        { t: "L'art supprime la souffrance", ok: false, why: "Le chapitre ne le dit pas : la souffrance fait partie du vécu humain." },
        { t: "Le shanshui est une calligraphie chinoise", ok: false, why: "Hors sujet." },
        { t: "Les travaux d'Haussmann datent de 1853", ok: false, why: "Hors sujet." }
      ],
      prob: "Si la souffrance rattrape toujours, l'art peut-il seulement la montrer, ou peut-il aussi aider à la supporter ?",
      plan: ["La souffrance est inévitable : elle rattrape toujours (Scheler), entache le vécu (Baudelaire), Emma Bovary n'y échappe pas.", "L'art ne la supprime pas, mais l'épure : par la catharsis, il la symbolise et touche sans détruire.", "Il éduque la sensibilité (apprendre à voir) : l'humain peut se reconnaître, et ne pas fuir la vie par peur de souffrir (Montaigne)."] }
  ]);

  /* ---------------- RÉGLAGES ---------------- */
  const unit = { one: "partie", many: "parties", fem: true };
  const exam = { kind: "épreuve de spécialité HLP", format: "une interprétation de texte et un essai" };
  const plan = {
    defaultRead: [],
    priority: [1, 3, 2, 4],
    essOrder: [1, 3, 2],
    fullOrder: [1, 2, 3, 4],
    why: {
      1: "Le cœur philosophique : Hume, le goût collectif, l'accord de l'affect et de l'intellect, le jugement réfléchissant de Kant. La base de tout essai sur le goût.",
      2: "La catharsis et l'éducation de la sensibilité : la réponse à « faut-il apprendre à voir ? » et à « que fait l'artiste ? ».",
      3: "Du bucolique au sublime : l'histoire du regard sur la nature, des références précises (Virgile, Poussin, Burke, Kant, Freud).",
      4: "Le paysage miroir de la souffrance et la ville : Baudelaire, Haussmann, Balzac et Zola, pour ouvrir un essai."
    }
  };
  const overview = {
    title: "Du goût au paysage",
    intro: "Que ressent-on devant une œuvre, une nature, une ville, et que peut-on en dire ? Le cours montre que le goût n'est pas qu'un sentiment, que la sensibilité se forme, puis suit le regard sur le paysage, du charme bucolique au sublime, jusqu'au paysage urbain.",
    boxes: [
      { t: "Le fil rouge", b: "Le jugement esthétique mêle affect et intellect : il est partagé et vise l'universel (Kant). La sensibilité s'éduque ; le paysage, découpe symbolique du réel, renvoie l'humain à lui-même et à sa souffrance." },
      { t: "Le piège numéro un", b: "Conclure par « chacun ses goûts », ou confondre le beau et l'art, le goût universel et une loi scientifique, le bucolique et le sublime." }
    ]
  };
  const tips = [
    "Pour un sujet sur le goût : partir de Hume (le sentiment), puis passer au jugement réfléchissant de Kant.",
    "Toujours distinguer « j'aime bien » (subjectif) et « c'est bien » (qui vise l'universel).",
    "Pour la sensibilité : catharsis (saisir l'essentiel, épurer) et « apprendre à voir » (acuité).",
    "Pour le paysage : suivre l'évolution bucolique, sublime, ambivalent, miroir, puis la ville.",
    "Une référence précise par argument : un auteur, une œuvre, une date juste."
  ];

  /* ---------------- REPÈRES DE LECTURE ---------------- */
  const authors = ["David Hume", "Hume", "Emmanuel Kant", "Kant", "Aristote", "Virgile", "Descartes", "Victor Hugo", "Nicolas Poussin", "Poussin", "Edmund Burke", "Burke", "Sigmund Freud", "Freud", "Turner", "Delacroix", "Géricault", "Mary Shelley", "Machiavel", "Flaubert", "Max Scheler", "Scheler", "Baudelaire", "Montaigne", "Marx", "Engels", "Haussmann", "Seurat", "Balzac", "Zola"];
  const works = ["Traité de la nature humaine", "Critique de la faculté de juger", "La Poétique", "Les Géorgiques", "Les Contemplations", "Paysage avec Diogène", "Les Quatre Saisons", "Malaise dans la civilisation", "Recherche philosophique sur l'origine de nos idées du sublime et du beau", "Le Radeau de la Méduse", "Le Prince", "Madame Bovary", "Le Sens de la souffrance", "Les Fleurs du mal", "Tableaux parisiens", "Le Spleen de Paris", "Essais", "Manifeste du Parti communiste", "La Comédie humaine", "Le Père Goriot", "Nana"];

  /* ---------------- KIT DE CITATIONS ----------------
     Les deux citations du chapitre, et la définition du jugement réfléchissant. */
  const kit = {
    quotes: [
      { id: "hume", t: HUME, who: "Hume", a: "David Hume, Traité de la nature humaine (1739-1740)", n: "hume",
        short: "Hume : « une subtile sympathie »", role: "le goût comme sentiment",
        sens: "Un objet plaît par une subtile sympathie : le goût est d'abord un sentiment, difficile à définir parce que subjectif.",
        memo: "Un spectateur qui sourit en voyant le plaisir de celui qui possède l'objet.",
        pivot: "Dès qu'un sujet demande si le goût est subjectif, elle donne le point de départ : le goût comme sentiment.",
        usages: [
          { th: "le goût", t: "Thèse de départ : le goût paraît n'être qu'un sentiment, une sympathie avec l'objet." },
          { th: "la subjectivité", t: "Un sentiment est subjectif : nul n'a accès à celui d'autrui, d'où une définition volontairement large." },
          { th: "l'art et la nature", t: "Si le goût n'est qu'un plaisir, l'art est concurrencé par un coucher de soleil." },
          { th: "chacun ses goûts", t: "Elle permet de comprendre l'origine de la formule, avant de la dépasser." }
        ] },
      { id: "reflechissant", t: "Le jugement réfléchissant est celui qui produit sa propre universalité faute de concept.", who: "Kant", a: "Définition du jugement réfléchissant (Kant, Critique de la faculté de juger, 1790)", n: "reflechissant",
        short: "Kant : « sa propre universalité »", role: "le goût sans concept",
        sens: "Le jugement de goût n'a ni concept ni norme : il produit lui-même ce qui le rend partageable.",
        memo: "Un jugement qui fabrique lui-même la règle qu'il propose aux autres.",
        pivot: "Dès qu'un sujet oppose goût et raison, elle montre une raison présente dans le goût, sans norme logique.",
        usages: [
          { th: "le goût", t: "Le goût n'est pas qu'un sentiment : il a un rapport avec la raison." },
          { th: "l'art", t: "Le beau n'a pas de concept : l'art déborde les règles." },
          { th: "la raison", t: "Ce jugement n'obéit pas aux normes logiques (non-contradiction, vérité) et pourtant il argumente." },
          { th: "l'universalité", t: "L'universalité n'est pas donnée par une loi : elle est produite par le jugement même." }
        ] },
      { id: "kant", t: KANT, who: "Kant", a: "Emmanuel Kant, Critique de la faculté de juger (1790)", n: "universalite",
        short: "Kant : « un principe de satisfaction pour tous »", role: "l'universalité visée",
        sens: "Celui qui aime une œuvre ne peut s'empêcher de penser que d'autres devraient l'aimer : le goût vise tous.",
        memo: "Un visiteur de musée qui montre une œuvre à un ami en espérant qu'elle lui plaira aussi.",
        pivot: "Dès qu'un sujet demande si le goût peut valoir pour tous, elle montre l'universalité visée.",
        usages: [
          { th: "le goût", t: "Passer du « j'aime bien » au « c'est bien » : viser l'accord des autres." },
          { th: "autrui", t: "Le goût suppose toujours autrui : on espère que d'autres apprécieront." },
          { th: "l'art", t: "Les musées existent parce que l'art se partage et vise tous." },
          { th: "le jugement", t: "Une universalité sans concept : visée, non démontrée comme une loi scientifique." }
        ] }
    ],
    bridges: [
      "Si le goût n'était qu'un sentiment, il resterait subjectif ; avec {B}, il a un rapport avec la raison et produit sa propre universalité.",
      "Cette universalité n'est pas une loi : avec {B}, celui qui aime une œuvre estime qu'elle contient un principe de satisfaction pour tous."
    ]
  };

  return { unit, exam, plan, overview, tips, parts, course, notions, exercises, authors, works, kit };
})());
