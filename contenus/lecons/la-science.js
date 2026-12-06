/* Recto · Leçon de philosophie : La science.
   Chapitre « la connaissance scientifique » : théorie et expérience. Rationalisme, empirisme, criticisme, puis le fait,
   l'empirisme scientifique et l'ouverture du rationalisme scientifique. Les exercices ne portent que sur le cours. */
Recto.add("la-science", (function () {

  const parts = [
    { n: 0, roman: "", name: "Introduction", label: "Introduction", title: "Comment la science nous fait-elle connaître ?",
      metaphor: "", essence: "Théorie ou expérience : raison ou sens ? Expérience passive, expérience active, déduction et induction." },
    { n: 1, roman: "I", name: "Partie I", label: "La connaissance", title: "La connaissance : par où connaît-on ?",
      metaphor: "Raison ou expérience ?", essence: "Le rationalisme de Descartes, l'empirisme de Locke et de Condillac, le criticisme de Kant." },
    { n: 2, roman: "II", name: "Partie II", label: "La connaissance scientifique", title: "La connaissance scientifique",
      metaphor: "Que fait l'expérience ?", essence: "Le fait scientifique, l'expérience active, l'empirisme scientifique (Bacon, Popper, Pascal) et l'ouverture du rationalisme scientifique." }
  ];

  /* ---------------- LE COURS, PAGE PAR PAGE ---------------- */
  const course = [
    { id: "science", part: 0, sec: "Introduction", title: "De l'art à la science",
      lead: "L'art fait réaliser le monde ; la science cherche à le faire comprendre.",
      body: [
        "L'art peut *apprendre à voir* : il fait apercevoir ce à quoi l'on ne prêtait pas attention, sans pour autant apprendre scientifiquement. Une autre activité humaine cherche, non plus seulement à faire réaliser le monde, mais à le faire *comprendre*, saisir, expliquer : *la science*.",
        "Un nouveau chapitre s'ouvre : *la connaissance scientifique*. Il regroupe quatre notions du programme : la *science*, la *raison*, la *vérité* et la *nature*. La nature n'a pas de chapitre propre : déjà rencontrée avec l'art et le langage, elle revient dans de nombreux chapitres.",
        "==Comment la science nous fait-elle connaître ?== Par quel chemin ? Connaît-on rationnellement ou expérimentalement ? Comment être sûr que ce que la science tente de faire comprendre correspond à la vérité ?"
      ],
      side: [
        { k: "def", w: "Physique", t: "Du grec phusis, « la nature » : la science qui explique comment fonctionne la nature." },
        { k: "ex", w: "Le premier chapitre", t: "Théorie et expérience : complémentaires ou rivales ?" }
      ],
      key: "La science veut faire comprendre le monde : reste à savoir par quel chemin, raison ou expérience.",
      ns: ["science-question"] },

    { id: "rat-emp", part: 0, sec: "Introduction", title: "Rationalisme et empirisme",
      lead: "Deux réponses rivales : on connaît par la raison, ou par l'expérience.",
      body: [
        "Les notions de *théorie* et d'*expérience* paraissent tantôt complémentaires, tantôt rivales. Du point de vue de la connaissance, ce sont deux moyens concurrents de connaître :",
        ["*Le rationalisme* : toute la connaissance provient de la raison, c'est-à-dire de la théorie. Le mot vient du latin *ratio*, « raison », « calcul ».", "*L'empirisme* : toute la connaissance provient exclusivement de l'expérience, par l'entremise des cinq sens. Le mot vient du grec ancien, où il signifie « expérience »."],
        "==Par où connaissons-nous ?== Cette alternative est peut-être la plus structurante de l'histoire du savoir, au moins jusqu'au XXe siècle. Toute la question est de savoir comment départager les deux."
      ],
      side: [
        { k: "def", w: "Repère", t: "Théorie renvoie au rationalisme ; expérience renvoie à l'empirisme." },
        { k: "warn", t: "Ne pas confondre empirisme et empire : l'empire vient du latin imperium, l'empirisme du grec ancien." }
      ],
      key: "Rationalisme : tout vient de la raison. Empirisme : tout vient de l'expérience, par les sens.",
      ns: ["rationalisme-empirisme"] },

    { id: "experience", part: 0, sec: "Introduction", title: "Expérience passive, expérience active",
      lead: "Le mot « expérience » désigne ce que l'on subit, mais aussi ce que l'on organise.",
      body: [
        "Classiquement, l'expérience est *passive* : elle passe par les cinq sens, sur lesquels on n'a pas d'emprise. Ils fonctionnent tout le temps, sauf maladie ou handicap : on ne peut pas empêcher ses yeux de voir ni ses oreilles d'entendre. Pratiquer un sport fait de même acquérir des savoir-faire que l'on subit : c'est une *accumulation chaotique*.",
        "En science, l'expérience est *active* : le scientifique choisit, réfléchit, retient un *protocole*, vérifie que ses instruments sont bien installés, puis fait l'expérience. ==Elle est organisée, protocolisée, théorisée.== On ne la fait pas au hasard.",
        "La difficulté est de comprendre ce qui sépare et ce qui relie l'expérience de la vie quotidienne et l'expérience scientifique. L'expérience est-elle rationnelle ? Quels liens entre expérience et théorie, entre expérience et raison ?"
      ],
      side: [
        { k: "ex", w: "Le contre-exemple", t: "Une expérience menée au hasard, comme dans les bandes dessinées de Gaston Lagaffe, n'est pas une expérience scientifique." }
      ],
      key: "L'expérience sensible est passive ; l'expérience scientifique est active, protocolisée et théorisée.",
      ns: ["experience"] },

    { id: "deduc-induc", part: 0, sec: "Introduction", title: "Déduction et induction",
      lead: "Deux manières de raisonner, que la démarche scientifique semble mêler.",
      body: [
        "La *déduction* va du général au particulier : à partir d'un principe ou d'une loi, la conclusion est *nécessaire*. Connaissant la loi qui régit la chute d'une bille d'un kilogramme lancée avec la même force dans un lieu protocolisé, sans vent, on peut calculer où elle retombera.",
        "L'*induction* va du particulier au général : à partir de cas observés, on conclut à une loi ou à une cause, mais la conclusion n'est que *probable*. Le physicien constate des effets et remonte à leur cause : pourquoi les objets tombent (la pomme de Newton, une légende), comment se forment les nuages, d'où vient le tonnerre. Freud procède de même : devant des lapsus, des rêves, des actes manqués, il cherche la cause, qui sera l'inconscient.",
        "==La démarche scientifique est-elle seulement déductive, seulement inductive, ou un peu des deux ?== Le propos porte d'abord sur les sciences dures ; les sciences humaines viendront plus tard."
      ],
      side: [
        { k: "def", w: "Déduction", t: "Du général au particulier ; la conclusion est nécessaire." },
        { k: "def", w: "Induction", t: "Du particulier au général ; la conclusion est probable." }
      ],
      key: "Déduction : du général au particulier, conclusion nécessaire. Induction : du particulier au général, conclusion probable.",
      ns: ["deduction-induction"] },

    /* ---------- I. A. Le rationalisme ---------- */
    { id: "inneisme", part: 1, sec: "A. Le rationalisme", title: "Le rationalisme : les idées sont en nous",
      lead: "Pour le rationalisme, la raison fait connaître : les connaissances sont déjà en nous.",
      body: [
        "L'être humain est sensible : il a cinq sens dont il ne peut se défaire, et son premier rapport au monde passe par eux. Mais quand l'expérience éveille en nous une idée, cette idée est-elle le *résultat exclusif* de l'expérience ? Ou était-elle déjà en nous, l'expérience donnant seulement l'occasion d'en prendre conscience ?",
        "*Descartes* choisit la seconde hypothèse : les idées sont déjà en nous, toute connaissance provient de la raison. ==Les idées sont *innées* : c'est l'*innéisme*.==",
        "La faculté de penser, de raisonner, est naturelle et possédée par tous les humains : la raison est universelle, également répartie, comme le dit le début du *Discours de la méthode*."
      ],
      side: [
        { k: "q", t: "Il n'y a rien dans nos esprits qui ne soit naturel à l'esprit ou à la faculté qu'il a de penser.", a: "Descartes, Notae in programma" },
        { k: "def", w: "Innéisme", t: "Les idées sont déjà en nous ; l'observation n'est qu'un facteur déclencheur." }
      ],
      key: "Pour Descartes, les idées sont innées : la raison, naturelle et universelle, fait connaître.",
      ns: ["inneisme"] },

    { id: "occasion", part: 1, sec: "A. Le rationalisme", title: "L'expérience, simple occasion",
      lead: "Descartes ne nie pas la sensibilité : il réduit l'expérience à un déclencheur.",
      body: [
        "L'expérience paraît constituer un *obstacle apparent* : Descartes sait que l'humain est sensible et ne le nie pas. Mais il réduit le rôle de l'expérience à celui d'*occasion*, de simple *facteur déclencheur*.",
        "Selon lui, l'expérience se limite à donner à l'esprit l'occasion de former des idées qu'il porte déjà, en ce temps-là plutôt qu'en un autre. ==Ce qui prime est la raison : les sens ne sont que des éveilleurs.==",
        "Cette conséquence mène à condamner les sens, jugés trompeurs : ils ne livreraient qu'un simple constat perceptif. Reste à le justifier."
      ],
      side: [
        { k: "q", t: "donner occasion à notre esprit, par la faculté naturelle qu'il en a, de les former en ce temps-là plutôt qu'en un autre.", a: "Descartes, Notae in programma" }
      ],
      key: "Chez Descartes, l'expérience n'est qu'une occasion : un facteur déclencheur, non la source des idées.",
      ns: ["occasion"] },

    { id: "platon", part: 1, sec: "A. Le rationalisme", title: "Platon : réminiscence et maïeutique",
      lead: "Le rationalisme de Descartes rejoint une très ancienne tradition innéiste.",
      body: [
        "*Platon*, au IVe siècle avant J.-C., est lui aussi innéiste : comprendre, savoir, c'est l'occasion de se ressouvenir. Il appelle cela la *réminiscence*.",
        "C'est pourquoi l'art de *Socrate* est décrit comme la *maïeutique*, l'art d'accoucher les esprits : Socrate fait en sorte que les gens se révèlent à eux-mêmes.",
        "Chez Platon comme chez Descartes, la même conséquence : les sens sont trompeurs et ne livrent qu'un simple constat perceptif. ==Descartes condamne les sens comme Platon, deux mille ans avant lui.=="
      ],
      side: [
        { k: "def", w: "Réminiscence", t: "Se ressouvenir : savoir est l'occasion de retrouver ce que l'on porte en soi." },
        { k: "def", w: "Maïeutique", t: "L'art de Socrate, « accoucheur d'esprits »." }
      ],
      key: "Platon : savoir, c'est se ressouvenir (réminiscence) ; Socrate fait accoucher les esprits (maïeutique).",
      ns: ["platon"] },

    { id: "doute", part: 1, sec: "A. Le rationalisme", title: "Le doute méthodique",
      lead: "Pour justifier que l'on connaît par la raison, Descartes met d'abord les sens en doute.",
      body: [
        "Il faut justifier que les sens sont trompeurs et que l'on connaît par la raison. Descartes le fait dans les *Méditations métaphysiques* (six méditations), notamment dans la deuxième.",
        "Il y pratique le *doute radical*, ou *méthodique* : refuser de croire à tout ce que les sens montrent. ==Le but n'est pas de douter pour douter, mais de trouver un socle fondateur commun : la conscience.==",
        "Même si un malin génie le trompait, sa pensée de son existence serait réelle : « je pense, donc je suis ». Cela montre que c'est la raison qui fait connaître, et que l'expérience n'est qu'un facteur déclencheur."
      ],
      side: [
        { k: "def", w: "Doute méthodique", t: "Doute radical, mais volontaire : il sert à trouver une première certitude." }
      ],
      key: "Le doute méthodique écarte les sens pour atteindre une certitude : je pense, donc je suis.",
      ns: ["doute"] },

    { id: "cire", part: 1, sec: "A. Le rationalisme", title: "Le morceau de cire",
      lead: "Un exemple de Descartes montre que la raison, et non les sens, fait connaître.",
      body: [
        "Froid, un morceau de cire (comme une bougie) a une certaine dureté, une couleur, une forme, une odeur, des imperfections. Chauffé, il fond, devient fluide et chaud : couleur, odeur, toucher changent. *Les qualités du morceau froid et du morceau chaud ne sont pas les mêmes.*",
        "Descartes demande ce que l'on connaissait réellement dans ce morceau de cire. La question sous-jacente : comment être certain qu'il s'agit toujours de *cire*, et du *même morceau*, entre l'état froid et l'état chaud ?",
        "Les sens montrent que ce n'est pas la même chose : qui verrait les deux états sans voir la fonte pourrait penser à deux objets différents. ==Ce qui fait dire qu'il s'agit toujours de cire n'est pas les sens, mais la raison, capable d'établir un lien logique entre deux états.=="
      ],
      side: [
        { k: "ex", w: "Dans les Méditations", t: "Descartes, Méditations métaphysiques : seule la raison semble capable d'établir que la même cire demeure." }
      ],
      key: "Seule la raison établit que la même cire demeure : les sens ne montrent que des états différents.",
      ns: ["cire"] },

    { id: "qualites", part: 1, sec: "A. Le rationalisme", title: "Qualités premières, qualités secondes",
      lead: "Ce qui change dans la cire, ce sont des qualités apparentes ; ce qui demeure, c'est l'étendue.",
      body: [
        "Les qualités perçues (couleur, odeur, froideur, dureté, chaleur) sont des *qualités secondes* : apparentes, elles changent selon l'état de l'objet.",
        "La *qualité première* de toute chose est d'être une *étendue dans l'espace*, quelle que soit sa forme : un grain de sable comme une montagne, la cire en bougie comme en liquide aplati.",
        "==Les sens passent pour trompeurs parce qu'ils se laissent prendre par le changement== : devant un changement d'état, ils peuvent conclure qu'il ne s'agit plus de la même chose. Une personne revue quarante ans plus tard, ou un portrait à 18 ans comparé à un portrait à 60 ans : qui ne la connaît pas peut croire à deux personnes ; qui la connaît fait le lien entre ce qu'elle était et ce qu'elle est devenue, et c'est aussi la raison."
      ],
      side: [
        { k: "def", w: "Qualités secondes", t: "Qualités apparentes perçues par les sens (froideur, dureté, chaleur), qui changent selon l'état de l'objet." },
        { k: "def", w: "Qualité première", t: "L'étendue dans l'espace." }
      ],
      key: "Les qualités secondes changent ; la qualité première, l'étendue, demeure : la raison fait le lien.",
      ns: ["cire"] },

    { id: "perception", part: 1, sec: "A. Le rationalisme", title: "Les sens ne jugent pas",
      lead: "Descartes confond perception et interprétation.",
      body: [
        "Malgré son intelligence, Descartes se méprend sur ce que sont les sens. L'information selon laquelle la cire froide a telle consistance et la cire chauffée telle autre n'est, en tant que telle, *ni vraie ni fausse* : elle constate des qualités différentes. Ce ne sont pas les sens qui trompent, mais l'*interprétation* que l'on en fait.",
        "==Les sens informent, ils ne jugent pas== ; c'est le sujet qui juge ce qu'il perçoit. Descartes confond *perception* et *interprétation*.",
        "Un médecin devant une radio : les yeux et la radio ne font que saisir ; le radiologue peut se tromper dans l'interprétation (dire qu'il y a une fracture ou non) ou interpréter correctement."
      ],
      side: [
        { k: "q", t: "La sensation n'est ni douteuse, ni fausse, ni par conséquent vraie ; elle est actuelle toujours dès qu'on l'a.", a: "Alain, Éléments de philosophie" },
        { k: "ex", w: "Le mouvement apparent du Soleil", t: "Voir le Soleil tourner autour de soi est une impression, ni vraie ni fausse ; l'interprétation (le géocentrisme) peut l'être." }
      ],
      key: "La perception n'est ni vraie ni fausse : c'est l'interprétation, faite par le sujet, qui peut l'être.",
      ns: ["perception-interpretation"] },

    { id: "kant-sens", part: 1, sec: "A. Le rationalisme", title: "Kant : l'erreur est à la charge de l'entendement",
      lead: "Dire que les sens ne trompent pas, c'est reconnaître qu'ils ne jugent pas.",
      body: [
        "Kant, dans l'*Anthropologie du point de vue pragmatique*, le fait remarquer. « Entendement » désigne ici la *raison*, terme employé à l'époque ; il subsiste dans le langage courant, où *entendre* renvoie aussi à la compréhension.",
        "Dire « les sens ne trompent pas », c'est affirmer que les sens n'y sont pour rien. Cette proposition écarte le reproche le plus lourd, mais aussi le plus *vide* : les sens ne jugent pas du tout. ==Seul l'entendement est juge== : c'est lui qui détermine ce qui est vrai ou faux, juste ou non, bien ou mal pensé.",
        "On reste ainsi lié aux sens, mais c'est la raison qui fait réaliser que le sujet juge : d'une certaine manière, cette analyse est rationaliste."
      ],
      side: [
        { k: "q", t: "Les sens ne trompent pas.", a: "Kant, Anthropologie du point de vue pragmatique" },
        { k: "q", t: "Raison pour laquelle l'erreur est toujours à la charge du seul entendement.", a: "Kant, Anthropologie du point de vue pragmatique" }
      ],
      key: "Les sens ne jugent pas : l'erreur est toujours à la charge de l'entendement, la raison qui juge.",
      ns: ["kant-sens"] },

    { id: "descartes-maintient", part: 1, sec: "A. Le rationalisme", title: "Pourquoi Descartes maintient sa position",
      lead: "Sa formation lui avait appris que les sens trompent.",
      body: [
        "Des objections furent adressées à Descartes à propos des *Méditations métaphysiques* : certains lui reprochaient que les sens ne jugent pas. Il maintint sa position.",
        "Son apprentissage scolaire (la scolastique) lui disait que, par les sens, on avait compris que la Terre est au centre de tout et que le Soleil tourne autour d'elle ; on croyait aussi que le sang ne circulait pas, mais se répartissait également dans le corps. Partant de ces connaissances erronées, Descartes conclut que les sens trompent. Il reste, après le doute radical, la pensée et la prise de conscience de soi : ==la raison est la seule chose qui fait connaître==.",
        "Tout le monde n'était pas d'accord, Locke et Pascal notamment. Réduire les sens à ce qui trompe est impossible, car sans sens rien ne marche. Dès le XVIIe siècle, des gens informés des découvertes de l'époque s'opposent à Descartes : ce n'est pas la raison mais l'expérience qui fait connaître."
      ],
      side: [
        { k: "warn", t: "Descartes ne nie pas que l'humain soit sensible : il refuse que les sens fassent connaître." }
      ],
      key: "Descartes condamne les sens à partir de savoirs erronés ; mais sans les sens rien ne marche : d'où l'empirisme.",
      ns: ["descartes-maintient"] },

    /* ---------- I. B. L'empirisme ---------- */
    { id: "locke", part: 1, sec: "B. L'empirisme", title: "Locke : l'esprit, tablette de cire vierge",
      lead: "Pour l'empirisme, toute la connaissance provient de l'expérience, donc de la sensation.",
      body: [
        "*John Locke*, du XVIIe siècle comme Descartes, s'oppose à l'idée d'innéité : aucun principe n'existe avant la sensation ; tout provient du contact avec le monde.",
        "Dans l'*Essai philosophique concernant l'entendement humain* (livre II), il représente l'esprit par la *tabula rasa*, une tablette de cire vierge, totalement lisse, sans aucune marque. ==L'esprit est au départ vierge de tout.==",
        "Les sensations, avec les cinq sens, viennent graver peu à peu des sillons dans cette tablette, comme sur un vinyle : ces impressions produisent les connaissances, et les idées éclosent peu à peu. La *première source* de la connaissance est la sensation produite par les choses extérieures."
      ],
      side: [
        { k: "def", w: "Tabula rasa", t: "Tablette de cire vierge : métaphore de l'esprit chez Locke." },
        { k: "ex", w: "L'image du vinyle", t: "Les sensations gravent des sillons, comme sur un disque." }
      ],
      key: "Chez Locke, l'esprit est une tablette vierge que les sensations viennent graver.",
      ns: ["locke"] },

    { id: "locke-sources", part: 1, sec: "B. L'empirisme", title: "Locke : la seconde source",
      lead: "Il ne suffit pas que les sens gravent : il faut aussi s'en rendre compte.",
      body: [
        "Locke admet une *seconde source* de la connaissance : la perception des opérations de notre âme sur les idées reçues par les sens.",
        "Il faut que l'on se rende compte de ce qui est gravé, que l'on en prenne conscience (par exemple réaliser qu'il fait froid). Cette prise de conscience est une opération de l'esprit : une perception « réfléchie », qui mêle sensation et raison. ==La seconde source n'est donc pas que de la sensation.==",
        "Cette idée n'est pas acceptée par tous : un empirisme plus radical la rejettera."
      ],
      side: [
        { k: "q", t: "la perception des opérations de notre âme sur les idées qu'elle a reçues par les sens.", a: "Locke, Essai philosophique concernant l'entendement humain" }
      ],
      key: "Seconde source chez Locke : la perception réfléchie des opérations de l'âme, qui mêle sensation et raison.",
      ns: ["locke"] },

    { id: "condillac", part: 1, sec: "B. L'empirisme", title: "Condillac : un empirisme radical",
      lead: "Un siècle plus tard, Condillac supprime la seconde source.",
      body: [
        "Environ un siècle plus tard, au XVIIIe siècle, *Condillac*, français et empiriste plus radical, rejette cette seconde source : absolument toute la connaissance vient exclusivement de la sensation, sans exception.",
        "La phrase a du sens : sans aucun sens, on n'aurait pas les facultés que l'on a. ==Un aveugle de naissance ne peut pas se construire l'image d'un triangle, faute de référence.== Si on lui rendait la vue, il ne reconnaîtrait pas le triangle parmi d'autres formes, ni le rouge parmi d'autres couleurs, malgré toutes les explications."
      ],
      side: [
        { k: "q", t: "Toutes nos connaissances et toutes nos facultés viennent des sens.", a: "Condillac, Traité des sensations" }
      ],
      key: "Condillac, plus radical que Locke : toute la connaissance vient exclusivement des sens.",
      ns: ["condillac"] },

    { id: "limite-empirisme", part: 1, sec: "B. L'empirisme", title: "Les limites de l'empirisme : Hume",
      lead: "Même si tout venait des sens, la connaissance resterait limitée.",
      body: [
        "Cela ne suffit pas : même s'il était vrai que toutes les connaissances et toutes les facultés proviennent exclusivement des sens, la connaissance serait extrêmement limitée et insuffisante.",
        "*David Hume*, empiriste du XVIIIe siècle, fait comprendre les limites intrinsèques de l'empirisme, notamment avec l'histoire du morceau de pain.",
        "Le rationalisme a donc des limites, et l'empirisme aussi. ==Il reste à lier raison et expérience== : c'est la position de Kant, le criticisme."
      ],
      side: [
        { k: "warn", t: "Condillac est plus radical que Locke ; Hume montre que même un empirisme sans réserve rencontre ses propres limites." }
      ],
      key: "L'empirisme a des limites intrinsèques (Hume) : il faut lier raison et expérience.",
      ns: ["limite-empirisme"] },

    /* ---------- I. C. Le criticisme ---------- */
    { id: "criticisme", part: 1, sec: "C. Le criticisme", title: "Kant : lier rationalisme et empirisme",
      lead: "Il s'agit de comprendre la possibilité même des sciences.",
      body: [
        "Le rationalisme ne fonctionne pas ; l'empirisme a des limites intrinsèques. Comment les lier ? C'est la *possibilité même des sciences* qui est en jeu : la position de *Kant*, le *criticisme*.",
        "Un jugement *analytique* ne dit rien de plus que le concept (« l'homme est un bipède », « l'eau liquide, ça mouille »). Un jugement *synthétique* apporte une connaissance liée à l'expérience.",
        "S'il n'existait que des jugements analytiques, on n'apprendrait jamais rien de nouveau. S'il n'existait que des jugements synthétiques, ce serait limitant : l'expérience ne suffit pas pour connaître. Dans les deux cas, de nouvelles connaissances scientifiques (comment fonctionne notre étoile, l'organe d'une fleur, le rythme cardiaque) seraient impossibles. ==Des jugements synthétiques a priori sont-ils possibles ?=="
      ],
      side: [
        { k: "def", w: "Analytique", t: "Ne dit rien de plus que le concept." },
        { k: "def", w: "Synthétique", t: "Apporte une connaissance liée à l'expérience." }
      ],
      key: "Le criticisme lie rationalisme et empirisme : il faut des jugements synthétiques a priori pour qu'il y ait science.",
      ns: ["criticisme"] },

    { id: "synth-apriori", part: 1, sec: "C. Le criticisme", title: "Les mathématiques : 7 + 5 = 12",
      lead: "Les mathématiques prouvent que des jugements synthétiques a priori existent.",
      body: [
        "Kant fait comprendre que les mathématiques le permettent : leurs raisonnements sont *a priori*, purs, et pourtant apportent du nouveau. Exemple de la *Critique de la raison pure* : l'addition *7 + 5 = 12*.",
        "Elle est *synthétique* : elle apprend quelque chose. Savoir compter est un apprentissage (l'enfant compte d'abord dans le désordre) ; le résultat 12 n'a rien à voir, en tant que tel, avec 7 et avec 5.",
        "Elle est *a priori*, pure, en dehors de toute expérience : les nombres n'existent pas dans la nature, ni les symboles « plus » et « égal » ; ils sont produits par la seule raison. Un cercle parfait non plus. ==Sans jugements synthétiques a priori, pas de science.=="
      ],
      side: [
        { k: "def", w: "A priori", t: "Pur, indépendant de toute expérience." },
        { k: "ex", w: "La géométrie", t: "Étudier cercles, carrés, polygones, c'est partir de figures qui n'existent pas en réalité pour expliquer pourtant la réalité." }
      ],
      key: "7 + 5 = 12 : synthétique (il apprend) et a priori (il est pur). Les sciences sont possibles.",
      ns: ["synth-apriori"] },

    { id: "espace-temps", part: 1, sec: "C. Le criticisme", title: "L'espace et le temps, formes a priori",
      lead: "Tout ce que l'on perçoit s'inscrit dans l'espace et dans le temps.",
      body: [
        "L'humain est indubitablement lié à ses cinq sens : par eux il est dans le monde et le comprend. Tout ce que l'on perçoit s'inscrit dans l'*espace* et le *temps*. Kant en déduit que ==l'espace et le temps sont les *formes a priori de la sensibilité*==.",
        "Une chaise qui ne serait ni dans l'espace ni dans le temps ne pourrait pas être perçue. Cela est donné dès la naissance : *a priori*, sans que l'on puisse faire autrement ; *de la sensibilité*, parce que cela passe par les sens.",
        "Une limite : Kant ignorait que l'espace-temps forme un tout. Cette conception vient d'Einstein et de la relativité générale (1915) : l'espace-temps est relatif, on peut le comprimer. Séparer espace et temps est faux en physique, mais la déduction garde un sens, et l'on ne peut en faire reproche à Kant, qui écrit plus d'un siècle avant."
      ],
      side: [
        { k: "def", w: "Formes a priori de la sensibilité", t: "L'espace et le temps, par lesquels toute perception passe." },
        { k: "ex", w: "Les trous noirs", t: "Des endroits où l'espace-temps comprimé n'a plus son sens habituel." }
      ],
      key: "Pour Kant, l'espace et le temps sont les formes a priori de la sensibilité ; Einstein en fait un tout relatif.",
      ns: ["espace-temps"] },

    /* ---------- II. A. Le fait ---------- */
    { id: "fait", part: 2, sec: "A. Le fait", title: "Fait naturel, fait scientifique",
      lead: "Tout fait n'est pas, à lui seul, un fait d'expérience.",
      body: [
        "Jusqu'ici, l'expérience a été pensée avec une certaine passivité : l'expérience sensible que chacun peut faire, sans emprise, puisque l'on ne peut pas arrêter ses sens. Du point de vue scientifique, tout change : l'expérience devient totalement *active*.",
        "Observer un stylo tomber n'est pas encore un fait d'expérience. Il le devient si l'on quantifie la force qu'il subit pour comprendre pourquoi il chute à cette vitesse, alors que rien n'interdirait physiquement qu'il reste suspendu. On peut alors calculer la chute et expliquer la force qui agit sur lui : la force gravitationnelle, l'attirance de la Terre.",
        "==Il faut distinguer le *fait naturel* et le *fait scientifique*==, dont on a fait une expérience scientifique."
      ],
      side: [
        { k: "def", w: "Fait scientifique", t: "Fait dont on a fait une expérience scientifique : quantifié, expliqué." },
        { k: "ex", w: "En histoire", t: "Ne pas confondre les faits qui arrivent chronologiquement et l'événement historique, que l'historien dégage pour comprendre pourquoi cela est arrivé." }
      ],
      key: "Un fait naturel devient un fait scientifique quand on en fait une expérience : quantifiée, expliquée.",
      ns: ["fait"] },

    { id: "exp-rationnelle", part: 2, sec: "A. Le fait", title: "L'expérience scientifique relève de la raison",
      lead: "Il n'y a presque rien de plus rationnel qu'une expérience scientifique.",
      body: [
        "L'expérience scientifique est tout sauf passive : elle est *organisée, protocolisée, pensée, théorisée*. Elle a donc à voir avec la raison. ==La théorie est incluse dans l'expérience scientifique==, qui n'est pas en dehors d'elle ; peut-être même y est-elle primordiale.",
        "Kant décrit la raison se présentant à la nature tenant d'une main ses principes, et de l'autre l'expérimentation qu'elle a imaginée d'après ces principes. Depuis la science expérimentale, l'humain a réussi à théoriser la nature, à y mettre des mathématiques (la physique), à la prendre dans ses mains pour l'étudier sous tous les angles.",
        "Une difficulté demeure : n'a-t-il pas fallu que l'hypothèse provienne de l'expérience, qu'on perçoive, observe et interprète avant de se dire qu'il y a quelque chose à théoriser ? Il faut donc s'arrêter sur le sens de l'expérience scientifique."
      ],
      side: [
        { k: "def", w: "Théorie incluse", t: "L'expérience scientifique n'est pas en dehors de la théorie." }
      ],
      key: "L'expérience scientifique est organisée et théorisée : la théorie y est incluse, la raison y est présente.",
      ns: ["exp-rationnelle"] },

    /* ---------- II. B. L'empirisme scientifique ---------- */
    { id: "invalider", part: 2, sec: "B. L'empirisme scientifique", title: "Confirmer ou invalider une théorie",
      lead: "À quoi sert une expérience scientifique ?",
      body: [
        "Une expérience protocolisée et organisée *confirme une théorie* : on a une théorie jugée sérieuse, on crée une expérience qui correspond à ses attentes, et si elle réussit, elle la confirme.",
        "Peut-elle faire l'inverse, c'est-à-dire *invalider* une théorie ? L'*empiriste scientifique* répond que l'expérience scientifique est assez fondamentale, « cruciale », pour que, si son résultat ne confirme pas la théorie, on conclue que celle-ci est fausse. Cela se justifie parce que l'expérience n'est pas faite au hasard. ==Si le résultat ne correspond pas à ce que prévoyait la théorie, c'est que la théorie ne va pas.==",
        "Cette position est défendue par *Francis Bacon* et *Karl Popper* (XXe siècle). Étonnamment, *Pascal*, plutôt d'avis que la théorie prime, va aussi dans ce sens."
      ],
      side: [
        { k: "def", w: "Empiriste scientifique", t: "Pour lui, une expérience qui ne confirme pas la théorie suffit à l'invalider." }
      ],
      key: "Pour l'empirisme scientifique, une expérience protocolisée peut invalider une théorie (Bacon, Popper, Pascal).",
      ns: ["invalider"] },

    { id: "pascal-vide", part: 2, sec: "B. L'empirisme scientifique", title: "Pascal et le vide",
      lead: "Pascal mène des expériences sur le vide et la pression atmosphérique.",
      body: [
        "*Pascal*, Français du XVIIe siècle, fait des expériences scientifiques, dont l'une des plus importantes porte sur le *vide* : il comprend que le vide est possible, contre Aristote et Descartes. Dans le *Traité du vide*, il expose ses expériences sur la pression atmosphérique et le mercure.",
        "Points de départ : on ne peut pas envoyer l'eau aussi haut qu'on le veut, quelle que soit la force mise en dessous, comme si quelque chose la retenait ; les liquides se dilatent ou se contractent selon la chaleur et le récipient. Pascal en déduit que le vide existe et que quelque chose appuie ou non sur les liquides.",
        "À sa demande, son beau-frère réalise l'expérience au puy de Dôme, lui-même étant très amoindri physiquement ; elle prolonge celle de Torricelli, inventeur du baromètre. Le mercure prend plus ou moins de place selon l'altitude. ==Pascal comprend que l'air a un poids : c'est la pression atmosphérique.=="
      ],
      side: [
        { k: "def", w: "Pression atmosphérique", t: "Le poids de l'air ; son unité, le pascal, porte le nom de Pascal." }
      ],
      key: "Par l'expérience, Pascal établit que le vide existe et que l'air a un poids : la pression atmosphérique.",
      ns: ["pascal-vide"] },

    { id: "autorite", part: 2, sec: "B. L'empirisme scientifique", title: "Pascal et l'argument d'autorité",
      lead: "La découverte est dangereuse : elle contredit deux mille ans de certitudes.",
      body: [
        "Ces découvertes s'opposent au *dogmatisme* scientifique lié à l'Église et à l'Inquisition : depuis Aristote, soit environ deux mille ans, on pensait que le vide n'existe pas et que « la nature n'aime pas le vide ».",
        "Pascal est obligé d'être habile, de jouer les équilibristes : il avance que, si les Anciens avaient eu accès à ces expériences, ils reconnaîtraient s'être trompés. Il peut ainsi assurer le contraire de ce qu'ils disaient sans les contredire. Le risque est mortel : Giordano Bruno a été brûlé quelques décennies plus tôt, et le procès de Galilée avait eu lieu.",
        "==La nouveauté de l'expérience scientifique remet en cause le poids de l'argument d'autorité== (Aristote, Ptolémée, Platon)."
      ],
      side: [
        { k: "def", w: "Argument d'autorité", t: "Appel au poids d'un grand nom (Aristote, Ptolémée, Platon) plutôt qu'à l'expérience." },
        { k: "def", w: "Dogmatisme", t: "Attachement aux doctrines établies, ici liées à l'Église et à l'Inquisition." }
      ],
      key: "L'expérience scientifique remet en cause l'argument d'autorité : Pascal contredit Aristote, avec prudence.",
      ns: ["autorite"] },

    { id: "exemples", part: 2, sec: "B. L'empirisme scientifique", title: "Quand l'expérience remet en cause une théorie",
      lead: "Le poids de l'expérience se retrouve jusqu'au XXe siècle.",
      body: [
        "*La vitesse de la lumière.* Une conséquence de la théorie d'Einstein est que rien ne peut aller plus vite que la lumière (environ 300 000 km/s), dans le vide ; elle ne va pas à la même vitesse selon le milieu traversé (verre, eau, diamant). Au CERN, grand accélérateur à particules, des collisions ont paru montrer que certaines particules avaient dépassé la vitesse de la lumière : on a cru un temps que l'expérience invalidait la théorie d'Einstein. Après nouvelle mesure, les mesures étaient mauvaises : rien n'avait dépassé la lumière.",
        "*La circulation du sang.* La théorie de Harvey est restée longtemps impossible à contrôler. Quand des appareils de mesure ont été inventés (stéthoscope, tensiomètre), on a pu constater expérimentalement que le sang circule : ==l'expérience a invalidé la croyance selon laquelle le sang ne circule pas dans le corps.=="
      ],
      side: [
        { k: "warn", t: "L'exemple du CERN est imparfait : c'est l'expérience qui était mauvaise, non la théorie." }
      ],
      key: "L'expérience peut valider ou invalider une théorie : la circulation du sang ; le cas du CERN montre qu'une mesure peut être fausse.",
      ns: ["exemples-invalidation"] },

    /* ---------- II. C. Le rationalisme scientifique ---------- */
    { id: "rat-sci", part: 2, sec: "C. Le rationalisme scientifique", title: "Le rationalisme scientifique",
      lead: "À l'inverse : la théorie est bonne, c'est l'expérience qui n'a pas fonctionné.",
      body: [
        "L'expérimentation supprime-t-elle la possibilité même du rationalisme ? Non : dans l'expérimentation scientifique, il y a énormément de raison.",
        "Le *rationalisme scientifique* est l'inverse, du point de vue de la conception, de l'empirisme scientifique : ==on se dit que la théorie est bonne et que c'est l'expérience qui n'a pas fonctionné==. Si l'expérience n'aboutit pas, on la réitère, on la refait, parce qu'il y a peut-être une petite manipulation, un détail extrêmement fin qui ne va pas.",
        "Exemple annoncé : la *matière noire*, masse manquante de l'univers."
      ],
      side: [
        { k: "def", w: "Rationalisme scientifique", t: "Face à une expérience qui ne confirme pas la théorie, on tient la théorie pour bonne et l'on met l'expérience en doute." },
        { k: "ex", w: "Refaire l'expérience", t: "Quand la mesure du CERN a paru contredire Einstein, la nouvelle mesure a donné raison à la théorie." }
      ],
      key: "Le rationalisme scientifique tient la théorie pour bonne et remet l'expérience en cause.",
      ns: ["rationalisme-scientifique"] }
  ];

  /* ---------------- FICHES ---------------- */
  const notions = {
    "science-question": { part: 0, title: "De l'art à la science",
      essentiel: "L'art fait réaliser le monde sans apprendre scientifiquement ; la science cherche à le faire comprendre, saisir, expliquer. Le chapitre « la connaissance scientifique » regroupe la science, la raison, la vérité et la nature, et se demande comment la science nous fait connaître.",
      retenir: ["Apprendre à voir : l'art fait apercevoir, il n'enseigne pas scientifiquement.", "Quatre notions : science, raison, vérité, nature.", "La nature n'a pas de chapitre propre : elle revient dans plusieurs chapitres.", "Question : connaît-on rationnellement ou expérimentalement ?"],
      citation: "", piege: "Apprendre à voir ne veut pas dire apprendre scientifiquement : l'art est moins précis que la science, sans expérimentation.",
      video: "philosophie terminale science connaissance scientifique" },
    "rationalisme-empirisme": { part: 0, title: "Rationalisme et empirisme",
      essentiel: "Théorie et expérience paraissent complémentaires ou rivales. Le rationalisme (latin ratio, « raison », « calcul ») fait venir toute la connaissance de la raison, donc de la théorie ; l'empirisme (grec ancien, « expérience ») la fait venir exclusivement de l'expérience, par les cinq sens.",
      retenir: ["Rationalisme : raison, théorie.", "Empirisme : expérience, sens.", "Alternative jugée la plus structurante de l'histoire du savoir.", "Ne pas confondre empirisme et empire."],
      citation: "", piege: "Empirisme vient du grec ancien (expérience) ; empire vient du latin imperium : deux origines sans rapport.",
      video: "rationalisme empirisme philosophie terminale" },
    "experience": { part: 0, title: "Expérience passive, expérience active",
      essentiel: "Classiquement, l'expérience est passive : elle passe par les cinq sens, sans emprise, comme une accumulation chaotique. L'expérience scientifique est active : choisie, organisée, protocolisée, théorisée. La difficulté est de comprendre ce qui les sépare et les relie.",
      retenir: ["Passive : les sens fonctionnent sans que l'on puisse les arrêter.", "Active : un protocole, des instruments vérifiés, un scientifique qui choisit.", "Une expérience scientifique ne se fait pas au hasard.", "Question : l'expérience est-elle rationnelle ?"],
      citation: "", piege: "Ne pas opposer sens et science en oubliant que l'expérience scientifique est théorisée.",
      video: "expérience scientifique passive active philosophie" },
    "deduction-induction": { part: 0, title: "Déduction et induction",
      essentiel: "La déduction va du général au particulier et sa conclusion est nécessaire ; l'induction va du particulier au général et sa conclusion est seulement probable. La démarche scientifique est-elle seulement déductive, seulement inductive, ou un peu des deux ?",
      retenir: ["Déduction : une loi permet de calculer le cas (la bille en laboratoire).", "Induction : des cas observés mènent à une cause ou à une loi.", "Exemples inductifs : la chute des corps, les nuages, le tonnerre, Freud.", "Le propos porte d'abord sur les sciences dures."],
      citation: "", piege: "Ne pas inverser : nécessaire pour la déduction, probable pour l'induction.",
      video: "déduction induction philosophie raisonnement" },
    "inneisme": { part: 1, title: "Descartes : l'innéisme",
      essentiel: "Les idées sont déjà en nous : toute connaissance provient de la raison. Il n'y a rien dans l'esprit qui ne soit naturel à l'esprit ou à sa faculté de penser. Cette faculté est naturelle, universelle, également répartie entre les humains.",
      retenir: ["Hypothèse retenue : l'idée était déjà en nous.", "Innéisme : les idées sont innées.", "La raison est universelle (début du Discours de la méthode).", "Descartes écrit après le Discours, après son doute radical."],
      citation: "Il n'y a rien dans nos esprits qui ne soit naturel à l'esprit ou à la faculté qu'il a de penser.", piege: "Innéisme ne veut pas dire que l'on sait tout dès la naissance : les idées sont en nous, l'expérience les éveille.",
      video: "Descartes innéisme idées innées" },
    "occasion": { part: 1, title: "L'expérience comme occasion",
      essentiel: "Descartes ne nie pas que l'humain soit sensible, mais il réduit l'expérience à une occasion, un facteur déclencheur : elle donne à l'esprit l'occasion de former ses idées en ce temps-là plutôt qu'en un autre. Les sens ne sont que des éveilleurs.",
      retenir: ["Obstacle apparent : l'humain est sensible.", "Occasion : simple facteur déclencheur.", "Ce qui prime est la raison.", "Conséquence : les sens sont jugés trompeurs."],
      citation: "donner occasion à notre esprit, par la faculté naturelle qu'il en a, de les former en ce temps-là plutôt qu'en un autre.", piege: "Occasion n'est pas cause : l'expérience déclenche, elle ne produit pas l'idée.",
      video: "Descartes expérience occasion idées" },
    "platon": { part: 1, title: "Platon : réminiscence et maïeutique",
      essentiel: "Platon, innéiste lui aussi, voit dans le savoir l'occasion de se ressouvenir : c'est la réminiscence. L'art de Socrate, la maïeutique, est l'art d'accoucher les esprits : faire que les gens se révèlent à eux-mêmes. Descartes condamne les sens comme Platon deux mille ans avant lui.",
      retenir: ["Platon : IVe siècle avant J.-C.", "Réminiscence : se ressouvenir.", "Maïeutique : art d'accoucher les esprits.", "Les sens ne livrent qu'un simple constat perceptif."],
      citation: "", piege: "Ne pas confondre réminiscence (se ressouvenir) et mémoire des événements récents.",
      video: "Platon réminiscence Socrate maïeutique" },
    "doute": { part: 1, title: "Le doute méthodique",
      essentiel: "Dans les Méditations métaphysiques, Descartes met les sens en doute : refuser de croire à tout ce que les sens montrent. Le but n'est pas de douter pour douter, mais de trouver un socle fondateur commun, la conscience : même trompé par un malin génie, il pense, donc il est.",
      retenir: ["Doute radical ou méthodique.", "Un malin génie pourrait le tromper.", "Je pense, donc je suis : la pensée de son existence est réelle.", "La raison fait connaître ; l'expérience n'est qu'un déclencheur."],
      citation: "", piege: "Le doute n'est pas une fin : il sert à trouver un socle.",
      video: "Descartes doute méthodique cogito" },
    "cire": { part: 1, title: "Le morceau de cire",
      essentiel: "Froid puis fondu, le morceau de cire change de qualités : dureté, couleur, odeur. Les sens montrent deux états différents ; seule la raison établit qu'il s'agit toujours de la même cire. Les qualités secondes changent ; la qualité première, l'étendue dans l'espace, demeure.",
      retenir: ["Qualités secondes : couleur, odeur, froideur, dureté, chaleur.", "Qualité première : l'étendue dans l'espace.", "Les sens se laissent prendre par le changement.", "Autre exemple : une personne revue quarante ans plus tard."],
      citation: "", piege: "Les qualités secondes sont dites apparentes : elles changent, alors que la cire reste la même.",
      video: "Descartes morceau de cire méditation" },
    "perception-interpretation": { part: 1, title: "Perception et interprétation",
      essentiel: "Les sens informent, ils ne jugent pas : une perception n'est en elle-même ni vraie ni fausse. Ce qui peut l'être, c'est l'interprétation que le sujet en fait. Descartes confond perception et interprétation. Alain : la sensation n'est ni douteuse, ni fausse, ni par conséquent vraie.",
      retenir: ["Un radiologue peut mal interpréter une radio.", "Le Soleil qui semble tourner : impression ni vraie ni fausse.", "Le géocentrisme est une interprétation, vraie ou fausse.", "C'est le sujet qui juge ce qu'il perçoit."],
      citation: "La sensation n'est ni douteuse, ni fausse, ni par conséquent vraie ; elle est actuelle toujours dès qu'on l'a.", piege: "Ne pas dire que les sens se trompent : c'est le jugement qui se trompe.",
      video: "Alain sensation perception interprétation" },
    "kant-sens": { part: 1, title: "Kant : les sens ne trompent pas",
      essentiel: "Pour Kant, dire que les sens ne trompent pas, c'est dire qu'ils ne jugent pas du tout. L'entendement, c'est-à-dire la raison, est seul juge : l'erreur est toujours à sa charge. Cette analyse reste liée aux sens, mais c'est la raison qui fait réaliser que le sujet juge.",
      retenir: ["Entendement : la raison, terme de l'époque.", "Le reproche aux sens est le plus lourd, mais aussi le plus vide.", "Seul l'entendement détermine le vrai et le faux.", "Texte tiré de l'Anthropologie du point de vue pragmatique."],
      citation: "Les sens ne trompent pas.", piege: "Les sens ne trompent pas non parce qu'ils jugent toujours juste, mais parce qu'ils ne jugent pas.",
      video: "Kant les sens ne trompent pas entendement" },
    "descartes-maintient": { part: 1, title: "Pourquoi Descartes maintient sa position",
      essentiel: "Malgré des objections, Descartes maintient que les sens trompent : sa formation scolaire lui avait appris, par les sens, que la Terre est au centre et que le sang ne circule pas. Après le doute, il reste la pensée : la raison seule fait connaître. Mais sans les sens, rien ne marche.",
      retenir: ["Scolastique : la Terre au centre, le Soleil autour.", "Croyance : le sang ne circule pas.", "Objections nombreuses ; il maintient sa position.", "Opposants : Locke, Pascal."],
      citation: "", piege: "Réduire les sens à ce qui trompe est impossible : sans eux, rien ne marche.",
      video: "Descartes scolastique sens objections" },
    "locke": { part: 1, title: "Locke : tabula rasa et deux sources",
      essentiel: "Locke refuse l'innéité : l'esprit est une tablette de cire vierge (tabula rasa) que les sensations gravent peu à peu. Première source de la connaissance : la sensation produite par les choses extérieures. Seconde source : la perception des opérations de l'âme sur les idées reçues, perception réfléchie qui mêle sensation et raison.",
      retenir: ["Locke, XVIIe siècle ; Essai philosophique concernant l'entendement humain, livre II.", "Tabula rasa : tablette vierge, comme un vinyle que l'on grave.", "Première source : la sensation.", "Seconde source : la réflexion de l'esprit sur ses opérations."],
      citation: "la perception des opérations de notre âme sur les idées qu'elle a reçues par les sens.", piege: "La seconde source n'est pas qu'une sensation : elle mêle sensation et raison.",
      video: "Locke tabula rasa empirisme" },
    "condillac": { part: 1, title: "Condillac : un empirisme radical",
      essentiel: "Condillac, au XVIIIe siècle, rejette la seconde source de Locke : toute la connaissance et toutes les facultés viennent exclusivement des sens. Un aveugle de naissance ne peut se construire l'image d'un triangle, ni reconnaître le rouge si on lui rendait la vue.",
      retenir: ["Traité des sensations.", "Une seule source : la sensation.", "Sans aucun sens, pas de facultés.", "L'aveugle de naissance, le triangle et le rouge."],
      citation: "Toutes nos connaissances et toutes nos facultés viennent des sens.", piege: "Condillac supprime ce que Locke gardait : la seconde source.",
      video: "Condillac Traité des sensations empirisme" },
    "limite-empirisme": { part: 1, title: "Les limites de l'empirisme",
      essentiel: "Même s'il était vrai que tout vient des sens, la connaissance serait extrêmement limitée et insuffisante. David Hume, empiriste du XVIIIe siècle, fait comprendre ces limites intrinsèques (histoire du morceau de pain). Le rationalisme est limité aussi : il faut lier raison et expérience.",
      retenir: ["Hume : XVIIIe siècle, empiriste.", "Limites intrinsèques de l'empirisme.", "Les limites du rationalisme ont été vues avec Descartes.", "D'où le criticisme de Kant."],
      citation: "", piege: "Hume est un empiriste : il critique l'empirisme de l'intérieur.",
      video: "Hume limites de l'empirisme" },
    "criticisme": { part: 1, title: "Le criticisme de Kant",
      essentiel: "Le criticisme lie rationalisme et empirisme : c'est la possibilité même des sciences. Un jugement analytique ne dit rien de plus que le concept ; un jugement synthétique apporte une connaissance liée à l'expérience. Sans jugements synthétiques a priori, aucune connaissance scientifique nouvelle ne serait possible.",
      retenir: ["Analytique : rien de plus que le concept (« l'homme est un bipède »).", "Synthétique : lié à l'expérience, apporte du nouveau.", "Seulement analytiques : on n'apprend rien ; seulement synthétiques : l'expérience ne suffit pas.", "Question : des jugements synthétiques a priori sont-ils possibles ?"],
      citation: "", piege: "Kant n'est ni rationaliste ni empiriste : il lie les deux.",
      video: "Kant criticisme jugements synthétiques a priori" },
    "synth-apriori": { part: 1, title: "Les mathématiques : 7 + 5 = 12",
      essentiel: "Les mathématiques sont la réponse de Kant : leurs jugements sont synthétiques (ils apprennent) et a priori (ils sont purs). L'addition 7 + 5 = 12 apprend quelque chose, mais les nombres, les symboles et les cercles parfaits n'existent pas dans la nature : ils sont produits par la raison seule.",
      retenir: ["Exemple de la Critique de la raison pure : 7 + 5 = 12.", "Synthétique : le résultat n'est pas dans 7 et 5 pris séparément.", "A priori : pur, hors de toute expérience.", "La géométrie part de figures qui n'existent pas pour expliquer la réalité."],
      citation: "", piege: "Apprendre à compter est un apprentissage, mais la vérité des nombres ne vient pas de l'expérience.",
      video: "Kant 7+5=12 jugement synthétique a priori" },
    "espace-temps": { part: 1, title: "L'espace et le temps : formes a priori",
      essentiel: "Tout ce que l'on perçoit s'inscrit dans l'espace et le temps : Kant en déduit qu'ils sont les formes a priori de la sensibilité, données dès la naissance. Limite : pour Einstein, l'espace-temps forme un tout relatif ; la séparation kantienne est fausse en physique, mais garde un sens.",
      retenir: ["A priori : pur, sans que l'on puisse faire autrement.", "De la sensibilité : cela passe par les sens.", "Une chaise hors de l'espace et du temps ne serait pas perçue.", "Relativité générale (1915) : l'espace-temps est un tout."],
      citation: "", piege: "On ne peut reprocher à Kant d'ignorer Einstein : il écrit plus d'un siècle avant.",
      video: "Kant espace temps formes a priori sensibilité" },
    "fait": { part: 2, title: "Fait naturel, fait scientifique",
      essentiel: "Tout fait n'est pas, à lui seul, un fait d'expérience : le stylo qui tombe devient fait scientifique quand on quantifie la force qu'il subit et que l'on explique sa chute par la gravitation. De même, en histoire, l'événement historique se distingue des faits chronologiques.",
      retenir: ["Fait naturel : ce qui arrive.", "Fait scientifique : ce dont on fait une expérience.", "On quantifie, on calcule, on explique.", "L'historien dégage l'événement important."],
      citation: "", piege: "Observer ne suffit pas : un fait devient scientifique par l'expérience qu'on en fait.",
      video: "fait scientifique fait naturel philosophie" },
    "exp-rationnelle": { part: 2, title: "L'expérience scientifique est rationnelle",
      essentiel: "L'expérience scientifique est organisée, protocolisée, pensée, théorisée : elle relève de la raison. La théorie y est incluse, peut-être même primordiale. Kant décrit la raison tenant d'une main ses principes et de l'autre l'expérimentation qu'elle a imaginée. Reste une difficulté : l'hypothèse n'a-t-elle pas d'abord été observée ?",
      retenir: ["Presque rien de plus rationnel qu'une expérience scientifique.", "La théorie est incluse dans l'expérience.", "Science expérimentale : la nature théorisée, mathématisée.", "Difficulté : l'hypothèse vient-elle de l'expérience ?"],
      citation: "", piege: "Ne pas croire que l'expérience scientifique se passe de théorie.",
      video: "Kant la raison tenant d'une main ses principes expérimentation" },
    "invalider": { part: 2, title: "L'empirisme scientifique",
      essentiel: "Une expérience scientifique confirme une théorie, mais peut aussi l'invalider. L'empiriste scientifique estime l'expérience assez cruciale pour conclure à la fausseté de la théorie si le résultat ne correspond pas à ce qu'elle prévoyait. Position de Bacon et de Popper, et, étonnamment, de Pascal.",
      retenir: ["Confirmer : l'expérience correspond à ses attentes.", "Invalider : le résultat ne correspond pas à la prévision.", "L'expérience n'est pas faite au hasard : protocolisée, structurée.", "Défenseurs : Bacon, Popper, Pascal."],
      citation: "", piege: "Pascal est plutôt partisan de la théorie, mais ses expériences vont dans le sens de l'empirisme scientifique.",
      video: "Popper réfutation empirisme scientifique" },
    "pascal-vide": { part: 2, title: "Pascal et le vide",
      essentiel: "Pascal comprend que le vide est possible, contre Aristote et Descartes. Dans le Traité du vide, il expose ses expériences sur la pression atmosphérique et le mercure. L'expérience du puy de Dôme, réalisée à sa demande par son beau-frère, montre que l'air a un poids.",
      retenir: ["Observation : l'eau ne monte pas aussi haut qu'on le veut.", "Le mercure prend plus ou moins de place selon l'altitude.", "L'air a un poids : pression atmosphérique, dont l'unité porte son nom.", "Le baromètre est de Torricelli."],
      citation: "", piege: "Le baromètre est de Torricelli : Pascal confirme et prolonge, il ne l'invente pas.",
      video: "Pascal vide puy de Dôme pression atmosphérique" },
    "autorite": { part: 2, title: "L'argument d'autorité",
      essentiel: "Depuis Aristote, soit environ deux mille ans, on pensait que « la nature n'aime pas le vide » : la découverte de Pascal s'oppose au dogmatisme lié à l'Église et à l'Inquisition. Pascal est prudent : il peut assurer le contraire de ce que disaient les Anciens sans les contredire. L'expérience remet en cause le poids de l'argument d'autorité.",
      retenir: ["Aristote, Ptolémée, Platon : les autorités.", "Risque mortel : Giordano Bruno brûlé, procès de Galilée.", "Pascal : un jeu d'équilibriste.", "La nouveauté de l'expérience rebat les cartes."],
      citation: "", piege: "Pascal ne contredit pas ouvertement les Anciens : il avance que, mieux informés, ils auraient reconnu s'être trompés.",
      video: "argument d'autorité Pascal Aristote vide" },
    "exemples-invalidation": { part: 2, title: "La lumière et le sang",
      essentiel: "L'expérience peut remettre en cause une théorie. Au CERN, des mesures ont paru montrer qu'une particule dépassait la vitesse de la lumière, mais elles étaient mauvaises : exemple imparfait. La circulation du sang, théorisée par Harvey, n'a pu être vérifiée qu'avec des instruments de mesure : l'expérience a invalidé la croyance inverse.",
      retenir: ["Rien ne va plus vite que la lumière (Einstein).", "Le CERN : mesures erronées, la théorie tient.", "Harvey : la circulation du sang.", "Stéthoscope, tensiomètre : des instruments de mesure."],
      citation: "", piege: "Une mesure peut être fausse : ce n'est pas toujours la théorie que l'expérience invalide.",
      video: "CERN vitesse de la lumière Harvey circulation du sang" },
    "rationalisme-scientifique": { part: 2, title: "Le rationalisme scientifique",
      essentiel: "Inverse de l'empirisme scientifique : on tient la théorie pour bonne et l'on met en cause l'expérience, que l'on refait, car un détail fin peut avoir échappé. Dans l'expérimentation, il y a énormément de raison. Exemple annoncé : la matière noire, masse manquante de l'univers.",
      retenir: ["La théorie est bonne ; l'expérience n'a pas fonctionné.", "On réitère, on refait l'expérience.", "Un détail extrêmement fin peut ne pas aller.", "Exemple annoncé : la matière noire."],
      citation: "", piege: "Le rationalisme scientifique n'est pas un refus de l'expérience : il la refait.",
      video: "rationalisme scientifique matière noire" }
  };

  /* ---------------- EXERCICES ---------------- */
  const exercises = [];
  const cnt = {};
  const add = (type, list) => list.forEach(e => { cnt[type] = (cnt[type] || 0) + 1; exercises.push(Object.assign({ id: type + "-" + cnt[type], type }, e)); });

  add("qcm", [
    { notion: "science-question", q: "Que cherche à faire la science, par différence avec l'art ?",
      options: ["Faire comprendre, saisir et expliquer le monde", "Faire apercevoir ce que l'on n'avait pas remarqué", "Reproduire le visible par des images", "Faire éprouver des émotions esthétiques"], answer: 0,
      explain: "L'art fait réaliser le monde ; la science cherche à le faire comprendre." },
    { notion: "science-question", q: "Quelles notions du programme le chapitre sur la connaissance scientifique regroupe-t-il ?",
      options: ["La science, la raison, la vérité et la nature", "La science, la technique, l'art et la liberté", "La raison, le langage, la conscience et le temps", "La vérité, la justice, le bonheur et la nature"], answer: 0,
      explain: "La nature n'a pas de chapitre propre : elle revient dans plusieurs chapitres." },
    { notion: "rationalisme-empirisme", q: "D'où vient le mot « rationalisme » ?",
      options: ["Du latin ratio, « raison », « calcul »", "Du grec ancien, « expérience »", "Du latin imperium, « empire »", "Du grec logos, « discours »"], answer: 0,
      explain: "L'empirisme, lui, vient du grec ancien, « expérience »." },
    { notion: "rationalisme-empirisme", q: "Pour l'empirisme, d'où provient toute la connaissance ?",
      options: ["De l'expérience, par l'entremise des cinq sens", "De la raison, c'est-à-dire de la théorie", "De l'intuition et de l'inspiration", "De l'autorité des savants du passé"], answer: 0,
      explain: "Théorie renvoie au rationalisme ; expérience renvoie à l'empirisme." },
    { notion: "experience", q: "Pourquoi l'expérience au sens classique est-elle dite passive ?",
      options: ["Elle passe par les sens, sans emprise sur eux", "Elle ne produit jamais aucune connaissance utile", "Elle suppose un protocole que l'on subit sans choisir", "Elle s'arrête dès que l'on ferme les yeux"], answer: 0,
      explain: "Les sens fonctionnent tout le temps, sauf maladie ou handicap." },
    { notion: "experience", q: "Qu'est-ce qui caractérise l'expérience scientifique ?",
      options: ["Elle est organisée, protocolisée et théorisée", "Elle est une accumulation chaotique de savoir-faire", "Elle se fait au hasard, comme chez Gaston Lagaffe", "Elle ne dépend que des cinq sens"], answer: 0,
      explain: "Le scientifique choisit, réfléchit, retient un protocole et vérifie ses instruments." },
    { notion: "deduction-induction", q: "Que fait la déduction ?",
      options: ["Elle va du général au particulier, avec une conclusion nécessaire", "Elle va du particulier au général, avec une conclusion probable", "Elle va de l'effet à la cause, sans aucune règle", "Elle repose uniquement sur l'observation de cas"], answer: 0,
      explain: "À partir d'une loi, on calcule le cas : la bille lancée en laboratoire." },
    { notion: "deduction-induction", q: "Comment décrire la conclusion d'une induction ?",
      options: ["Elle est seulement probable", "Elle est toujours nécessaire", "Elle est toujours fausse", "Elle est indépendante des cas observés"], answer: 0,
      explain: "L'induction part de cas particuliers pour aller vers une loi ou une cause." },
    { notion: "inneisme", q: "Que signifie « innéisme » ?",
      options: ["Les idées sont déjà en nous, naturelles à l'esprit", "Toutes les idées viennent de la sensation", "L'esprit est une tablette de cire vierge", "Les idées naissent de l'autorité des maîtres"], answer: 0,
      explain: "Pour Descartes, l'observation n'est qu'un facteur déclencheur." },
    { notion: "inneisme", q: "Pourquoi la raison est-elle universelle, selon Descartes ?",
      options: ["La faculté de penser est naturelle et possédée par tous les humains", "Tous les humains ont reçu la même éducation", "Tous les humains ont les mêmes cinq sens", "Tous les humains parlent la même langue"], answer: 0,
      explain: "Elle est également répartie : début du Discours de la méthode." },
    { notion: "occasion", q: "Quel rôle Descartes accorde-t-il à l'expérience ?",
      options: ["Celui d'une occasion, d'un facteur déclencheur", "Celui de source unique de toute idée", "Celui d'un juge qui sépare le vrai du faux", "Celui d'un obstacle qu'il faut nier"], answer: 0,
      explain: "Il sait que l'humain est sensible, mais réduit le rôle de l'expérience." },
    { notion: "occasion", q: "Que donne l'expérience à l'esprit, d'après Descartes ?",
      options: ["L'occasion de former ses idées à un moment donné", "Les idées elles-mêmes, gravées une à une, en lui", "La faculté de penser, qu'il n'avait pas encore", "La preuve que les idées sont acquises par lui"], answer: 0,
      explain: "La faculté naturelle de l'esprit reste première." },
    { notion: "platon", q: "Qu'appelle-t-on « réminiscence » chez Platon ?",
      options: ["Se ressouvenir de ce que l'on porte en soi", "Oublier tout ce que les sens ont appris", "Garder la mémoire des événements récents", "Copier fidèlement le monde sensible"], answer: 0,
      explain: "Platon est innéiste, comme Descartes." },
    { notion: "platon", q: "Que désigne la maïeutique ?",
      options: ["L'art de Socrate, accoucheur d'esprits", "L'art de persuader une foule", "L'art de mesurer les qualités des corps", "L'art de douter de tout"], answer: 0,
      explain: "Socrate fait en sorte que les gens se révèlent à eux-mêmes." },
    { notion: "doute", q: "À quoi sert le doute radical chez Descartes ?",
      options: ["À trouver un socle fondateur commun, la conscience", "À montrer que l'on ne peut rien connaître", "À douter pour douter, sans aboutir", "À défendre le témoignage des sens"], answer: 0,
      explain: "Le but n'est pas de douter pour douter." },
    { notion: "doute", q: "Que reste-t-il, même si un malin génie trompait Descartes ?",
      options: ["« Je pense, donc je suis », sa pensée d'exister", "La certitude que le monde extérieur existe vraiment", "La certitude que tous les corps sont étendus", "L'idée que la cire demeure toujours la même"], answer: 0,
      explain: "Cela montre que la raison fait connaître." },
    { notion: "cire", q: "Que montre l'exemple du morceau de cire ?",
      options: ["La raison, non les sens, établit que la cire demeure", "Les sens suffisent à reconnaître le même objet", "La cire change de nature en fondant", "Les qualités perçues sont les plus fiables de toutes"], answer: 0,
      explain: "Les sens montrent deux états différents ; la raison fait le lien." },
    { notion: "cire", q: "Quelle est la qualité première de toute chose ?",
      options: ["Être une étendue dans l'espace", "Avoir une couleur", "Avoir une odeur", "Être dure ou molle"], answer: 0,
      explain: "Un grain de sable comme une montagne, la cire en bougie comme liquide." },
    { notion: "cire", q: "Que sont les qualités secondes ?",
      options: ["Des qualités apparentes qui changent selon l'état de l'objet", "Des qualités qui ne changent jamais", "Des qualités que seule la raison perçoit", "Les propriétés mathématiques d'un objet"], answer: 0,
      explain: "Couleur, odeur, froideur, dureté, chaleur." },
    { notion: "perception-interpretation", q: "Pour Alain, la sensation est...",
      options: ["Ni douteuse, ni fausse, ni par conséquent vraie", "Toujours fausse, donc trompeuse", "Toujours vraie, donc infaillible", "Douteuse tant qu'on ne l'a pas vérifiée"], answer: 0,
      explain: "Elle est actuelle toujours dès qu'on l'a." },
    { notion: "perception-interpretation", q: "Dans l'exemple de la radio, où peut se trouver l'erreur ?",
      options: ["Dans l'interprétation du radiologue", "Dans la radio elle-même, qui ment", "Dans les yeux du radiologue", "Dans le corps du patient"], answer: 0,
      explain: "Les yeux et la radio ne font que saisir." },
    { notion: "kant-sens", q: "Que signifie « entendement » dans le texte de Kant ?",
      options: ["La raison, la faculté de juger", "La sensibilité, la faculté de percevoir", "La mémoire, la faculté de retenir", "L'imagination, la faculté de rêver"], answer: 0,
      explain: "Le terme était employé à l'époque pour désigner la raison." },
    { notion: "kant-sens", q: "Pourquoi le reproche fait aux sens est-il le plus « vide » ?",
      options: ["Parce que les sens ne jugent pas du tout", "Parce que les sens jugent toujours avec justesse", "Parce que l'entendement est trompé par les sens", "Parce que les sens sont des facultés inutiles"], answer: 0,
      explain: "Seul l'entendement est juge." },
    { notion: "descartes-maintient", q: "Que lui enseignait la scolastique sur la Terre ?",
      options: ["Qu'elle est au centre, le Soleil tournant autour d'elle", "Qu'elle tourne autour du Soleil, comme les autres astres", "Qu'elle est un disque plat posé sur les eaux", "Qu'elle est une pure illusion des sens"], answer: 0,
      explain: "Partant de ces connaissances erronées, il conclut que les sens trompent." },
    { notion: "descartes-maintient", q: "Pourquoi réduire les sens à ce qui trompe est-il impossible ?",
      options: ["Parce que sans les sens rien ne marche", "Parce que les sens sont infaillibles", "Parce que la raison n'existe pas", "Parce que Platon l'a interdit"], answer: 0,
      explain: "Cela limite aussi l'empirisme." },
    { notion: "locke", q: "Quelle image Locke donne-t-il de l'esprit ?",
      options: ["Une tablette de cire vierge (tabula rasa)", "Un miroir qui reflète le monde", "Un arbre aux racines innées", "Un feu qu'il faut allumer"], answer: 0,
      explain: "Les sensations gravent des sillons, comme sur un vinyle." },
    { notion: "locke", q: "Quelle est la première source de la connaissance pour Locke ?",
      options: ["La sensation produite par les choses extérieures", "La réflexion de l'esprit sur lui-même", "Les idées innées", "L'enseignement des maîtres"], answer: 0,
      explain: "La seconde source est la perception des opérations de l'âme." },
    { notion: "locke", q: "Que mêle la seconde source de Locke ?",
      options: ["Sensation et raison, en une perception réfléchie", "Seulement des sensations pures, sans conscience", "Seulement des idées innées, sans expérience", "Des opinions et des préjugés reçus"], answer: 0,
      explain: "Il faut que l'on prenne conscience de ce qui est gravé." },
    { notion: "condillac", q: "En quoi Condillac est-il plus radical que Locke ?",
      options: ["Il rejette la seconde source : tout vient des sens", "Il admet des idées innées en plus des sens", "Il refuse toute sensation", "Il place la raison avant l'expérience"], answer: 0,
      explain: "Une seule source : la sensation." },
    { notion: "condillac", q: "Que montre l'exemple de l'aveugle de naissance ?",
      options: ["Sans la vue, on ne peut se construire l'image d'un triangle", "Un aveugle connaît mieux la géométrie qu'un voyant", "La vue est inutile pour connaître", "Les idées sont innées"], answer: 0,
      explain: "Rendue la vue, il ne reconnaîtrait ni le triangle ni le rouge." },
    { notion: "limite-empirisme", q: "Quelle limite est reconnue à l'empirisme ?",
      options: ["Même si tout venait des sens, la connaissance serait limitée", "Il refuse toute expérience", "Il ne peut pas expliquer les sensations", "Il suppose des idées innées"], answer: 0,
      explain: "Hume en fait comprendre les limites intrinsèques." },
    { notion: "limite-empirisme", q: "Qui montre les limites intrinsèques de l'empirisme ?",
      options: ["David Hume", "René Descartes", "Platon", "Francis Bacon"], answer: 0,
      explain: "Hume est lui-même un empiriste du XVIIIe siècle." },
    { notion: "criticisme", q: "Que dit un jugement analytique ?",
      options: ["Rien de plus que le concept", "Une connaissance nouvelle liée à l'expérience", "Une vérité révélée", "Une opinion personnelle"], answer: 0,
      explain: "Par exemple : « l'homme est un bipède »." },
    { notion: "criticisme", q: "Quelle question le criticisme pose-t-il ?",
      options: ["Des jugements synthétiques a priori sont-ils possibles ?", "Les sens trompent-ils ?", "Le vide existe-t-il ?", "Les idées sont-elles innées ?"], answer: 0,
      explain: "Sans eux, de nouvelles connaissances scientifiques seraient impossibles." },
    { notion: "synth-apriori", q: "Pourquoi 7 + 5 = 12 est-il synthétique ?",
      options: ["Il apprend quelque chose de nouveau, 12", "Il est tiré de l'observation de tas d'objets concrets", "Il ne dit rien de plus que les nombres eux-mêmes", "Il dépend de l'expérience personnelle de chacun"], answer: 0,
      explain: "Savoir compter est un apprentissage." },
    { notion: "synth-apriori", q: "Pourquoi 7 + 5 = 12 est-il a priori ?",
      options: ["Les nombres n'existent pas dans la nature", "Il se vérifie en comptant des objets concrets", "Il dépend des cinq sens de chacun", "Il est appris par simple imitation"], answer: 0,
      explain: "Il en va de même du cercle parfait." },
    { notion: "synth-apriori", q: "Pourquoi les mathématiques sont-elles la réponse de Kant ?",
      options: ["Elles sont pures et pourtant apportent du nouveau", "Elles reposent sur l'expérience seule", "Elles ne disent rien de nouveau", "Elles sont des jugements analytiques"], answer: 0,
      explain: "Elles montrent que des jugements synthétiques a priori existent." },
    { notion: "espace-temps", q: "Que sont l'espace et le temps pour Kant ?",
      options: ["Les formes a priori de la sensibilité", "Des idées acquises par l'expérience", "Des illusions des sens", "Des qualités secondes des objets"], answer: 0,
      explain: "Tout ce que les sens perçoivent s'inscrit dans l'espace et dans le temps." },
    { notion: "espace-temps", q: "Quelle limite la relativité d'Einstein oppose-t-elle à Kant ?",
      options: ["L'espace-temps forme un tout, sans séparation entre espace et temps", "L'espace et le temps n'existent pas", "Les mathématiques viennent de l'expérience", "La sensibilité ne passe pas par les sens"], answer: 0,
      explain: "Kant écrit plus d'un siècle avant la relativité générale." },
    { notion: "fait", q: "À quelle condition un stylo qui tombe devient-il un fait scientifique ?",
      options: ["Si l'on quantifie la force qui explique sa chute", "S'il tombe plusieurs fois devant des témoins", "S'il tombe sans que personne ne le voie", "S'il est regardé avec attention par un physicien"], answer: 0,
      explain: "On peut alors calculer la chute et expliquer la force gravitationnelle." },
    { notion: "fait", q: "Que l'historien distingue-t-il, dans l'exemple du cours ?",
      options: ["Les faits chronologiques et l'événement historique", "Le passé et l'avenir", "L'historien et le physicien", "Les sources écrites et les sources orales"], answer: 0,
      explain: "L'événement est ce qui aide à comprendre pourquoi cela est arrivé." },
    { notion: "exp-rationnelle", q: "Pourquoi une expérience scientifique relève-t-elle de la raison ?",
      options: ["Elle est organisée, protocolisée, pensée, théorisée", "Elle est toujours passive", "Elle exclut toute théorie", "Elle se fait au hasard"], answer: 0,
      explain: "On pourrait presque dire qu'il n'y a rien de plus rationnel." },
    { notion: "exp-rationnelle", q: "Quelle difficulté soulève l'idée d'une théorie incluse dans l'expérience ?",
      options: ["L'hypothèse a bien dû venir d'une observation avant d'être théorisée", "Les instruments ne sont jamais bien installés", "Les sens fonctionnent tout le temps", "La théorie est toujours fausse"], answer: 0,
      explain: "Peut-être la théorie est-elle ce par quoi il aurait fallu commencer." },
    { notion: "invalider", q: "Que répond l'empiriste scientifique à une expérience qui ne confirme pas la théorie ?",
      options: ["La théorie est fausse", "L'expérience est sûrement ratée", "Il faut refaire l'expérience sans changer d'avis", "Les sens ont trompé le savant"], answer: 0,
      explain: "L'expérience est organisée : si le résultat diffère de la prévision, la théorie ne va pas." },
    { notion: "invalider", q: "Qui défend l'empirisme scientifique ?",
      options: ["Bacon et Popper", "Platon et Descartes", "Locke et Condillac", "Kant et Alain"], answer: 0,
      explain: "Pascal va aussi dans ce sens, étonnamment." },
    { notion: "pascal-vide", q: "Que comprend Pascal à propos de l'air ?",
      options: ["Qu'il a un poids : c'est la pression atmosphérique", "Qu'il est une illusion des sens", "Qu'il n'existe pas", "Qu'il est le seul élément"], answer: 0,
      explain: "L'unité de pression porte son nom." },
    { notion: "pascal-vide", q: "Contre qui Pascal soutient-il que le vide est possible ?",
      options: ["Contre Aristote et Descartes", "Contre Bacon et Popper", "Contre Locke et Condillac", "Contre Einstein et Kant"], answer: 0,
      explain: "On pensait depuis Aristote que le vide n'existe pas." },
    { notion: "pascal-vide", q: "Qui est l'inventeur du baromètre ?",
      options: ["Torricelli", "Pascal", "Aristote", "Einstein"], answer: 0,
      explain: "L'expérience du puy de Dôme, menée à la demande de Pascal, prolonge celle de Torricelli." },
    { notion: "autorite", q: "Pourquoi la découverte de Pascal est-elle dangereuse ?",
      options: ["Elle contredit une doctrine ancienne liée à l'Église", "Elle utilise des instruments interdits par l'Église", "Elle nie l'existence même de l'air respirable", "Elle contredit les expériences de Bacon lui-même"], answer: 0,
      explain: "Giordano Bruno avait été brûlé et Galilée jugé." },
    { notion: "autorite", q: "Que remet en cause la nouveauté de l'expérience scientifique ?",
      options: ["Le poids de l'argument d'autorité", "L'utilité des mathématiques", "L'existence des faits", "La valeur de la raison"], answer: 0,
      explain: "Aristote, Ptolémée, Platon : le poids des grands noms recule." },
    { notion: "exemples-invalidation", q: "Qu'a révélé la nouvelle mesure faite au CERN ?",
      options: ["Que les premières mesures étaient mauvaises : rien n'avait dépassé la lumière", "Que la théorie d'Einstein était fausse", "Que la lumière va plus vite dans l'eau que dans le vide", "Que les photons ont une masse"], answer: 0,
      explain: "C'est un exemple imparfait : la théorie tenait." },
    { notion: "exemples-invalidation", q: "Que permet l'invention d'instruments de mesure à propos du sang ?",
      options: ["Constater que le sang circule, contre la croyance inverse", "Prouver que le sang ne circule pas dans le corps", "Prouver que le cœur n'existe pas vraiment", "Montrer que Pascal avait tort sur le sang"], answer: 0,
      explain: "Stéthoscope, tensiomètre : la théorie de Harvey est vérifiée." },
    { notion: "rationalisme-scientifique", q: "Que fait le rationaliste scientifique devant une expérience qui ne confirme pas la théorie ?",
      options: ["Il tient la théorie pour bonne et refait l'expérience", "Il abandonne aussitôt la théorie", "Il nie l'existence des faits", "Il en conclut que les sens ne servent à rien"], answer: 0,
      explain: "Un détail fin peut avoir échappé." },
    { notion: "rationalisme-scientifique", q: "Quel exemple est annoncé pour le rationalisme scientifique ?",
      options: ["La matière noire", "Le morceau de cire", "Le vide de Pascal", "Le stylo qui tombe"], answer: 0,
      explain: "La masse manquante de l'univers." }
  ]);

  /* Explications de texte */
  add("qcm", [
    { notion: "inneisme", passage: "Il n'y a rien dans nos esprits qui ne soit naturel à l'esprit ou à la faculté qu'il a de penser.",
      src: "Descartes, Notae in programma", q: "Quelle est la thèse de ce texte ?",
      options: ["Les idées sont naturelles à l'esprit, non tirées des sens", "Toutes les idées viennent des sens, une à une", "L'esprit est d'abord une page blanche, vierge", "Penser est une faculté que l'on acquiert peu à peu"], answer: 0,
      explain: "C'est l'innéisme de Descartes." },
    { notion: "perception-interpretation", passage: "La sensation n'est ni douteuse, ni fausse, ni par conséquent vraie ; elle est actuelle toujours dès qu'on l'a.",
      src: "Alain, Éléments de philosophie", q: "Que veut dire Alain ?",
      options: ["La sensation constate : seul le jugement est vrai ou faux", "La sensation est toujours vraie, donc infaillible", "La sensation est toujours fausse, donc trompeuse", "La sensation est douteuse tant qu'on ne la contrôle pas"], answer: 0,
      explain: "Le vrai et le faux n'appartiennent qu'à l'interprétation." },
    { notion: "kant-sens", passage: "Les sens ne trompent pas. Cette proposition est le refus du reproche le plus lourd, mais aussi bien pesé, le plus vide qui soit fait aux sens. [...] Raison pour laquelle l'erreur est toujours à la charge du seul entendement.",
      src: "Kant, Anthropologie du point de vue pragmatique", q: "Selon ce texte, à qui revient l'erreur ?",
      options: ["À l'entendement qui juge, non aux sens", "Aux sens, qui jugent mal", "À la nature des choses", "À la mémoire"], answer: 0,
      explain: "Les sens ne jugent pas du tout." },
    { notion: "condillac", passage: "Toutes nos connaissances et toutes nos facultés viennent des sens.",
      src: "Condillac, Traité des sensations", q: "Quelle position ce texte défend-il ?",
      options: ["L'empirisme radical : tout vient des sens", "Le rationalisme : tout vient de la raison", "Le criticisme : les deux sont liés", "Le scepticisme : rien n'est connaissable"], answer: 0,
      explain: "Pas de seconde source, contrairement à Locke." },
    { notion: "locke", passage: "la perception des opérations de notre âme sur les idées qu'elle a reçues par les sens.",
      src: "Locke, Essai philosophique concernant l'entendement humain", q: "Quelle source de connaissance ce passage décrit-il ?",
      options: ["Une perception réfléchie : l'esprit prend conscience de ses opérations", "Une sensation produite par les choses extérieures", "Une idée innée de l'âme", "Une inspiration venue de l'extérieur"], answer: 0,
      explain: "C'est la seconde source, qui mêle sensation et raison." }
  ]);

  add("vf", [
    { notion: "science-question", s: "Pour passer de l'art à la science, on passe de faire réaliser le monde à le faire comprendre.", a: true, explain: "La science cherche à saisir et expliquer." },
    { notion: "rationalisme-empirisme", s: "Le rationalisme soutient que toute la connaissance provient exclusivement de l'expérience.", a: false, explain: "C'est l'empirisme ; le rationalisme la fait venir de la raison." },
    { notion: "experience", s: "L'expérience scientifique se fait au hasard, comme l'expérience quotidienne.", a: false, explain: "Elle est organisée, protocolisée, théorisée." },
    { notion: "deduction-induction", s: "Une induction conduit à une conclusion nécessaire.", a: false, explain: "Sa conclusion est seulement probable." },
    { notion: "inneisme", s: "Pour Descartes, la raison est également répartie chez tous les humains.", a: true, explain: "Début du Discours de la méthode." },
    { notion: "occasion", s: "Chez Descartes, l'expérience est la source des idées.", a: false, explain: "Elle n'est qu'une occasion, un facteur déclencheur." },
    { notion: "platon", s: "Pour Platon, savoir est l'occasion de se ressouvenir.", a: true, explain: "C'est la réminiscence." },
    { notion: "doute", s: "Le doute radical de Descartes vise à douter pour douter.", a: false, explain: "Il vise un socle fondateur commun." },
    { notion: "cire", s: "Pour Descartes, ce sont les sens qui permettent d'affirmer que la cire demeure la même.", a: false, explain: "C'est la raison qui établit le lien entre les deux états." },
    { notion: "perception-interpretation", s: "Pour Alain, la sensation peut être vraie ou fausse.", a: false, explain: "Elle n'est ni fausse ni par conséquent vraie." },
    { notion: "kant-sens", s: "Selon Kant, l'erreur est à la charge de l'entendement.", a: true, explain: "Seul l'entendement juge." },
    { notion: "descartes-maintient", s: "Descartes a abandonné sa position après les objections.", a: false, explain: "Il a maintenu sa position." },
    { notion: "locke", s: "Locke admet des idées innées.", a: false, explain: "Il s'oppose à l'innéité : l'esprit est une tablette vierge." },
    { notion: "condillac", s: "Condillac admet, comme Locke, une seconde source de connaissance.", a: false, explain: "Il la rejette : tout vient des sens." },
    { notion: "limite-empirisme", s: "Hume est un empiriste.", a: true, explain: "Il fait comprendre les limites intrinsèques de l'empirisme." },
    { notion: "criticisme", s: "Kant cherche à lier rationalisme et empirisme.", a: true, explain: "C'est la possibilité même des sciences." },
    { notion: "synth-apriori", s: "Les nombres existent dans la nature, indépendamment de la raison.", a: false, explain: "Ils sont produits par la seule raison." },
    { notion: "espace-temps", s: "Pour Kant, l'espace et le temps sont des formes a priori de la sensibilité.", a: true, explain: "Tout ce que l'on perçoit s'y inscrit." },
    { notion: "fait", s: "Tout fait naturel est déjà un fait scientifique.", a: false, explain: "Encore faut-il en faire une expérience scientifique." },
    { notion: "exp-rationnelle", s: "Il n'y a presque rien de plus rationnel qu'une expérience scientifique.", a: true, explain: "Elle est pensée et théorisée." },
    { notion: "invalider", s: "Pour l'empiriste scientifique, une expérience peut invalider une théorie.", a: true, explain: "Elle est assez cruciale pour la déclarer fausse." },
    { notion: "pascal-vide", s: "Pascal soutient, comme Aristote, que le vide n'existe pas.", a: false, explain: "Il comprend que le vide est possible." },
    { notion: "autorite", s: "L'expérience scientifique remet en cause le poids de l'argument d'autorité.", a: true, explain: "Aristote, Ptolémée, Platon ne suffisent plus." },
    { notion: "exemples-invalidation", s: "L'expérience du CERN a invalidé la théorie d'Einstein.", a: false, explain: "Les mesures étaient mauvaises : rien n'avait dépassé la lumière." },
    { notion: "rationalisme-scientifique", s: "Le rationalisme scientifique tient la théorie pour mauvaise dès que l'expérience échoue.", a: false, explain: "Il tient la théorie pour bonne et refait l'expérience." },
    { notion: "occasion", s: "Descartes nie que l'humain soit un être sensible.", a: false, explain: "Il sait qu'il l'est, mais réduit le rôle de l'expérience." },
    { notion: "cire", s: "La qualité première d'un corps est d'être une étendue dans l'espace.", a: true, explain: "Les qualités secondes (couleur, odeur) changent." },
    { notion: "locke", s: "La tabula rasa est une tablette de cire vierge.", a: true, explain: "Les sensations viennent y graver des sillons." },
    { notion: "synth-apriori", s: "Kant prend 7 + 5 = 12 pour exemple dans la Critique de la raison pure.", a: true, explain: "Un jugement synthétique a priori." },
    { notion: "pascal-vide", s: "Le baromètre a été inventé par Pascal.", a: false, explain: "Il est de Torricelli ; seule l'unité de pression porte le nom de Pascal." }
  ]);

  add("fill", [
    { notion: "inneisme", text: "Il n'y a rien dans nos esprits qui ne soit [[naturel]] à l'esprit ou à la [[faculté]] qu'il a de penser.", explain: "Descartes." },
    { notion: "occasion", text: "donner [[occasion]] à notre esprit, par la faculté [[naturelle]] qu'il en a, de les former en ce temps-là plutôt qu'en un autre.", explain: "Descartes." },
    { notion: "perception-interpretation", text: "La sensation n'est ni [[douteuse]], ni fausse, ni par conséquent [[vraie]] ; elle est [[actuelle]] toujours dès qu'on l'a.", explain: "Alain." },
    { notion: "kant-sens", text: "Les sens ne [[trompent]] pas. Raison pour laquelle l'erreur est toujours à la charge du seul [[entendement]].", explain: "Kant." },
    { notion: "locke", text: "la perception des [[opérations]] de notre âme sur les idées qu'elle a reçues par les [[sens]].", explain: "Locke." },
    { notion: "condillac", text: "Toutes nos [[connaissances]] et toutes nos [[facultés]] viennent des [[sens]].", explain: "Condillac." },
    { notion: "rationalisme-empirisme", plain: true, text: "Le [[rationalisme]] fait venir la connaissance de la raison ; l'[[empirisme]] la fait venir de l'expérience.", explain: "Théorie et expérience." },
    { notion: "deduction-induction", plain: true, text: "La [[déduction]] va du général au particulier ; l'[[induction]] va du particulier au général.", explain: "Nécessaire ou probable." },
    { notion: "experience", plain: true, text: "L'expérience scientifique est [[active]], organisée, [[protocolisée]] et théorisée.", explain: "Elle ne se fait pas au hasard." },
    { notion: "platon", plain: true, text: "L'art de Socrate, la [[maïeutique]], est l'art d'[[accoucher]] les esprits.", explain: "Platon est innéiste." },
    { notion: "cire", plain: true, text: "La [[qualité première]] d'un corps est d'être une [[étendue]] dans l'espace ; la couleur et l'odeur sont des qualités [[secondes]].", explain: "Le morceau de cire." },
    { notion: "criticisme", plain: true, text: "Un jugement [[analytique]] ne dit rien de plus que le concept ; un jugement [[synthétique]] apporte une connaissance liée à l'expérience.", explain: "Kant." },
    { notion: "espace-temps", plain: true, text: "L'[[espace]] et le [[temps]] sont les formes a priori de la [[sensibilité]].", explain: "Kant." },
    { notion: "rationalisme-scientifique", plain: true, text: "Le rationalisme scientifique tient la [[théorie]] pour bonne et met en cause l'[[expérience]].", explain: "On refait l'expérience." }
  ]);

  add("part", [
    { notion: "occasion", a: 1, quote: "Les idées sont déjà en nous : l'expérience n'est qu'une occasion.", explain: "Partie I, A : le rationalisme." },
    { notion: "doute", a: 1, quote: "Même un malin génie ne peut ôter la certitude de penser.", explain: "Partie I, A : le rationalisme." },
    { notion: "cire", a: 1, quote: "La même cire demeure : c'est la raison qui l'établit.", explain: "Partie I, A : le rationalisme." },
    { notion: "locke", a: 1, quote: "L'esprit est une tablette de cire vierge.", explain: "Partie I, B : l'empirisme." },
    { notion: "condillac", a: 1, quote: "Un aveugle de naissance ne peut se construire l'image d'un triangle.", explain: "Partie I, B : l'empirisme." },
    { notion: "synth-apriori", a: 1, quote: "Les mathématiques apportent du nouveau tout en étant pures.", explain: "Partie I, C : le criticisme." },
    { notion: "invalider", a: 2, quote: "Une expérience protocolisée peut invalider une théorie.", explain: "Partie II, B : l'empirisme scientifique." },
    { notion: "fait", a: 2, quote: "Le stylo qui tombe devient un fait scientifique quand on quantifie la force qu'il subit.", explain: "Partie II, A : le fait." },
    { notion: "autorite", a: 2, quote: "Depuis Aristote, on pensait que la nature n'aime pas le vide.", explain: "Partie II, B : l'empirisme scientifique." },
    { notion: "rationalisme-scientifique", a: 2, quote: "La théorie est bonne : c'est l'expérience qui n'a pas fonctionné.", explain: "Partie II, C : le rationalisme scientifique." }
  ]);

  add("order", [
    { part: 0, notion: "science-question", q: "Remettre dans l'ordre le fil de l'introduction.",
      items: ["De l'art, qui fait réaliser le monde, à la science, qui le fait comprendre", "Un nouveau chapitre : la connaissance scientifique", "La question : comment la science nous fait-elle connaître ?", "Deux réponses rivales : rationalisme et empirisme", "Une difficulté : l'expérience est-elle passive ou active ?"],
      explain: "Introduction du chapitre." },
    { part: 1, notion: "cire", q: "Remettre dans l'ordre l'exemple du morceau de cire.",
      items: ["Froid, le morceau de cire a une dureté, une couleur, une odeur", "Chauffé, il fond et ses qualités changent", "Les sens montrent deux états différents", "La raison établit que c'est la même cire", "Les qualités secondes changent ; l'étendue demeure"],
      explain: "Partie I, A." },
    { part: 1, notion: "perception-interpretation", q: "Reconstituer l'argument contre Descartes.",
      items: ["Descartes juge que les sens trompent", "L'information des sens n'est ni vraie ni fausse", "C'est le sujet qui interprète et qui juge", "L'erreur est donc à la charge de l'entendement"],
      explain: "Perception et interprétation, puis Kant." },
    { part: 1, notion: "limite-empirisme", q: "Remettre dans l'ordre le parcours qui mène à Kant.",
      items: ["Descartes : les idées sont innées", "Locke : la tablette vierge et deux sources", "Condillac : une seule source, la sensation", "Hume : les limites de l'empirisme", "Kant : lier rationalisme et empirisme"],
      explain: "Partie I : du rationalisme au criticisme." },
    { part: 1, notion: "criticisme", q: "Rétablir le raisonnement de Kant sur les sciences.",
      items: ["Si tous les jugements étaient analytiques, aucune connaissance nouvelle", "Si tous étaient synthétiques, l'expérience ne suffirait pas", "Question : des jugements synthétiques a priori sont-ils possibles ?", "Réponse : les mathématiques, pures et pourtant fécondes", "Conséquence : les sciences sont possibles"],
      explain: "Partie I, C." },
    { part: 2, notion: "fait", q: "Du fait naturel au fait scientifique : remettre dans l'ordre.",
      items: ["On observe un stylo qui tombe", "On quantifie la force qu'il subit", "On calcule la chute", "On explique la force gravitationnelle"],
      explain: "Partie II, A." },
    { part: 2, notion: "invalider", q: "Remettre dans l'ordre le raisonnement de l'empiriste scientifique.",
      items: ["On part d'une théorie jugée sérieuse", "On crée une expérience protocolisée qui correspond à ses attentes", "Le résultat ne correspond pas à la prévision", "On en conclut que la théorie est fausse"],
      explain: "Partie II, B." },
    { part: 2, notion: "pascal-vide", q: "Remettre dans l'ordre les expériences de Pascal.",
      items: ["L'eau ne monte pas aussi haut qu'on le veut", "Pascal en déduit que le vide existe", "L'expérience est réalisée au puy de Dôme", "Le mercure varie selon l'altitude", "L'air a un poids : la pression atmosphérique"],
      explain: "Partie II, B." }
  ]);

  add("match", [
    { part: 1, q: "Associer chaque auteur à son idée (partie I, A).",
      pairs: [
        { l: "Descartes", r: "L'expérience, simple occasion", n: "occasion" },
        { l: "Platon", r: "La réminiscence", n: "platon" },
        { l: "Socrate", r: "La maïeutique", n: "platon" },
        { l: "Alain", r: "La sensation, ni vraie ni fausse", n: "perception-interpretation" },
        { l: "Kant", r: "L'erreur est à la charge de l'entendement", n: "kant-sens" }
      ], explain: "Le rationalisme et ses critiques." },
    { part: 1, q: "Associer chaque auteur à sa thèse (parties I, B et C).",
      pairs: [
        { l: "Locke", r: "L'esprit, tablette de cire vierge", n: "locke" },
        { l: "Condillac", r: "Toutes nos connaissances viennent des sens", n: "condillac" },
        { l: "Hume", r: "Les limites de l'empirisme", n: "limite-empirisme" },
        { l: "Kant", r: "Lier rationalisme et empirisme", n: "criticisme" },
        { l: "Descartes", r: "L'innéisme", n: "inneisme" }
      ], explain: "De l'empirisme au criticisme." },
    { part: 1, q: "Associer chaque terme à sa définition.",
      pairs: [
        { l: "Qualités secondes", r: "Couleur, odeur, dureté : elles changent", n: "cire" },
        { l: "Qualité première", r: "L'étendue dans l'espace", n: "cire" },
        { l: "Tabula rasa", r: "Tablette de cire vierge", n: "locke" },
        { l: "Maïeutique", r: "L'art d'accoucher les esprits", n: "platon" },
        { l: "Innéisme", r: "Les idées sont déjà en nous", n: "inneisme" }
      ], explain: "Le vocabulaire de la partie I." },
    { part: 1, q: "Associer chaque notion de Kant à son sens.",
      pairs: [
        { l: "Jugement analytique", r: "Ne dit rien de plus que le concept", n: "criticisme" },
        { l: "Jugement synthétique", r: "Apporte une connaissance liée à l'expérience", n: "criticisme" },
        { l: "A priori", r: "Pur, indépendant de l'expérience", n: "synth-apriori" },
        { l: "Formes a priori de la sensibilité", r: "L'espace et le temps", n: "espace-temps" },
        { l: "7 + 5 = 12", r: "Un jugement synthétique a priori", n: "synth-apriori" }
      ], explain: "Le criticisme." },
    { part: 2, q: "Associer chaque nom à ce qu'il illustre (partie II).",
      pairs: [
        { l: "Pascal", r: "Le vide et la pression atmosphérique", n: "pascal-vide" },
        { l: "Torricelli", r: "Le baromètre", n: "pascal-vide" },
        { l: "Popper", r: "L'expérience peut invalider une théorie", n: "invalider" },
        { l: "Einstein", r: "Rien ne va plus vite que la lumière", n: "exemples-invalidation" },
        { l: "Harvey", r: "La circulation du sang", n: "exemples-invalidation" }
      ], explain: "L'empirisme scientifique et ses exemples." },
    { part: 0, q: "Associer chaque notion à sa définition (introduction).",
      pairs: [
        { l: "Rationalisme", r: "Toute la connaissance vient de la raison", n: "rationalisme-empirisme" },
        { l: "Empirisme", r: "Toute la connaissance vient de l'expérience", n: "rationalisme-empirisme" },
        { l: "Déduction", r: "Du général au particulier", n: "deduction-induction" },
        { l: "Induction", r: "Du particulier au général", n: "deduction-induction" },
        { l: "Expérience scientifique", r: "Active, protocolisée, théorisée", n: "experience" }
      ], explain: "Les repères de l'introduction." },
    { part: 2, q: "Associer chaque notion à son sens (partie II).",
      pairs: [
        { l: "Fait scientifique", r: "Fait dont on a fait une expérience scientifique", n: "fait" },
        { l: "Argument d'autorité", r: "Appel au poids d'Aristote, de Ptolémée, de Platon", n: "autorite" },
        { l: "Dogmatisme", r: "Attachement aux doctrines établies", n: "autorite" },
        { l: "Empirisme scientifique", r: "L'expérience peut invalider la théorie", n: "invalider" },
        { l: "Rationalisme scientifique", r: "La théorie est bonne, l'expérience est en cause", n: "rationalisme-scientifique" }
      ], explain: "Les repères de la partie II." }
  ]);

  add("sort", [
    { part: 0, q: "Déduction ou induction ? Classer chaque caractéristique.",
      buckets: ["Déduction", "Induction"],
      items: [
        { t: "Du général au particulier", b: 0, n: "deduction-induction" },
        { t: "Conclusion nécessaire", b: 0, n: "deduction-induction" },
        { t: "Calculer où la bille retombera, connaissant la loi", b: 0, n: "deduction-induction" },
        { t: "Du particulier au général", b: 1, n: "deduction-induction" },
        { t: "Conclusion probable", b: 1, n: "deduction-induction" },
        { t: "Remonter des lapsus et des rêves à l'inconscient (Freud)", b: 1, n: "deduction-induction" },
        { t: "Chercher pourquoi les objets tombent, à partir de chutes observées", b: 1, n: "deduction-induction" }
      ], explain: "Nécessaire ou probable." },
    { part: 1, q: "Rationalisme ou empirisme ? Classer chaque idée.",
      buckets: ["Rationalisme", "Empirisme"],
      items: [
        { t: "Les idées sont innées", b: 0, n: "inneisme" },
        { t: "L'expérience n'est qu'une simple occasion", b: 0, n: "occasion" },
        { t: "Savoir, c'est se ressouvenir (Platon)", b: 0, n: "platon" },
        { t: "Les sens sont trompeurs", b: 0, n: "descartes-maintient" },
        { t: "L'esprit est une tablette vierge", b: 1, n: "locke" },
        { t: "Toutes nos connaissances viennent des sens", b: 1, n: "condillac" },
        { t: "Un aveugle de naissance ne peut imaginer un triangle", b: 1, n: "condillac" },
        { t: "Les sensations gravent des sillons dans l'esprit", b: 1, n: "locke" }
      ], explain: "Deux manières de répondre à la question : par où connaît-on ?" },
    { part: 1, q: "Locke ou Condillac ? Classer chaque idée.",
      buckets: ["Locke", "Condillac"],
      items: [
        { t: "Deux sources de la connaissance", b: 0, n: "locke" },
        { t: "Une perception réfléchie qui mêle sensation et raison", b: 0, n: "locke" },
        { t: "La tablette de cire vierge", b: 0, n: "locke" },
        { t: "Une seule source : la sensation", b: 1, n: "condillac" },
        { t: "Un empirisme plus radical", b: 1, n: "condillac" },
        { t: "Le Traité des sensations", b: 1, n: "condillac" }
      ], explain: "Condillac supprime la seconde source." },
    { part: 1, q: "Qualité première ou qualité seconde ? Classer chaque exemple.",
      buckets: ["Qualité première", "Qualité seconde"],
      items: [
        { t: "L'étendue dans l'espace", b: 0, n: "cire" },
        { t: "Occuper de la place, quelle que soit la forme", b: 0, n: "cire" },
        { t: "L'odeur de la cire", b: 1, n: "cire" },
        { t: "La couleur de la cire", b: 1, n: "cire" },
        { t: "La dureté de la cire froide", b: 1, n: "cire" },
        { t: "La chaleur de la cire fondue", b: 1, n: "cire" }
      ], explain: "Les qualités secondes changent ; l'étendue demeure." },
    { part: 1, q: "Jugement analytique ou synthétique a priori ? Classer chaque exemple.",
      buckets: ["Analytique", "Synthétique a priori"],
      items: [
        { t: "L'homme est un bipède", b: 0, n: "criticisme" },
        { t: "L'eau liquide, ça mouille", b: 0, n: "criticisme" },
        { t: "7 + 5 = 12", b: 1, n: "synth-apriori" },
        { t: "Un calcul pur qui apprend pourtant quelque chose", b: 1, n: "synth-apriori" },
        { t: "La géométrie, qui part de figures n'existant pas en réalité", b: 1, n: "synth-apriori" }
      ], explain: "Les mathématiques apportent du nouveau tout en étant pures." },
    { part: 2, q: "Empirisme scientifique ou rationalisme scientifique ? Classer chaque idée.",
      buckets: ["Empirisme scientifique", "Rationalisme scientifique"],
      items: [
        { t: "Une expérience qui échoue invalide la théorie", b: 0, n: "invalider" },
        { t: "Défendu par Bacon et Popper", b: 0, n: "invalider" },
        { t: "Pascal établit que le vide existe, contre Aristote", b: 0, n: "pascal-vide" },
        { t: "La théorie est bonne, l'expérience n'a pas fonctionné", b: 1, n: "rationalisme-scientifique" },
        { t: "On refait l'expérience", b: 1, n: "rationalisme-scientifique" },
        { t: "La matière noire, masse manquante de l'univers", b: 1, n: "rationalisme-scientifique" }
      ], explain: "Deux manières de lire l'échec d'une expérience." },
    { part: 2, q: "Fait naturel ou fait scientifique ? Classer chaque situation.",
      buckets: ["Fait naturel", "Fait scientifique"],
      items: [
        { t: "Observer un stylo tomber", b: 0, n: "fait" },
        { t: "Les faits qui arrivent chronologiquement", b: 0, n: "fait" },
        { t: "Subir ses sens, sans emprise", b: 0, n: "experience" },
        { t: "Quantifier la force qui s'exerce sur le stylo", b: 1, n: "fait" },
        { t: "Expliquer la chute par la force gravitationnelle", b: 1, n: "fait" },
        { t: "L'événement historique dégagé par l'historien", b: 1, n: "fait" }
      ], explain: "Le fait devient scientifique par l'expérience qu'on en fait." }
  ]);

  add("schema", [
    { part: 0, layout: "tree", q: "Compléter l'arbre des deux manières de connaître.",
      root: "Connaître",
      branches: [
        [{ slot: "Le rationalisme", n: "rationalisme-empirisme" }, { t: "La raison, la théorie" }],
        [{ slot: "L'empirisme", n: "rationalisme-empirisme" }, { t: "L'expérience, les sens" }]
      ],
      distract: ["Le criticisme", "Le dogmatisme"],
      explain: "Rationalisme : raison ; empirisme : expérience." },
    { part: 1, layout: "tree", q: "Compléter l'arbre des deux sources de la connaissance chez Locke.",
      root: "La connaissance chez Locke",
      branches: [
        [{ slot: "Première source", n: "locke" }, { t: "La sensation produite par les choses extérieures" }],
        [{ slot: "Seconde source", n: "locke" }, { t: "La perception des opérations de l'âme sur les idées reçues" }]
      ],
      distract: ["Les idées innées", "La réminiscence"],
      explain: "La seconde source mêle sensation et raison." },
    { part: 1, layout: "flow", q: "Compléter le parcours du morceau de cire.",
      nodes: [
        { cap: "A", t: "Le morceau de cire froid a des qualités précises" },
        { cap: "A", slot: "Chauffé, il fond : ses qualités changent", n: "cire" },
        { cap: "B", slot: "Les sens montrent deux états différents", n: "cire" },
        { cap: "B", slot: "La raison établit que c'est la même cire", n: "cire" },
        { cap: "C", slot: "Les qualités secondes changent", n: "cire" },
        { cap: "C", t: "L'étendue dans l'espace demeure" }
      ],
      distract: ["Les sens suffisent à conclure", "La cire a changé de nature"],
      explain: "Seule la raison relie les deux états." },
    { part: 1, layout: "flow", q: "Compléter la critique de la position de Descartes.",
      nodes: [
        { cap: "A", t: "Descartes : les sens trompent" },
        { cap: "A", slot: "L'information des sens est ni vraie ni fausse", n: "perception-interpretation" },
        { cap: "B", slot: "Ce qui trompe, c'est l'interprétation", n: "perception-interpretation" },
        { cap: "B", slot: "Les sens ne jugent pas du tout", n: "kant-sens" },
        { cap: "C", slot: "L'erreur est à la charge de l'entendement", n: "kant-sens" },
        { cap: "C", t: "Descartes confond perception et interprétation" }
      ],
      distract: ["Les sens jugent toujours juste", "La perception est toujours fausse"],
      explain: "Alain et Kant." },
    { part: 1, layout: "flow", q: "Compléter le parcours du criticisme.",
      nodes: [
        { cap: "A", t: "Le rationalisme et l'empirisme ont des limites" },
        { cap: "A", slot: "Question : des jugements synthétiques a priori sont-ils possibles ?", n: "criticisme" },
        { cap: "B", slot: "Réponse : les mathématiques (7 + 5 = 12)", n: "synth-apriori" },
        { cap: "B", slot: "Les nombres n'existent pas dans la nature", n: "synth-apriori" },
        { cap: "C", slot: "L'espace et le temps : formes a priori de la sensibilité", n: "espace-temps" },
        { cap: "C", t: "Limite : l'espace-temps d'Einstein" }
      ],
      distract: ["Les nombres viennent des sens", "L'espace est une qualité seconde"],
      explain: "Kant lie rationalisme et empirisme." },
    { part: 2, layout: "tree", q: "Compléter l'arbre de l'expérience scientifique.",
      root: "L'expérience scientifique échoue",
      branches: [
        [{ slot: "Empirisme scientifique", n: "invalider" }, { t: "La théorie est invalidée" }],
        [{ slot: "Rationalisme scientifique", n: "rationalisme-scientifique" }, { t: "La théorie est bonne : on refait l'expérience" }]
      ],
      distract: ["Criticisme", "Innéisme"],
      explain: "Deux lectures d'un même échec." },
    { part: 2, layout: "flow", q: "Compléter le parcours de Pascal.",
      nodes: [
        { cap: "A", t: "Observations : l'eau ne monte pas aussi haut qu'on le veut" },
        { cap: "A", slot: "Pascal en déduit que le vide existe", n: "pascal-vide" },
        { cap: "B", slot: "Expérience du puy de Dôme à sa demande", n: "pascal-vide" },
        { cap: "B", slot: "L'air a un poids : la pression atmosphérique", n: "pascal-vide" },
        { cap: "C", slot: "Contre l'autorité d'Aristote", n: "autorite" },
        { cap: "C", t: "Une prudence nécessaire face à l'Inquisition" }
      ],
      distract: ["Le vide n'existe pas", "Le baromètre est de Pascal"],
      explain: "L'expérience remet en cause l'argument d'autorité." }
  ]);

  add("grid", [
    { part: 1, q: "Cocher ce que soutient chaque auteur, d'après le cours.",
      cols: ["Descartes", "Locke", "Condillac"],
      rows: [
        { t: "Les idées sont innées", a: [1, 0, 0], n: "inneisme" },
        { t: "Toute connaissance vient de la sensation", a: [0, 1, 1], n: "condillac" },
        { t: "Il existe une seconde source de connaissance", a: [0, 1, 0], n: "locke" },
        { t: "L'esprit est une tablette vierge", a: [0, 1, 0], n: "locke" },
        { t: "L'expérience n'est qu'une occasion", a: [1, 0, 0], n: "occasion" }
      ], explain: "Rationalisme et empirisme." },
    { part: 1, q: "Cocher ce que soutient chaque auteur, d'après le cours.",
      cols: ["Alain", "Kant", "Descartes"],
      rows: [
        { t: "Les sens ne jugent pas", a: [1, 1, 0], n: "kant-sens" },
        { t: "L'erreur est à la charge de l'entendement", a: [0, 1, 0], n: "kant-sens" },
        { t: "La sensation n'est ni vraie ni fausse", a: [1, 0, 0], n: "perception-interpretation" },
        { t: "Les sens sont trompeurs", a: [0, 0, 1], n: "descartes-maintient" },
        { t: "Le morceau de cire montre le rôle de la raison", a: [0, 0, 1], n: "cire" }
      ], explain: "Perception et interprétation." },
    { part: 1, q: "Cocher la position qui soutient chaque idée.",
      cols: ["Rationalisme", "Empirisme", "Criticisme"],
      rows: [
        { t: "Les idées sont innées", a: [1, 0, 0], n: "inneisme" },
        { t: "Toute connaissance vient des sens", a: [0, 1, 0], n: "rationalisme-empirisme" },
        { t: "Des jugements synthétiques a priori sont possibles", a: [0, 0, 1], n: "criticisme" },
        { t: "L'expérience est une simple occasion", a: [1, 0, 0], n: "occasion" },
        { t: "Les sciences supposent raison et expérience", a: [0, 0, 1], n: "criticisme" }
      ], explain: "Trois réponses à la question : par où connaît-on ?" },
    { part: 2, q: "Cocher ce que soutient chaque position scientifique.",
      cols: ["Empirisme scientifique", "Rationalisme scientifique"],
      rows: [
        { t: "L'expérience peut invalider la théorie", a: [1, 0], n: "invalider" },
        { t: "On refait l'expérience", a: [0, 1], n: "rationalisme-scientifique" },
        { t: "La théorie est tenue pour bonne", a: [0, 1], n: "rationalisme-scientifique" },
        { t: "Un résultat contraire à la prévision prouve que la théorie ne va pas", a: [1, 0], n: "invalider" },
        { t: "Défendu par Bacon et Popper", a: [1, 0], n: "invalider" }
      ], explain: "Deux lectures de l'échec d'une expérience." },
    { part: 0, q: "Cocher ce qui caractérise chaque expérience.",
      cols: ["Expérience passive", "Expérience scientifique"],
      rows: [
        { t: "Elle passe par les cinq sens", a: [1, 0], n: "experience" },
        { t: "Elle est protocolisée", a: [0, 1], n: "experience" },
        { t: "C'est une accumulation chaotique", a: [1, 0], n: "experience" },
        { t: "Elle est théorisée", a: [0, 1], n: "exp-rationnelle" },
        { t: "On n'a pas d'emprise sur elle", a: [1, 0], n: "experience" },
        { t: "Le scientifique choisit et organise", a: [0, 1], n: "experience" }
      ], explain: "Passive ou active." }
  ]);

  add("flash", [
    { notion: "science-question", f: "Que cherche la science, par différence avec l'art ?", b: "À faire comprendre, saisir et expliquer le monde, et non seulement à le faire réaliser." },
    { notion: "rationalisme-empirisme", f: "Que soutiennent le rationalisme et l'empirisme ?", b: "Rationalisme : tout vient de la raison, de la théorie. Empirisme : tout vient de l'expérience, par les sens." },
    { notion: "experience", f: "Quelle différence entre l'expérience passive et l'expérience scientifique ?", b: "La première passe par les sens, sans emprise ; la seconde est active, organisée, protocolisée, théorisée." },
    { notion: "deduction-induction", f: "Comment définir la déduction et l'induction ?", b: "Déduction : du général au particulier, conclusion nécessaire. Induction : du particulier au général, conclusion probable." },
    { notion: "inneisme", f: "Qu'est-ce que l'innéisme chez Descartes ?", b: "Les idées sont déjà en nous, naturelles à l'esprit : la raison, universelle, fait connaître." },
    { notion: "occasion", f: "Quel rôle Descartes donne-t-il à l'expérience ?", b: "Une simple occasion, un facteur déclencheur : elle éveille des idées déjà présentes." },
    { notion: "platon", f: "Que sont la réminiscence et la maïeutique ?", b: "Réminiscence : se ressouvenir. Maïeutique : l'art de Socrate d'accoucher les esprits." },
    { notion: "doute", f: "Pourquoi Descartes pratique-t-il le doute radical ?", b: "Pour trouver un socle fondateur commun : la pensée de son existence, « je pense, donc je suis »." },
    { notion: "cire", f: "Que montre le morceau de cire, et que sont les qualités premières et secondes ?", b: "Seule la raison établit que la cire demeure. Qualité première : l'étendue ; qualités secondes : couleur, odeur, dureté, qui changent." },
    { notion: "perception-interpretation", f: "Pourquoi Descartes confond-il perception et interprétation ?", b: "Les sens informent sans juger : ce qui peut être vrai ou faux, c'est l'interprétation du sujet (Alain)." },
    { notion: "kant-sens", f: "Que veut dire Kant par « les sens ne trompent pas » ?", b: "Les sens ne jugent pas du tout : l'erreur est toujours à la charge de l'entendement, la raison." },
    { notion: "descartes-maintient", f: "Pourquoi Descartes maintient-il que les sens trompent ?", b: "Sa formation scolaire lui avait appris des savoirs erronés par les sens ; après le doute, il ne reste que la raison. Mais sans les sens, rien ne marche." },
    { notion: "locke", f: "Quelles sont les deux sources de la connaissance chez Locke ?", b: "La sensation produite par les choses extérieures ; la perception des opérations de l'âme sur les idées reçues, perception réfléchie." },
    { notion: "condillac", f: "En quoi Condillac est-il plus radical que Locke ?", b: "Il rejette la seconde source : toutes les connaissances et facultés viennent des sens (l'aveugle de naissance)." },
    { notion: "limite-empirisme", f: "Quelle limite reconnaît-on à l'empirisme ?", b: "Même si tout venait des sens, la connaissance serait limitée et insuffisante (Hume)." },
    { notion: "criticisme", f: "Qu'est-ce que le criticisme de Kant ?", b: "Une position qui lie rationalisme et empirisme : elle suppose des jugements synthétiques a priori, condition des sciences." },
    { notion: "synth-apriori", f: "Pourquoi 7 + 5 = 12 est-il un jugement synthétique a priori ?", b: "Synthétique : il apprend quelque chose. A priori : pur, car les nombres n'existent pas dans la nature." },
    { notion: "espace-temps", f: "Que sont l'espace et le temps pour Kant, et quelle est la limite de cette thèse ?", b: "Les formes a priori de la sensibilité. Limite : pour Einstein, l'espace-temps forme un tout relatif." },
    { notion: "fait", f: "Qu'est-ce qui distingue le fait scientifique du fait naturel ?", b: "Le fait scientifique est celui dont on a fait une expérience : quantifié et expliqué (le stylo qui tombe)." },
    { notion: "exp-rationnelle", f: "Pourquoi l'expérience scientifique relève-t-elle de la raison ?", b: "Elle est organisée, protocolisée, pensée, théorisée : la théorie y est incluse." },
    { notion: "invalider", f: "Que soutient l'empirisme scientifique ?", b: "Une expérience protocolisée peut invalider une théorie qu'elle ne confirme pas (Bacon, Popper, Pascal)." },
    { notion: "pascal-vide", f: "Que démontrent les expériences de Pascal sur le vide ?", b: "Que le vide est possible et que l'air a un poids : la pression atmosphérique." },
    { notion: "autorite", f: "Pourquoi Pascal doit-il être prudent face aux Anciens ?", b: "Il contredit une doctrine d'Aristote liée à l'Église et à l'Inquisition ; il assure le contraire de ce qu'ils disaient sans les contredire." },
    { notion: "exemples-invalidation", f: "Quels exemples montrent l'expérience remettant en cause une théorie ?", b: "Le CERN et la vitesse de la lumière (mesures mauvaises) ; la circulation du sang vérifiée par des instruments de mesure." },
    { notion: "rationalisme-scientifique", f: "Que fait le rationalisme scientifique d'une expérience qui échoue ?", b: "Il tient la théorie pour bonne et refait l'expérience : un détail fin a pu échapper." },
    { notion: "cire", f: "Pourquoi les sens passent-ils pour trompeurs, d'après Descartes ?", b: "Parce qu'ils se laissent prendre par le changement : devant un nouvel état, ils concluent à une autre chose." },
    { notion: "locke", f: "Que représente la tabula rasa ?", b: "L'esprit de Locke : une tablette de cire vierge que les sensations gravent peu à peu." }
  ]);

  /* Sujets de dissertation */
  add("build", [
    { part: 1, ns: ["inneisme", "occasion", "cire", "kant-sens", "criticisme"], q: "La raison suffit-elle pour connaître ?",
      els: [
        { t: "Descartes : les idées sont innées, la raison est universelle", ok: true },
        { t: "Le morceau de cire : seule la raison établit que la cire demeure", ok: true },
        { t: "Mais l'expérience est nécessaire : sans les sens, rien ne marche", ok: true },
        { t: "Kant : sans jugements synthétiques a priori, pas de science", ok: true },
        { t: "Locke admet des idées innées", ok: false, why: "Locke les refuse : l'esprit est une tablette vierge." },
        { t: "Pascal et le vide, sans lien avec la raison", ok: false, why: "Hors sujet à ce stade du plan." },
        { t: "Les sens suffisent à connaître", ok: false, why: "C'est la thèse empiriste, que le sujet invite à discuter." }
      ],
      prob: "Si les idées sont en nous, l'expérience ne sert-elle à rien, ou la raison seule est-elle insuffisante pour connaître ?",
      plan: ["Oui : pour Descartes, les idées sont innées et l'expérience n'est qu'une occasion ; le morceau de cire le montre.", "Mais la raison ne suffit pas : sans les sens rien ne marche, et la critique de Descartes confond perception et interprétation.", "Kant lie les deux : des jugements synthétiques a priori (mathématiques) rendent les sciences possibles."],
      cit: "Il n'y a rien dans nos esprits qui ne soit naturel à l'esprit ou à la faculté qu'il a de penser." },
    { part: 1, ns: ["locke", "condillac", "limite-empirisme", "criticisme"], q: "L'expérience suffit-elle pour connaître ?",
      els: [
        { t: "Locke : l'esprit est une tablette vierge que les sensations gravent", ok: true },
        { t: "Condillac : toutes nos connaissances viennent des sens (l'aveugle de naissance)", ok: true },
        { t: "Hume : les limites intrinsèques de l'empirisme", ok: true },
        { t: "Kant : l'expérience ne suffit pas, des jugements a priori sont nécessaires", ok: true },
        { t: "Descartes : l'expérience est la source de toutes les idées", ok: false, why: "Pour lui, elle n'est qu'une occasion." },
        { t: "Le CERN et la vitesse de la lumière", ok: false, why: "Hors sujet ici : exemple de la partie II." },
        { t: "Les nombres existent dans la nature", ok: false, why: "Contraire au cours : ils sont produits par la raison." }
      ],
      prob: "Si toute connaissance vient des sens, comment expliquer les facultés qui permettent de connaître ?",
      plan: ["Oui, pour l'empirisme : Locke (tablette vierge) et Condillac (tout vient des sens) font de l'expérience l'unique source.", "Mais même si tout venait des sens, la connaissance serait limitée (Hume) ; Locke lui-même admet une seconde source mêlant raison.", "Kant en conclut qu'il faut lier expérience et raison : les mathématiques sont synthétiques et a priori."],
      cit: "Toutes nos connaissances et toutes nos facultés viennent des sens." },
    { part: 1, ns: ["cire", "perception-interpretation", "kant-sens", "descartes-maintient"], q: "Les sens nous trompent-ils ?",
      els: [
        { t: "Le morceau de cire : les sens montrent deux états et peuvent conclure à deux objets", ok: true },
        { t: "Mais la perception n'est ni vraie ni fausse : c'est l'interprétation qui l'est (Alain)", ok: true },
        { t: "Kant : les sens ne jugent pas, l'erreur est à la charge de l'entendement", ok: true },
        { t: "Descartes confond perception et interprétation, à partir de savoirs erronés", ok: true },
        { t: "Les sens jugent toujours avec justesse", ok: false, why: "Kant dit qu'ils ne jugent pas du tout." },
        { t: "Les nombres sont tirés de l'expérience", ok: false, why: "Hors sujet." },
        { t: "Le baromètre et le puy de Dôme", ok: false, why: "Exemple de la partie II." }
      ],
      prob: "Si les sens se laissent prendre par le changement, est-ce eux qui trompent, ou le jugement que l'on porte sur ce qu'ils donnent ?",
      plan: ["Les sens semblent trompeurs : devant le changement d'état de la cire, ils concluent à deux objets (Descartes).", "Mais ils ne jugent pas : la perception n'est ni vraie ni fausse (Alain) ; c'est l'interprétation qui l'est.", "L'erreur est à la charge de l'entendement (Kant) : il faut se méfier du jugement, non des sens."],
      cit: "Les sens ne trompent pas." },
    { part: 1, ns: ["inneisme", "platon", "synth-apriori", "espace-temps"], q: "Peut-on connaître sans l'expérience ?",
      els: [
        { t: "Descartes et Platon : les idées sont déjà en nous, savoir est se ressouvenir", ok: true },
        { t: "Les mathématiques : des jugements a priori qui apportent du nouveau (7 + 5 = 12)", ok: true },
        { t: "Les nombres et les cercles parfaits n'existent pas dans la nature", ok: true },
        { t: "L'espace et le temps : formes a priori de la sensibilité, donc condition de toute perception", ok: true },
        { t: "Locke : l'esprit est vierge, tout vient de la sensation", ok: false, why: "C'est la thèse empiriste : elle sert l'objection, pas la réponse positive." },
        { t: "Le stylo qui tombe", ok: false, why: "Exemple de la partie II." },
        { t: "Les sens sont infaillibles", ok: false, why: "Contraire au cours." }
      ],
      prob: "Si les idées et les nombres ne viennent pas de l'expérience, que lui doit-on encore pour connaître ?",
      plan: ["Oui, pour le rationalisme : les idées sont innées, l'expérience n'est qu'une occasion (Descartes, Platon).", "Les mathématiques le confirment : elles sont a priori, pures, et pourtant apprennent du nouveau.", "Mais tout ce que l'on perçoit s'inscrit dans l'espace et le temps : la connaissance ne se passe pas des sens."],
      cit: "donner occasion à notre esprit, par la faculté naturelle qu'il en a, de les former en ce temps-là plutôt qu'en un autre." },
    { part: 2, ns: ["invalider", "pascal-vide", "exemples-invalidation", "rationalisme-scientifique"], q: "L'expérience scientifique peut-elle réfuter une théorie ?",
      els: [
        { t: "Oui : si le résultat ne correspond pas à la prévision, la théorie ne va pas (Bacon, Popper)", ok: true },
        { t: "Pascal : l'expérience établit que le vide existe, contre Aristote", ok: true },
        { t: "La circulation du sang, vérifiée avec des instruments de mesure", ok: true },
        { t: "Mais le rationalisme scientifique : la théorie est bonne, on refait l'expérience (CERN)", ok: true },
        { t: "Une expérience menée au hasard réfute n'importe quelle théorie", ok: false, why: "L'expérience scientifique est organisée et protocolisée." },
        { t: "Les formes a priori de la sensibilité", ok: false, why: "Argument de la partie I." },
        { t: "La théorie d'Einstein a été invalidée par le CERN", ok: false, why: "Les mesures étaient mauvaises." }
      ],
      prob: "Si une expérience peut aussi être fausse, un résultat contraire suffit-il à condamner une théorie ?",
      plan: ["Oui : l'expérience, organisée et protocolisée, peut invalider la théorie (Pascal contre Aristote, le sang).", "Mais l'expérience peut elle-même être mauvaise : le CERN montre qu'on refait la mesure.", "La théorie est incluse dans l'expérience : réfuter suppose déjà de la raison."] },
    { part: 1, ns: ["perception-interpretation", "kant-sens", "fait", "exp-rationnelle"], q: "Observer, est-ce déjà interpréter ?",
      els: [
        { t: "La perception est ni vraie ni fausse : c'est le sujet qui juge (Alain)", ok: true },
        { t: "Le radiologue peut mal interpréter la radio : les yeux ne font que saisir", ok: true },
        { t: "Le stylo qui tombe n'est un fait scientifique que par l'expérience qu'on en fait", ok: true },
        { t: "L'hypothèse vient-elle de l'observation, ou la théorie est-elle première ?", ok: true },
        { t: "Les sens jugent toujours juste", ok: false, why: "Les sens ne jugent pas du tout." },
        { t: "Platon et la maïeutique", ok: false, why: "Hors sujet." },
        { t: "Il n'y a pas de différence entre observer et expérimenter", ok: false, why: "L'expérience scientifique est active et protocolisée." }
      ],
      prob: "Si percevoir ne juge de rien, où commence l'interprétation, et la science peut-elle observer sans théorie ?",
      plan: ["Percevoir, c'est d'abord recevoir : la sensation n'est ni vraie ni fausse (Alain), les sens ne jugent pas (Kant).", "Observer, c'est déjà interpréter : le fait naturel ne devient fait scientifique que par l'expérience qu'on en fait.", "La théorie est incluse dans l'expérience : la raison guide le regard du savant."],
      cit: "La sensation n'est ni douteuse, ni fausse, ni par conséquent vraie ; elle est actuelle toujours dès qu'on l'a." },
    { part: 1, ns: ["rationalisme-empirisme", "criticisme", "exp-rationnelle", "rationalisme-scientifique"], q: "Faut-il opposer théorie et expérience ?",
      els: [
        { t: "Rationalisme et empirisme : deux moyens rivaux de connaître", ok: true },
        { t: "Kant les lie : jugements synthétiques a priori, condition des sciences", ok: true },
        { t: "L'expérience scientifique est active, théorisée : la théorie y est incluse", ok: true },
        { t: "Rationalisme et empirisme scientifiques : deux lectures de l'échec d'une expérience", ok: true },
        { t: "La théorie se passe de toute expérience", ok: false, why: "Même le rationalisme scientifique refait l'expérience." },
        { t: "Le doute de Descartes appliqué aux sens", ok: false, why: "Argument secondaire pour ce sujet." },
        { t: "L'expérience n'a aucun rapport avec la raison", ok: false, why: "Elle est organisée, pensée, théorisée." }
      ],
      prob: "Si théorie et expérience se présentent comme rivales, ne se supposent-elles pas l'une l'autre ?",
      plan: ["Elles semblent rivales : rationalisme (la raison) contre empirisme (les sens).", "Kant montre qu'elles se complètent : l'expérience ne suffit pas pour connaître, et des jugements purement analytiques n'apprennent rien.", "En science, la théorie est incluse dans l'expérience, qui peut la confirmer ou l'invalider ; on peut même refaire l'expérience au nom de la théorie."],
      cit: "la perception des opérations de notre âme sur les idées qu'elle a reçues par les sens." },
    { part: 1, ns: ["synth-apriori", "criticisme", "espace-temps", "inneisme"], q: "Les mathématiques sont-elles tirées de l'expérience ?",
      els: [
        { t: "Les nombres n'existent pas dans la nature : ils sont produits par la raison", ok: true },
        { t: "Un cercle parfait n'existe pas dans la nature", ok: true },
        { t: "Apprendre à compter est pourtant un apprentissage : 7 + 5 = 12 est synthétique", ok: true },
        { t: "La géométrie part de figures qui n'existent pas pour expliquer la réalité", ok: true },
        { t: "Condillac : toutes nos connaissances viennent des sens", ok: false, why: "C'est la thèse que le cours oppose à Kant." },
        { t: "La circulation du sang", ok: false, why: "Hors sujet." },
        { t: "Les mathématiques sont des jugements analytiques", ok: false, why: "Elles apportent du nouveau : elles sont synthétiques." }
      ],
      prob: "Si les nombres n'existent pas dans la nature, d'où vient le pouvoir des mathématiques de dire la réalité ?",
      plan: ["Non : nombres, symboles et cercles parfaits n'existent pas dans la nature, ils sont produits par la raison.", "Mais on apprend à compter : le résultat est nouveau, donc synthétique (7 + 5 = 12).", "D'où le jugement synthétique a priori de Kant : pur et pourtant fécond, il rend les sciences possibles."],
      cit: "Il n'y a rien dans nos esprits qui ne soit naturel à l'esprit ou à la faculté qu'il a de penser." },
    { part: 2, ns: ["autorite", "pascal-vide", "invalider", "exp-rationnelle"], q: "Une connaissance scientifique peut-elle se passer de toute autorité ?",
      els: [
        { t: "Pascal : l'expérience établit que le vide existe, contre Aristote", ok: true },
        { t: "L'expérience scientifique remet en cause le poids de l'argument d'autorité", ok: true },
        { t: "Mais Pascal doit rester prudent face à l'Église et à l'Inquisition", ok: true },
        { t: "L'expérience est organisée, protocolisée : la raison remplace l'autorité", ok: true },
        { t: "Aristote a démontré expérimentalement que la nature n'aime pas le vide", ok: false, why: "C'est une doctrine reçue, non une expérience." },
        { t: "L'innéisme de Descartes", ok: false, why: "Hors sujet." },
        { t: "Les sens ne trompent jamais", ok: false, why: "Argument de la partie I." }
      ],
      prob: "Si l'expérience peut renverser les plus grands noms, la science repose-t-elle encore sur une autorité, même celle de la raison ?",
      plan: ["Longtemps, l'autorité d'Aristote, de Ptolémée, de Platon faisait loi : la nature n'aime pas le vide.", "L'expérience de Pascal remet en cause l'argument d'autorité, mais exige de la prudence face à l'Inquisition.", "La science s'appuie alors sur l'expérience protocolisée et sur la raison, sans se passer des savoirs transmis."] }
  ]);

  /* ---------------- RÉGLAGES ---------------- */
  const unit = { one: "partie", many: "parties", fem: true };
  const exam = { kind: "évaluation de philosophie", format: "une dissertation ou une explication de texte" };
  const plan = {
    defaultRead: [],
    priority: [1, 2],
    essOrder: [1, 2],
    fullOrder: [1, 2],
    why: {
      1: "Rationalisme (Descartes), empirisme (Locke, Condillac), criticisme (Kant) : la base de tout sujet sur la raison et l'expérience.",
      2: "Le fait scientifique, l'expérience active, l'empirisme scientifique (Pascal, Popper) et l'ouverture du rationalisme scientifique : les exemples de la science en acte."
    }
  };
  const overview = {
    title: "La science en deux questions",
    intro: "Comment la science nous fait-elle connaître ? Le cours répond en deux temps : par où connaît-on (raison, expérience, ou les deux), puis comment s'élabore la connaissance scientifique, entre expérience active, théorie et vérification.",
    boxes: [
      { t: "Le fil rouge", b: "On ne connaît ni par la raison seule (Descartes), ni par les sens seuls (Locke, Condillac, Hume) : Kant les lie. En science, l'expérience est active, théorisée, et peut confirmer ou invalider une théorie." },
      { t: "Le piège numéro un", b: "Faire dire aux sens qu'ils trompent : ils ne jugent pas, seul le jugement se trompe. Et confondre le fait naturel et le fait scientifique." }
    ]
  };
  const tips = [
    "Un auteur et un exemple du cours par argument : la cire, la tablette vierge, 7 + 5 = 12, le stylo qui tombe, Pascal et le vide…",
    "Distinguer rationalisme et empirisme, perception et interprétation, analytique et synthétique, fait naturel et fait scientifique.",
    "Sujet sur les sens : la cire, puis Alain et Kant (les sens ne jugent pas), puis la nécessité des sens (sans eux, rien ne marche).",
    "Sujet sur l'expérience scientifique : confirmer, invalider (Pascal, Popper), puis le rationalisme scientifique (on refait l'expérience).",
    "Finir sur une nuance : théorie et expérience se supposent l'une l'autre."
  ];

  /* ---------------- REPÈRES DE LECTURE ---------------- */
  const authors = ["René Descartes", "Descartes", "Platon", "Socrate", "Alain", "Emmanuel Kant", "Kant", "John Locke", "Locke", "Condillac", "David Hume", "Hume", "Francis Bacon", "Bacon", "Karl Popper", "Popper", "Blaise Pascal", "Pascal", "Aristote", "Ptolémée", "Albert Einstein", "Einstein", "Torricelli", "Harvey", "Newton", "Freud", "Giordano Bruno", "Galilée"];
  const works = ["Méditations métaphysiques", "Discours de la méthode", "Notae in programma", "Éléments de philosophie", "Anthropologie du point de vue pragmatique", "Essai philosophique concernant l'entendement humain", "Traité des sensations", "Critique de la raison pure", "Traité du vide"];

  /* ---------------- KIT DE CITATIONS ----------------
     Quatre citations du cours, choisies pour s'adapter à presque tous les sujets sur la connaissance.
     L'ordre est celui du fil : avec 2, 3 ou 4 citations, on garde les premières.
     Les ponts relient chaque citation à la suivante ({B} = auteur de la suivante). */
  const kit = {
    quotes: [
      { id: "condillac", t: "Toutes nos connaissances et toutes nos facultés viennent des sens.", who: "Condillac", a: "Condillac, Traité des sensations", n: "condillac",
        short: "Condillac : « tout vient des sens »", role: "l'expérience seule",
        sens: "Sans aucun sens, on n'aurait pas les facultés que l'on a : toute la connaissance vient de la sensation.",
        memo: "L'aveugle de naissance qui ne sait pas ce qu'est un triangle.",
        pivot: "Dès qu'un sujet demande si l'expérience suffit pour connaître, elle donne la thèse empiriste la plus radicale.",
        usages: [
          { th: "la science", t: "L'observation et la mesure sont le point de départ de toute science." },
          { th: "la vérité", t: "Ce que l'on tient pour vrai repose d'abord sur ce que l'on perçoit." },
          { th: "la raison", t: "La raison elle-même serait le fruit de la sensation : l'innéisme est mis en cause." },
          { th: "l'art", t: "L'art passe par les sens : il n'y a pas d'œuvre sans sensation." },
          { th: "le langage", t: "Les mots eux-mêmes s'apprennent par les sens." },
          { th: "la nature", t: "Notre connaissance de la nature passe par l'expérience sensible." }
        ] },
      { id: "descartes", t: "Il n'y a rien dans nos esprits qui ne soit naturel à l'esprit ou à la faculté qu'il a de penser.", who: "Descartes", a: "Descartes, Notae in programma", n: "inneisme",
        short: "Descartes : « rien qui ne soit naturel à l'esprit »", role: "la raison seule",
        sens: "Les idées sont déjà en nous : l'expérience n'est qu'une occasion de les former.",
        memo: "Une graine déjà dans l'esprit, que l'expérience fait seulement germer.",
        pivot: "Dès qu'un sujet demande ce que l'expérience apporte à la connaissance, elle fournit la thèse rationaliste.",
        usages: [
          { th: "la raison", t: "La raison est naturelle et universelle : tous les humains ont la même faculté de penser." },
          { th: "la science", t: "La connaissance scientifique s'appuie sur des principes de la raison." },
          { th: "la vérité", t: "La vérité se découvre par la raison, non par les sens." },
          { th: "la conscience", t: "Se connaître, c'est découvrir ce que l'on porte en soi." },
          { th: "le langage", t: "La faculté de penser précède les langues particulières." },
          { th: "la nature", t: "La nature humaine est dotée d'une raison commune." }
        ] },
      { id: "alain", t: "La sensation n'est ni douteuse, ni fausse, ni par conséquent vraie ; elle est actuelle toujours dès qu'on l'a.", who: "Alain", a: "Alain, Éléments de philosophie", n: "perception-interpretation",
        short: "Alain : « la sensation n'est ni fausse ni vraie »", role: "percevoir n'est pas juger",
        sens: "Une perception constate : c'est l'interprétation que l'on en fait qui peut être vraie ou fausse.",
        memo: "Le Soleil qui semble tourner : l'impression est là, l'erreur vient de l'interprétation.",
        pivot: "Dès qu'un sujet demande si les sens trompent, ou si observer c'est interpréter, elle déplace l'erreur vers le jugement.",
        usages: [
          { th: "la science", t: "Un fait scientifique suppose une interprétation, non la seule observation." },
          { th: "la vérité", t: "Le vrai et le faux n'appartiennent qu'au jugement, pas à la sensation." },
          { th: "la conscience", t: "Sentir n'est pas encore juger : la conscience interprète ce qu'elle éprouve." },
          { th: "l'art", t: "L'œuvre fait apercevoir ; le regard interprète ensuite." },
          { th: "la raison", t: "C'est à la raison de juger ce que les sens donnent." },
          { th: "le langage", t: "Dire ce que l'on perçoit, c'est déjà l'interpréter." }
        ] },
      { id: "kant", t: "Les sens ne trompent pas.", who: "Kant", a: "Kant, Anthropologie du point de vue pragmatique", n: "kant-sens",
        short: "Kant : « les sens ne trompent pas »", role: "l'erreur est dans le jugement",
        sens: "Les sens ne jugent pas du tout : l'erreur est toujours à la charge de l'entendement, la raison qui juge.",
        memo: "Un témoin qui raconte ce qu'il voit n'a pas tort : c'est celui qui conclut qui peut se tromper.",
        pivot: "Dès qu'un sujet reproche aux sens de nous tromper, elle montre que la responsabilité de l'erreur revient au jugement.",
        usages: [
          { th: "la vérité", t: "On ne se trompe pas en percevant mais en jugeant : c'est au jugement de rechercher la vérité." },
          { th: "la science", t: "Une expérience scientifique se garde des erreurs d'interprétation par un protocole." },
          { th: "la raison", t: "La raison est à la fois ce qui juge et ce qui peut se tromper." },
          { th: "la conscience", t: "Ce que l'on ressent n'est pas faux : c'est l'interprétation de soi qui peut l'être." },
          { th: "la liberté", t: "Juger est un acte : on en est responsable." },
          { th: "la nature", t: "La nature ne ment pas ; c'est notre lecture d'elle qui se trompe." }
        ] }
    ],
    bridges: [
      "Mais si tout venait des sens, d'où viendraient nos idées ? Pour {B}, elles sont naturelles à l'esprit.",
      "Si l'on se méfie des sens, encore faut-il savoir ce qu'ils livrent : pour {B}, la sensation n'est ni fausse ni vraie.",
      "Si la sensation n'est ni vraie ni fausse, qui se trompe ? {B} répond : le jugement, non les sens."
    ]
  };

  return { unit, exam, plan, overview, tips, parts, course, notions, exercises, authors, works, kit };
})());
