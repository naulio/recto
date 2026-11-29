/* Recto · Atelier « Plan détaillé » : méthode, sujets, plans modèles et cartes de jeu.
   Écriture impersonnelle. Citations recopiées mot pour mot des textes (vérifiées par tests/atelier.js).
   Les essais sur Hugo reprennent les sujets du dossier (contenus/hlp/hlp.js) et leurs corrigés (contenus/bac). */
window.RECTO_PLANS = {
  version: 1,

  /* Ce qui s'affiche à l'arrivée : l'ensemble de sujets ouvert par défaut */
  defaut: "hugo",

  /* Les ensembles mis en avant. « textes » (tous les textes étudiés) et « philo » s'ajoutent tout seuls.
     Pour une autre classe : ajouter un ensemble (dossier d'essai et textes) puis ses sujets ci-dessous. */
  ensembles: [
    { id: "hugo", label: "Victor Hugo", dossier: "hugo-poesie", textes: ["hugo-chaque-enfant", "hugo-contemplations"] }
  ],

  /* =========================================================
     La méthode, une idée par page
     ========================================================= */
  methode: [
    { id: "quoi", t: "Un plan détaillé, c'est quoi ?",
      lead: "Toute la copie en miniature : il doit suffire de le suivre pour rédiger.",
      blocs: [
        { h: "Ce qu'il contient", ul: ["Une introduction préparée : accroche, présentation, problématique, annonce.", "Deux ou trois parties, chacune avec un titre qui est une idée.", "Dans chaque partie, deux ou trois sous-parties : une idée, une référence précise, son analyse.", "Les transitions et la réponse finale."] },
        { h: "Ce qu'il n'est pas", ul: ["Une liste de citations sans idées.", "Un résumé du texte ou du cours.", "Un « oui » puis un « non » sans dépassement."] }
      ],
      retenir: "Si une sous-partie n'a pas de référence précise, elle n'est pas encore détaillée." },
    { id: "exercices", t: "Interprétation ou essai ?",
      lead: "Deux exercices, deux appuis différents.",
      blocs: [
        { h: "Question d'interprétation", ul: ["Elle porte sur un texte : la réponse se trouve dans ce texte.", "Chaque idée s'appuie sur des citations courtes et expliquées.", "Les mouvements et les procédés comptent."] },
        { h: "Essai", ul: ["Une question générale : la réponse est une réflexion personnelle.", "Les appuis : les textes étudiés, les œuvres, la culture littéraire et philosophique.", "On part des textes, puis on élargit."] }
      ],
      retenir: "Interprétation : le texte d'abord. Essai : la question d'abord." },
    { id: "sujet", t: "Lire le sujet",
      lead: "Chaque mot compte : le problème est souvent caché dans l'un d'eux.",
      blocs: [
        { h: "Trois gestes", ul: ["Définir les mots importants, y compris le verbe (peut, faut, suffit).", "Repérer ce que la question suppose déjà.", "Dire la question autrement, en une phrase."] },
        { h: "Exemple · « L'école peut-elle rendre les hommes meilleurs ? »", ul: ["L'école : des maîtres, des savoirs, des règles.", "Peut-elle : en est-elle capable, et à quelle condition ?", "Rendre meilleurs : plus justes et honnêtes, pas seulement plus savants."] }
      ],
      retenir: "Définir « meilleurs » change toute la copie : savoir n'est pas forcément être bon." },
    { id: "problematique", t: "La problématique",
      lead: "Une question qui oppose deux réponses sérieuses.",
      blocs: [
        { h: "Une bonne problématique", ul: ["Fait voir une tension : deux réponses possibles qui se heurtent.", "Appelle un plan qui avance.", "Reste dans le sujet, avec ses mots ou leurs définitions."] },
        { h: "À éviter", ul: ["Recopier le sujet.", "Élargir à tout le thème : qu'est-ce que l'éducation ?", "Poser une question à réponse évidente."] }
      ],
      exemple: "Si instruire, c'est éclairer l'esprit, cela suffit-il à rendre l'homme bon, ou faut-il autre chose que le savoir ?",
      retenir: "Une forme sûre : si…, cela suffit-il à…, ou faut-il… ?" },
    { id: "plan", t: "Construire les parties",
      lead: "Chaque partie fait avancer la réponse.",
      blocs: [
        { h: "Pour l'essai", ul: ["I. La réponse la plus évidente, prise au sérieux.", "II. Ses limites, ses objections.", "III. Un dépassement : à quelle condition, de quelle manière."] },
        { h: "Pour l'interprétation", ul: ["Deux ou trois axes qui répondent tous à la question.", "Du plus visible au plus profond.", "Chaque axe suit des passages précis du texte."] },
        { h: "Les titres", ul: ["Une phrase avec une idée : « L'ignorance mène au crime ».", "Pas un thème : « L'école » ne dit rien."] }
      ],
      retenir: "Lire les titres à la suite : ils doivent former un raisonnement." },
    { id: "souspartie", t: "La sous-partie : I.D.E.A.",
      lead: "Idée, document, explication, ancrage : l'unité de base de la copie.",
      blocs: [
        { h: "Les quatre temps", ul: ["Idée : l'affirmation, en une phrase.", "Document : une citation courte et exacte, ou un exemple précis.", "Explication : ce que montrent les mots, l'image, le procédé.", "Ancrage : le retour à la question."] },
        { h: "Exemple avec Hugo", ul: ["Idée : apprendre à lire, c'est déjà se moraliser.", "Document : l'alphabet « Contient sous chaque lettre une vertu ».", "Explication : la vertu est comme logée dans la lettre ; le savoir n'est jamais neutre.", "Ancrage : l'école peut donc rendre meilleur, en formant le cœur."] }
      ],
      retenir: "Une citation sans explication ne prouve rien." },
    { id: "citer", t: "Citer sans se tromper",
      lead: "Courte, exacte, insérée dans la phrase.",
      blocs: [
        { h: "La forme", ul: ["Guillemets français, quelques mots suffisent souvent.", "Une barre « / » entre deux vers cités à la suite.", "Une coupure se signale par […].", "Le numéro du vers ou le titre situe la citation."] },
        { h: "Les pièges", ul: ["« Ouvrir une école, c'est fermer une prison » n'est pas de Hugo.", "Une citation de mémoire incertaine vaut moins qu'un exemple bien décrit.", "Ne pas prêter à un auteur les mots d'un autre."] }
      ],
      retenir: "Mieux vaut quatre mots exacts que deux vers approximatifs." },
    { id: "transition", t: "Les transitions",
      lead: "Le bilan d'une partie, sa limite, la question suivante.",
      blocs: [
        { h: "En deux phrases", ul: ["La première ferme : ce que la partie a montré.", "La seconde ouvre : ce qu'elle laisse de côté."] }
      ],
      exemple: "L'école peut donc arracher à la nuit de l'ignorance. Mais savoir lire suffit-il à devenir honnête ?",
      retenir: "Sans transition, deux parties restent deux listes." },
    { id: "intro", t: "L'introduction",
      lead: "Quatre gestes, dans cet ordre.",
      blocs: [
        { h: "Essai", ul: ["Accroche : une citation ou un exemple qui fait voir le problème.", "Définition des mots du sujet.", "Problématique.", "Annonce du plan."] },
        { h: "Interprétation", ul: ["Situer le texte : auteur, titre, recueil, date.", "Reformuler la question.", "Annoncer la réponse en deux ou trois temps."] }
      ],
      retenir: "L'introduction se rédige au brouillon : elle engage tout le reste." },
    { id: "conclusion", t: "La conclusion",
      lead: "Répondre, enfin, nettement.",
      blocs: [
        { h: "Ce qu'elle contient", ul: ["La réponse à la problématique, sans hésiter.", "Le chemin parcouru, en une ou deux phrases.", "Éventuellement une ouverture vers un autre texte."] },
        { h: "À éviter", ul: ["Une idée nouvelle qui aurait mérité une partie.", "Une fin qui hésite : il y a du pour et du contre."] }
      ],
      retenir: "La première phrase de la conclusion répond à la question." },
    { id: "temps", t: "Gérer le temps",
      lead: "Un plan détaillé se construit en quarante minutes environ.",
      blocs: [
        { h: "Essai", ul: ["10 min : analyser la question.", "15 min : chercher les références.", "15 min : construire le plan."] },
        { h: "Interprétation", ul: ["10 min : comprendre la question.", "20 min : repérer les passages.", "15 min : construire la réponse."] },
        { h: "La copie rédigée", ul: ["Environ 1 h 45 par exercice le jour de l'épreuve de 4 h."] }
      ],
      retenir: "S'entraîner au plan seul, souvent, puis à la rédaction complète." },
    { id: "veille", t: "La veille",
      lead: "Ne plus rien apprendre de neuf : s'exercer et vérifier.",
      blocs: [
        { h: "Dans l'ordre", ul: ["Relire les deux poèmes et leurs mouvements.", "Réciter les citations à voix haute.", "Monter deux ou trois plans en vitesse, sur des sujets différents.", "Rédiger entièrement une introduction et une sous-partie.", "Comparer au corrigé, noter ce qui manque.", "Dormir."] }
      ],
      retenir: "Trois plans faits valent mieux que dix plans relus." }
  ],

  /* =========================================================
     Sujets d'essai sur Hugo : mots du sujet, cartes du jeu « Monter le plan »
     (sujet, problématique, plan et corrigé viennent du dossier et des corrigés du bac)
     ========================================================= */
  essais: {
    "E-hugo-poesie-1": {
      mots: [["L'école", "L'instruction donnée par des maîtres : un lieu, des savoirs, des règles."], ["Peut-elle", "En est-elle capable ? À coup sûr, ou à certaines conditions ?"], ["Rendre meilleurs", "Plus justes, plus honnêtes, et pas seulement plus savants."]],
      pieges: [["Faut-il aller à l'école ?", "La question n'est pas l'utilité de l'école, mais si elle rend meilleur."], ["Victor Hugo aimait-il l'école ?", "L'essai interroge une idée ; Hugo sert d'appui."]],
      cartes: [["Au bagne, la plupart des voleurs ne sont jamais allés à l'école.", "L'alphabet « Contient sous chaque lettre une vertu » : instruire, c'est moraliser."], ["Les Misérables : Valjean apprend à lire, mais sa haine grandit.", "L'école peut abrutir ou humilier, chez Balzac et Flaubert."], ["« En les faisant aimer, qu'on les fera comprendre. »", "Camus : un maître juge ses élèves « dignes de découvrir le monde »."]],
      faux: [["« Ouvrir une école, c'est fermer une prison », écrit Hugo.", "Cette formule n'est pas de Hugo."], ["Les Contemplations paraissent en 1856.", "Une date n'est pas un argument."], ["Pour Rousseau, l'instruction rend toujours meilleur.", "Rousseau voit dans la perfectibilité la source des vices comme des vertus."]]
    },
    "E-hugo-poesie-2": {
      mots: [["Faire aimer", "Éveiller le désir, le goût de ce qu'on apprend."], ["Faut-il", "Est-ce une condition nécessaire, ou seulement une aide ?"], ["Transmettre", "Faire passer un savoir d'une génération à l'autre."]],
      pieges: [["Les élèves aiment-ils l'école ?", "Un constat d'opinion n'est pas un problème."], ["Comment Hugo enseignait-il ?", "La question porte sur la transmission en général."]],
      cartes: [["« Savoir étant sublime, apprendre sera doux. »", "Chez Ponocrates, « Tout leur jeu n'était qu'en liberté »."], ["La journée de Gargantua commence à quatre heures du matin.", "Hugo garde Homère et Virgile « au sommet des études »."], ["M. Bernard nourrit chez Camus « la faim de la découverte ».", "Les hussards noirs : sévères, et pourtant admirés par l'enfant."]],
      faux: [["Hugo veut supprimer les grands livres trop difficiles.", "Contresens : il garde les auteurs grecs et latins et veut les faire aimer."], ["« La faim de la découverte » vient de Balzac.", "La formule est de Camus."], ["Faire aimer, c'est amuser sans rien exiger.", "Le désir de savoir n'est pas la facilité."]]
    },
    "E-hugo-poesie-3": {
      mots: [["La poésie", "Un art du langage : vers, images, rythme."], ["Peut-elle", "En a-t-elle le pouvoir, sans se trahir ?"], ["Éduquer", "Former l'esprit et le cœur, pas seulement informer."]],
      pieges: [["Qu'est-ce que la poésie ?", "Une définition ne suffit pas : l'enjeu est son pouvoir d'éduquer."], ["Les élèves lisent-ils encore des poèmes ?", "Une question d'enquête, pas de réflexion."]],
      cartes: [["La Fontaine : « Je me sers d'animaux pour instruire les hommes. »", "Hugo : le poète vient préparer « des jours meilleurs »."], ["Gautier : « tout ce qui est utile est laid », l'art pour l'art.", "Rimbaud veut se faire voyant contre l'éducation reçue."], ["La métaphore filée fait voir le savoir comme une lumière.", "Hugo libère la langue : « Je mis un bonnet rouge au vieux dictionnaire. »"]],
      faux: [["Gautier veut que la poésie serve l'école.", "Contresens : il défend l'art pour l'art."], ["Un poème éduque parce qu'il rime.", "La forme seule n'argumente pas : il faut dire ce que le poème fait comprendre."], ["Horace refuse que la poésie instruise.", "Horace veut mêler l'utile à l'agréable."]]
    },
    "E-hugo-poesie-4": {
      mots: [["L'éducation", "La formation de l'esprit, des manières et du caractère."], ["Lumière", "Une métaphore : ce qui fait voir, comprendre, sortir de l'ignorance."], ["Est-elle", "Toujours ? Par nature ? Ou selon la manière ?"]],
      pieges: [["D'où vient l'image de la lumière ?", "Une question d'histoire de l'image, pas de réflexion."], ["L'école est-elle obligatoire ?", "Hors sujet."]],
      cartes: [["« L'ignorance est la nuit qui commence l'abîme. »", "« Allumons les esprits, c'est notre loi première, »"], ["Flaubert : la classe impose ses codes et rit du nouveau.", "Colette : les ouvrages « de main » sont réservés aux filles."], ["Les élèves de Camus jugés « dignes de découvrir le monde ».", "Chez Hugo, la nature devient un « alphabet des grandes lettres d'ombre »."]],
      faux: [["La lumière désigne l'électricité dans les classes.", "C'est une métaphore du savoir."], ["Hugo oppose la chapelle lumineuse à l'école obscure.", "Contresens : l'école est « sanctuaire autant que la chapelle »."], ["Éclairer, c'est dicter à l'élève ce qu'il doit penser.", "La vraie lumière apprend à voir par soi-même."]]
    },
    "E-hugo-poesie-5": {
      mots: [["S'émanciper", "Sortir d'une tutelle, devenir capable de juger par soi-même."], ["Grâce à l'école", "Par elle, et non pas seulement après elle ou contre elle."], ["Peut-on", "Est-ce possible, et à quelle condition ?"]],
      pieges: [["L'école coûte-t-elle trop cher ?", "Hors sujet."], ["Faut-il aimer ses professeurs ?", "La question porte sur l'émancipation, pas sur l'affection."]],
      cartes: [["Camus : sans son instituteur, « rien de tout cela ne serait arrivé ».", "Pour Hugo, « Le germe a droit d'éclore »."], ["Balzac : sans les livres, « un abrutissement complet ».", "Colette : l'école prépare les filles à des rôles tout faits."], ["« qui ne pense pas / Ne vit pas » : penser, c'est vivre.", "Claudine se moque avec esprit : l'ironie est déjà une liberté."]],
      faux: [["S'émanciper, c'est réussir tous ses examens.", "L'émancipation est la sortie d'une tutelle."], ["Péguy montre des maîtres qui interdisent de penser.", "Contresens : il fait l'éloge des hussards noirs."], ["L'école émancipe dès qu'elle est obligatoire.", "L'obligation ne suffit pas : tout dépend de ce qu'on y apprend."]]
    }
  },

  /* =========================================================
     Questions d'interprétation, avec leur plan détaillé modèle
     (les textes sans question ci-dessous gardent leur problématique de fiche)
     ========================================================= */
  interpretations: [
    { id: "P-hugo-ecole-crime", ensemble: "hugo", texte: "hugo-chaque-enfant",
      q: "Quelle place ce poème donne-t-il à l'école face au crime ?",
      mots: [["La place", "Le rôle et le rang que le poème lui donne : remède, lieu sacré, devoir."], ["L'école", "L'instruction donnée à tous les enfants."], ["Face au crime", "Prévenir le crime, plutôt que punir les criminels."]],
      prob: "Comment le poème fait-il de l'école le premier remède au crime, et même un devoir de toute la société ?",
      pieges: [["Que raconte le poème ?", "Une paraphrase assurée."], ["Faut-il construire davantage de prisons ?", "La question sort du texte."]],
      cartes: [["Au bagne, « Quatre-vingt-dix voleurs sur cent » ne sont jamais allés à l'école.", "« L'ignorance est la nuit qui commence l'abîme. »"], ["« L'école est sanctuaire autant que la chapelle. »", "« Marchez, la lampe en main » : le maître guide l'enfant."], ["« Allumons les esprits » : un devoir pour tous.", "« Le germe a droit d'éclore » : instruire est un droit."]],
      faux: [["Le poème réclame des peines plus sévères pour les voleurs.", "Contresens : Hugo veut prévenir le crime par l'école, pas punir davantage."], ["« Ouvrir une école, c'est fermer une prison » : le premier vers.", "Cette formule n'est pas de Hugo ; le premier vers est « Chaque enfant qu'on enseigne est un homme qu'on gagne. »"]],
      modele: {
        intro: "« Chaque enfant qu'on enseigne est un homme qu'on gagne. » Ce vers ouvre le poème que Hugo écrit après la visite d'un bagne, recueilli dans Les Quatre Vents de l'esprit. Il y lie le crime à l'ignorance. Quelle place ce poème donne-t-il à l'école face au crime ? L'école apparaît d'abord comme le remède à une nuit qui mène au mal, puis comme un sanctuaire de lumière, enfin comme un devoir de la société envers chaque enfant.",
        parties: [
          { titre: "I. L'ignorance, cause du crime", args: [
            { idee: "Le premier vers, frappé comme un proverbe, présente l'enfant instruit comme un homme « qu'on gagne » : rien n'est perdu d'avance.", ref: "v. 1" },
            { idee: "Un chiffre prouve le lien : « Quatre-vingt-dix voleurs sur cent » au bagne « Ne sont jamais allés à l'école une fois ».", ref: "v. 2-4" },
            { idee: "La métaphore de la nuit explique la chute : « L'ignorance est la nuit qui commence l'abîme. » La raison y rampe et l'honnêteté périt.", ref: "v. 5-7" }
          ], transition: "Si le crime naît dans l'ombre, l'école apparaît comme la lumière qui en préserve." },
          { titre: "II. L'école, sanctuaire de lumière", args: [
            { idee: "Elle est égalée à l'Église : « L'école est sanctuaire autant que la chapelle. » Le savoir prend une dignité sacrée.", ref: "v. 8" },
            { idee: "Apprendre à lire, c'est déjà devenir meilleur : l'alphabet « Contient sous chaque lettre une vertu » et le cœur « S'éclaire doucement ».", ref: "v. 9-11" },
            { idee: "Les impératifs font du maître un guide : « Marchez, la lampe en main, pour qu'il puisse vous suivre. »", ref: "v. 12-13" }
          ], transition: "L'école n'est donc pas un luxe : sans elle, la société fabrique ses propres criminels." },
          { titre: "III. Un devoir de la société, un droit de l'enfant", args: [
            { idee: "Faute d'enseignement, l'État jette dans la vie des « hommes animaux, têtes inachevées », aveugles « dans le monde moral ».", ref: "v. 15-19" },
            { idee: "Le « nous » engage chacun : « Allumons les esprits, c'est notre loi première, » ; instruire passe avant toute autre loi.", ref: "v. 20-21" },
            { idee: "L'enfant a un droit : « Le germe a droit d'éclore » ; car « qui ne pense pas / Ne vit pas ».", ref: "v. 22-24" },
            { idee: "L'image de l'alchimie conclut : « l'école en or change le cuivre », l'ignorance fait l'inverse.", ref: "v. 25-26" }
          ] }
        ],
        conclusion: "Le poème place l'école avant la prison : elle prévient le crime parce qu'elle éclaire l'esprit et le cœur, et la société la doit à chaque enfant. Hugo nuance pourtant cette foi dans Les Misérables : au bagne, savoir lire ne rend pas Valjean meilleur, c'est la bonté d'un évêque qui le transforme."
      } },
    { id: "P-hugo-convaincre", ensemble: "hugo", texte: "hugo-chaque-enfant",
      q: "Par quels moyens ce poème cherche-t-il à convaincre ?",
      mots: [["Les moyens", "Arguments, images, procédés, adresses au lecteur."], ["Convaincre", "Faire adhérer la raison, mais aussi toucher et faire agir."]],
      prob: "Comment le poème allie-t-il la preuve, l'image et l'appel pour gagner son lecteur à la cause de l'école ?",
      pieges: [["Combien de vers compte le poème ?", "Une description, pas une interprétation."], ["Hugo a-t-il raison ?", "C'est une question d'essai : ici, il s'agit d'expliquer le texte."]],
      cartes: [["Un vers-maxime au présent de vérité générale.", "Un argument chiffré, comme à la tribune."], ["La métaphore filée de la nuit et de la lumière.", "L'animalisation : « Des hommes animaux, têtes inachevées »."], ["Les impératifs : « donnez », « Marchez ».", "Le « nous » : « Allumons les esprits »."]],
      faux: [["Une suite de rimes embrassées.", "Le poème est en rimes plates ; et la forme seule ne convainc pas."], ["Un dialogue entre le poète et un bagnard.", "Il n'y a pas de dialogue : le poète s'adresse au lecteur et à la société."]],
      modele: {
        intro: "Écrit après la visite d'un bagne et publié dans Les Quatre Vents de l'esprit, le poème de Hugo défend l'instruction pour tous. Il ne se contente pas d'affirmer : il veut emporter l'adhésion. Par quels moyens cherche-t-il à convaincre ? Il raisonne d'abord avec des preuves, il frappe ensuite l'imagination par des images, il appelle enfin à agir.",
        parties: [
          { titre: "I. Raisonner : la thèse et la preuve", args: [
            { idee: "La thèse est énoncée dès l'ouverture, au présent de vérité générale : « Chaque enfant qu'on enseigne est un homme qu'on gagne. »", ref: "v. 1" },
            { idee: "Un chiffre sert de preuve, comme à la tribune : « Quatre-vingt-dix voleurs sur cent » ne sont jamais allés à l'école.", ref: "v. 2-4" },
            { idee: "La cause et l'effet s'enchaînent dans une formule serrée : « La nuit produit l'erreur et l'erreur l'attentat. »", ref: "v. 14" }
          ], transition: "Mais la preuve ne suffit pas : le poème veut aussi faire voir." },
          { titre: "II. Frapper l'imagination : les images", args: [
            { idee: "La métaphore filée oppose la nuit et la lumière : l'ombre et l'abîme contre la lueur et la lampe.", ref: "v. 5-13" },
            { idee: "L'animalisation effraie : « Des hommes animaux, têtes inachevées », qui « marchent à tâtons dans le monde moral ».", ref: "v. 15-19" },
            { idee: "L'alchimie finale renverse les valeurs : l'école change le cuivre en or, l'ignorance « en plomb transforme l'or ».", ref: "v. 25-26" }
          ], transition: "Ces images préparent un appel direct." },
          { titre: "III. Faire agir : l'exhortation", args: [
            { idee: "Les impératifs s'adressent au lecteur et aux pouvoirs : « donnez le petit livre », puis « Marchez, la lampe en main ».", ref: "v. 12-13" },
            { idee: "Le « nous » partage la responsabilité : « Allumons les esprits », « faisons une lumière », « Songeons-y bien ».", ref: "v. 20-25" }
          ] }
        ],
        conclusion: "Le poème convainc en unissant l'argument, l'image et l'appel : la preuve chiffrée parle à la raison, la lumière et la nuit à l'imagination, les impératifs à la volonté. La poésie devient un plaidoyer, proche des discours que Hugo prononçait à l'Assemblée."
      } },
    { id: "P-hugo-ideal", ensemble: "hugo", texte: "hugo-contemplations",
      q: "Quel idéal d'école le poème dessine-t-il ?",
      mots: [["Idéal", "Ce que l'école devrait être : un avenir rêvé, un modèle."], ["L'école", "Le maître, les savoirs, la manière d'enseigner."], ["Dessine", "Le poème le fait voir par des images : elles sont à analyser."]],
      prob: "Comment, en imaginant l'école de demain, le poème définit-il une éducation où l'on apprend parce qu'on aime ?",
      pieges: [["Qui sont Homère et Virgile ?", "Une question de culture, pas d'interprétation."], ["L'école d'aujourd'hui ressemble-t-elle à celle de Hugo ?", "Une comparaison hors du texte."]],
      cartes: [["Ne plus instruire « les oiseaux par la cage ».", "Plus de « fouet d'un cuistre ou d'un abbé »."], ["« Savoir étant sublime, apprendre sera doux. »", "« En les faisant aimer, qu'on les fera comprendre. »"], ["L'instituteur, « médecin de l'ignorance ».", "« L'aube vient en chantant, et non pas en grondant. »"]],
      faux: [["Retirer Homère et Virgile des études.", "Contresens : les grands livres restent « au sommet des études »."], ["L'élève doit obéir sans comprendre.", "C'est l'école que le poème rejette."]],
      modele: {
        intro: "Dans « À propos d'Horace », poème du livre I des Contemplations (1856), Hugo s'en prend aux « vils pédants » de son enfance avant d'imaginer une autre école. Quel idéal d'école ce passage dessine-t-il ? C'est une école délivrée de la contrainte, où l'on fait aimer le savoir pour le faire comprendre, sous la conduite d'un maître de lumière.",
        parties: [
          { titre: "I. Une école délivrée de la cage et du fouet", args: [
            { idee: "L'avenir rêvé commence par un refus : « Lorsqu'on n'instruira plus les oiseaux par la cage », l'enfant sera mieux compris.", ref: "v. 1-4" },
            { idee: "L'élève ne sera plus « Une bête de somme attelée à Virgile » : la métaphore animale dénonce le travail forcé.", ref: "v. 16-17" },
            { idee: "La violence des maîtres disparaît : finis « le fouet d'un cuistre ou d'un abbé » et le « pensum embourbé ».", ref: "v. 19-20" }
          ], transition: "Délivrée de la contrainte, l'école peut changer de méthode." },
          { titre: "II. Une école qui fait aimer pour faire comprendre", args: [
            { idee: "La maxime centrale unit la grandeur du savoir et le plaisir : « Savoir étant sublime, apprendre sera doux. »", ref: "v. 8" },
            { idee: "Les grands auteurs restent « au sommet des études », mais on les fait aimer : « En les faisant aimer, qu'on les fera comprendre. »", ref: "v. 9-14" },
            { idee: "Le savoir devient une aventure : « Homère emportera dans son vaste reflux / L'écolier ébloui ».", ref: "v. 15-16" }
          ], transition: "Une telle école demande un maître nouveau." },
          { titre: "III. Une école de lumière, conduite par un maître-guide", args: [
            { idee: "Le « magister » obscur cède la place à « L'instituteur lucide et grave », « médecin de l'ignorance ».", ref: "v. 22-26" },
            { idee: "Le vocabulaire religieux sacralise sa mission : « Le maître, doux apôtre incliné sur l'enfant ».", ref: "v. 36" },
            { idee: "La douceur remplace la menace : « L'aube vient en chantant, et non pas en grondant. »", ref: "v. 28" }
          ] }
        ],
        conclusion: "L'idéal du poème est une école sans cage, où le désir fait comprendre et où le maître éclaire au lieu de punir. Hugo n'y renonce pas aux grands livres : il change la manière de les transmettre. L'instituteur de Camus, qui nourrit « la faim de la découverte », semble réaliser ce rêve."
      } },
    { id: "P-hugo-passe-avenir", ensemble: "hugo", texte: "hugo-contemplations",
      q: "Comment le poète oppose-t-il l'école d'hier à celle de demain ?",
      mots: [["Oppose", "Relever les antithèses : images, lexique, temps des verbes."], ["Hier et demain", "L'école subie par le poète et l'école rêvée, au futur."]],
      prob: "Par quelles oppositions le poème fait-il passer d'une école obscure et violente à une école lumineuse, annoncée comme par un prophète ?",
      pieges: [["Quels auteurs latins Hugo étudiait-il ?", "Une question biographique."], ["Le poème est-il trop long ?", "Un jugement, pas une interprétation."]],
      cartes: [["« Une bête de somme attelée à Virgile »", "Le maître « Trop noir pour que jamais le jour y pénétrât »."], ["« la loi de croissance des aigles »", "« le plein midi rayonnera pour tous »"], ["Le futur et la reprise d'« Alors ».", "« temple rustique », « prêtre / De l'idée » : le sacré."]],
      faux: [["Hugo regrette l'école de son enfance.", "Contresens : il la critique et rêve d'une autre école."], ["Le poème décrit l'école de 1856 telle qu'elle est.", "Il annonce une école à venir, au futur."]],
      modele: {
        intro: "Au livre I des Contemplations (1856), « À propos d'Horace » passe de la colère contre les « vils pédants » à une vision de l'avenir. Comment le poète oppose-t-il l'école d'hier à celle de demain ? Il peint d'abord une école de nuit, de cage et de fouet, puis lui oppose une école de lumière et de liberté, annoncée à la manière d'un prophète.",
        parties: [
          { titre: "I. Hier : la nuit, la cage et le fouet", args: [
            { idee: "Les images enferment l'enfant : « les oiseaux par la cage », puis « Une bête de somme attelée à Virgile ».", ref: "v. 2 et 17" },
            { idee: "Le maître d'autrefois est obscur : un « magister antique, / Trop noir pour que jamais le jour y pénétrât ».", ref: "v. 22-23" },
            { idee: "Le « hibou hagard » qui veut instruire le moineau ridiculise ce maître de nuit.", ref: "v. 31" }
          ], transition: "À chaque image sombre répond une image claire." },
          { titre: "II. Demain : la lumière et l'essor", args: [
            { idee: "Les élèves-oiseaux retrouvent le vol : il est question des « libres essors » et de « la loi de croissance des aigles ».", ref: "v. 5-6" },
            { idee: "La lumière se répand pour tous : « Et que le plein midi rayonnera pour tous ».", ref: "v. 7" },
            { idee: "Chaque village aura son instituteur, « magistrat / Du progrès ».", ref: "v. 21-25" }
          ], transition: "Cet avenir n'est pas décrit comme un souhait, mais comme une certitude." },
          { titre: "III. Une parole de prophète", args: [
            { idee: "Le futur et la reprise d'« Alors » annoncent l'avenir : « Alors, le jeune esprit et le jeune regard » se lèveront.", ref: "v. 32" },
            { idee: "Le vocabulaire sacré élève l'école : « temple rustique », « prêtre / De l'idée », « apôtre ».", ref: "v. 21-36" },
            { idee: "L'apostrophe finale ouvre sur le monde entier : « Ô nature, alphabet des grandes lettres d'ombre ! »", ref: "v. 42" }
          ] }
        ],
        conclusion: "Le poème oppose terme à terme la cage et l'essor, l'ombre et le jour, le fouet et la douceur. Au-delà de la critique, il prophétise une école où le savoir élève l'enfant, et où la nature elle-même devient un livre à lire."
      } }
  ],

  /* =========================================================
     Contraintes du mode « Sprint » : une par manche, vérifiée à la fin
     ========================================================= */
  contraintes: [
    { id: "citation", t: "Citer mot pour mot le texte étudié", check: "citation" },
    { id: "procede", t: "Nommer un procédé (métaphore, antithèse, impératif, anaphore…)", check: "procede" },
    { id: "connecteurs", t: "Employer au moins deux liens logiques (en effet, cependant, ainsi…)", check: "connecteurs" },
    { id: "auteur", t: "Mobiliser un second auteur étudié", check: "auteur", essai: true },
    { id: "verbe", t: "Des titres avec un verbe conjugué, pas des thèmes", check: "verbe" },
    { id: "definir", t: "Définir un mot du sujet dans la sous-partie (« c'est-à-dire »)", check: "definir" }
  ]
};
