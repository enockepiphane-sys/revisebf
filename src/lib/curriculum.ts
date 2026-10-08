// Contenu pédagogique. Pour ajouter du contenu : ajouter une leçon ou des
// questions dans le tableau d'une matière. Format compact :
// Q = [question, [choix...], indexBonneRéponse]   (QCM)
// V = [affirmation, vrai/faux]                     (Vrai/Faux)

export type Question =
  | { type: "qcm"; q: string; options: string[]; answer: number; lecon: string }
  | { type: "vf"; q: string; answer: boolean; lecon: string };

export type Lecon = { id: string; titre: string };
export type Matiere = { id: string; nom: string; emoji: string; lecons: Lecon[]; questions: Question[] };
export type Classe = { id: string; nom: string; cycle: "Post-primaire" | "Secondaire"; matieres: Matiere[] };

type Q = [string, string[], number];
type V = [string, boolean];
type L = { titre: string; qcm?: Q[]; vf?: V[] };

const slug = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function matiere(id: string, nom: string, emoji: string, lecons: L[]): Matiere {
  const ls: Lecon[] = lecons.map((l) => ({ id: slug(l.titre), titre: l.titre }));
  const questions: Question[] = lecons.flatMap((l, i) => [
    ...(l.qcm ?? []).map(([q, options, answer]) => ({ type: "qcm" as const, q, options, answer, lecon: ls[i]!.id })),
    ...(l.vf ?? []).map(([q, answer]) => ({ type: "vf" as const, q, answer, lecon: ls[i]!.id })),
  ]);
  return { id, nom, emoji, lecons: ls, questions };
}

const HG = (l: L[]) => matiere("histoire-geographie", "Histoire-Géographie", "🌍", l);
const SVT = (l: L[]) => matiere("svt", "SVT", "🌱", l);
const PC = (l: L[]) => matiere("physique-chimie", "Physique-Chimie", "⚗️", l);
const MATHS = (l: L[]) => matiere("mathematiques", "Mathématiques", "📐", l);

export const CLASSES: Classe[] = [
  {
    id: "6e", nom: "6e", cycle: "Post-primaire",
    matieres: [
      HG([
        { titre: "Les débuts de l'humanité", qcm: [["Sur quel continent sont apparus les premiers hommes ?", ["Europe", "Afrique", "Asie", "Amérique"], 1], ["Comment appelle-t-on la période avant l'invention de l'écriture ?", ["Antiquité", "Moyen Âge", "Préhistoire", "Époque moderne"], 2]], vf: [["La découverte du feu a changé la vie des premiers hommes.", true]] },
        { titre: "La Terre et sa représentation", qcm: [["Quel instrument indique le nord ?", ["La boussole", "Le thermomètre", "Le baromètre", "La règle"], 0]], vf: [["L'équateur partage la Terre en deux hémisphères.", true]] },
        { titre: "Les repères dans le temps", qcm: [["Combien d'années y a-t-il dans un siècle ?", ["10", "100", "1000", "50"], 1], ["Le XXe siècle correspond aux années :", ["1801-1900", "1901-2000", "2001-2100", "1701-1800"], 1]], vf: [["Un millénaire dure 1000 ans.", true]] },
        { titre: "L'Égypte ancienne", qcm: [["Quel fleuve a permis le développement de la civilisation égyptienne ?", ["Le Niger", "Le Congo", "Le Nil", "Le Sénégal"], 2], ["Comment appelle-t-on l'écriture des anciens Égyptiens ?", ["Le cunéiforme", "Les hiéroglyphes", "L'alphabet latin", "Le braille"], 1]], vf: [["Les pyramides étaient des tombeaux de pharaons.", true]] },
        { titre: "Les points cardinaux", qcm: [["Dans quelle direction le Soleil se lève-t-il ?", ["À l'ouest", "À l'est", "Au nord", "Au sud"], 1], ["Quel point cardinal est opposé au nord ?", ["L'est", "L'ouest", "Le sud", "Le nord-est"], 2]], vf: [["Le nord-est est l'un des quatre points cardinaux.", false]] },
        { titre: "La situation du Burkina Faso", qcm: [["Le Burkina Faso est un pays :", ["Côtier", "Enclavé", "Insulaire", "Polaire"], 1], ["Lequel de ces pays est voisin du Burkina Faso ?", ["Le Maroc", "Le Mali", "L'Égypte", "Le Kenya"], 1]], vf: [["Le Burkina Faso a six pays voisins.", true]] },
      ]),
      SVT([
        { titre: "Le monde vivant", qcm: [["Lequel est un être vivant ?", ["Une pierre", "Un manguier", "L'eau", "Le sable"], 1], ["De quoi une plante verte a-t-elle besoin pour fabriquer sa matière ?", ["De lumière", "D'obscurité", "De sel", "De plastique"], 0]], vf: [["Tous les êtres vivants naissent, se nourrissent et meurent.", true]] },
        { titre: "La respiration", qcm: [["Quel gaz les animaux absorbent-ils en respirant ?", ["Le dioxyde de carbone", "L'azote", "Le dioxygène", "L'hélium"], 2]], vf: [["Les poissons respirent avec des poumons.", false]] },
        { titre: "La nutrition des animaux", qcm: [["Comment appelle-t-on un animal qui mange uniquement des végétaux ?", ["Carnivore", "Herbivore", "Omnivore", "Insectivore"], 1], ["Quel est le régime alimentaire du lion ?", ["Herbivore", "Carnivore", "Végétarien", "Frugivore"], 1]], vf: [["Les omnivores mangent des végétaux et de la viande.", true]] },
        { titre: "La reproduction des animaux", qcm: [["Comment appelle-t-on les animaux qui naissent d'un œuf ?", ["Les vivipares", "Les ovipares", "Les herbivores", "Les mammifères"], 1], ["Lequel de ces animaux est vivipare ?", ["La poule", "La chèvre", "Le crocodile", "Le pigeon"], 1]], vf: [["Les mammifères allaitent leurs petits.", true]] },
        { titre: "La germination", qcm: [["Quelle partie de la graine sort en premier lors de la germination ?", ["La tige", "La radicule", "La feuille", "La fleur"], 1], ["Quelle condition est nécessaire à la germination ?", ["L'eau", "Le sel", "Le plastique", "Le froid intense"], 0]], vf: [["Une graine peut germer sans eau.", false]] },
        { titre: "L'environnement et sa protection", qcm: [["Quel est le milieu de vie du poisson ?", ["Terrestre", "Aquatique", "Aérien", "Souterrain"], 1], ["Laquelle de ces actions protège l'environnement ?", ["Planter des arbres", "Couper les arbres sans replanter", "Jeter les déchets dans la nature", "Brûler la brousse"], 0]], vf: [["Les feux de brousse appauvrissent le sol et détruisent la végétation.", true]] },
      ]),
      MATHS([
        { titre: "Nombres entiers et décimaux", qcm: [["Combien vaut 7 × 8 ?", ["54", "56", "64", "48"], 1], ["Quel est le plus grand nombre ?", ["3,5", "3,45", "3,05", "3,409"], 0]], vf: [["0,5 est égal à la moitié de 1.", true]] },
        { titre: "Figures planes", qcm: [["Combien de côtés a un triangle ?", ["2", "3", "4", "5"], 1]], vf: [["Un carré a quatre angles droits.", true]] },
        { titre: "Droites et angles", qcm: [["Deux droites perpendiculaires forment un angle :", ["Aigu", "Droit", "Plat", "Nul"], 1], ["Un angle de 120° est un angle :", ["Aigu", "Droit", "Obtus", "Plat"], 2]], vf: [["Un angle aigu mesure moins de 90°.", true]] },
        { titre: "Périmètres et aires", qcm: [["Quel est le périmètre d'un carré de 5 cm de côté ?", ["10 cm", "15 cm", "20 cm", "25 cm"], 2], ["Quelle est l'aire d'un rectangle de 6 cm sur 4 cm ?", ["10 cm²", "20 cm²", "24 cm²", "48 cm²"], 2]], vf: [["Le périmètre est la longueur du contour d'une figure.", true]] },
        { titre: "Les unités de mesure", qcm: [["1 kilomètre est égal à :", ["10 m", "100 m", "1000 m", "10 000 m"], 2], ["1 kilogramme est égal à :", ["10 g", "100 g", "1000 g", "10 000 g"], 2]], vf: [["1 heure est égale à 60 minutes.", true]] },
        { titre: "La division", qcm: [["Combien font 56 ÷ 8 ?", ["6", "7", "8", "9"], 1], ["Quel est le reste de la division de 17 par 5 ?", ["1", "2", "3", "4"], 1]], vf: [["On peut diviser un nombre par zéro.", false]] },
      ]),
    ],
  },
  {
    id: "5e", nom: "5e", cycle: "Post-primaire",
    matieres: [
      HG([
        { titre: "Les grands empires africains", qcm: [["Quel empire avait pour souverain célèbre Kankou Moussa ?", ["L'empire du Mali", "L'empire romain", "L'empire perse", "L'empire chinois"], 0], ["Quelle ville était un grand centre de savoir de l'empire du Mali ?", ["Tombouctou", "Paris", "Rome", "Le Caire"], 0]], vf: [["Les royaumes moose se sont développés sur le territoire de l'actuel Burkina Faso.", true]] },
        { titre: "Les milieux naturels", qcm: [["Quel climat domine au Burkina Faso ?", ["Polaire", "Tropical", "Tempéré", "Montagnard"], 1]], vf: [["Le Sahel est une zone très humide.", false]] },
        { titre: "Les débuts de l'islam", qcm: [["Qui est le fondateur de l'islam ?", ["Moïse", "Mahomet", "Jésus", "Bouddha"], 1], ["Comment s'appelle le livre sacré des musulmans ?", ["La Bible", "Le Coran", "La Torah", "Le Veda"], 1]], vf: [["L'islam s'est diffusé en Afrique de l'Ouest en partie grâce au commerce transsaharien.", true]] },
        { titre: "La Grèce antique", qcm: [["Dans quelle ville grecque est née la démocratie ?", ["Athènes", "Rome", "Carthage", "Memphis"], 0], ["Quels jeux célèbres sont nés en Grèce antique ?", ["Les jeux Olympiques", "Les jeux du cirque", "Les jeux Asiatiques", "Les jeux Panafricains"], 0]], vf: [["Rome était une cité grecque.", false]] },
        { titre: "Les climats et la végétation", qcm: [["Comment appelle-t-on la saison des pluies au Burkina Faso ?", ["L'harmattan", "L'hivernage", "La canicule", "Le Sahel"], 1], ["Quelle végétation domine dans la zone soudanienne ?", ["La savane", "La banquise", "La forêt de conifères", "La toundra"], 0]], vf: [["L'harmattan est un vent sec qui souffle du nord-est.", true]] },
        { titre: "Les royaumes du Burkina Faso", qcm: [["Quel peuple a fondé les royaumes de Ouagadougou et du Yatenga ?", ["Les Bobo", "Les Mossi", "Les Peuls", "Les Lobi"], 1], ["Comment appelle-t-on le chef suprême du royaume de Ouagadougou ?", ["Le Mogho Naaba", "Le pharaon", "Le sultan", "L'empereur"], 0]], vf: [["Ouahigouya fut la capitale du royaume du Yatenga.", true]] },
      ]),
      SVT([
        { titre: "La nutrition des plantes", qcm: [["Par quel organe la plante absorbe-t-elle l'eau du sol ?", ["Les feuilles", "Les fleurs", "Les racines", "Les fruits"], 2], ["Comment appelle-t-on la fabrication de matière par la plante à la lumière ?", ["Digestion", "Photosynthèse", "Fermentation", "Respiration"], 1]], vf: [["La chlorophylle donne la couleur verte aux feuilles.", true]] },
        { titre: "Le sol", qcm: [["Quel élément enrichit le sol en matière organique ?", ["Le plastique", "L'humus", "Le verre", "Le fer"], 1]], vf: [["Les feux de brousse protègent la fertilité des sols.", false]] },
        { titre: "La reproduction des plantes à fleurs", qcm: [["Quel est l'organe mâle de la fleur ?", ["Le pistil", "L'étamine", "Le pétale", "Le sépale"], 1], ["Comment appelle-t-on le transport du pollen vers le pistil ?", ["La pollinisation", "La germination", "La digestion", "La respiration"], 0]], vf: [["Le fruit se développe à partir de l'ovaire de la fleur.", true]] },
        { titre: "Le paludisme", qcm: [["Par quel animal le paludisme est-il transmis ?", ["La mouche tsé-tsé", "Le moustique anophèle", "La puce", "La tique"], 1], ["Quel moyen protège le mieux contre le paludisme ?", ["La moustiquaire imprégnée", "Le sucre", "Le jeûne", "Le sommeil en plein air"], 0]], vf: [["Le paludisme est causé par un virus.", false]] },
        { titre: "Le cycle de l'eau", qcm: [["Comment appelle-t-on le passage de l'eau liquide à la vapeur ?", ["La condensation", "L'évaporation", "La solidification", "La fusion"], 1], ["Quel phénomène forme les nuages ?", ["La condensation de la vapeur d'eau", "La congélation du sol", "La combustion", "La germination"], 0]], vf: [["La pluie fait partie du cycle de l'eau.", true]] },
        { titre: "La multiplication végétative", qcm: [["Comment appelle-t-on un morceau de tige mis en terre pour donner une nouvelle plante ?", ["Une bouture", "Une graine", "Un pollen", "Une racine"], 0], ["Quelle plante se multiplie souvent par bouture ?", ["Le manioc", "Le baobab", "Le coton", "Le mil"], 0]], vf: [["La multiplication par bouture n'utilise pas de graines.", true]] },
      ]),
      MATHS([
        { titre: "Fractions", qcm: [["Quelle fraction est égale à 1/2 ?", ["2/3", "3/6", "1/4", "2/5"], 1], ["Combien font 1/4 + 1/4 ?", ["1/8", "2/8", "1/2", "1"], 2]], vf: [["3/3 est égal à 1.", true]] },
        { titre: "Angles et triangles", qcm: [["Quelle est la somme des angles d'un triangle ?", ["90°", "180°", "270°", "360°"], 1]], vf: [["Un angle obtus mesure moins de 90°.", false]] },
        { titre: "Les nombres relatifs", qcm: [["Combien font (−3) + 5 ?", ["−8", "−2", "2", "8"], 2], ["Quel est le plus petit de ces nombres ?", ["−5", "−1", "0", "2"], 0]], vf: [["L'opposé de 4 est −4.", true]] },
        { titre: "La proportionnalité", qcm: [["3 cahiers coûtent 600 F. Combien coûtent 5 cahiers ?", ["800 F", "900 F", "1000 F", "1200 F"], 2], ["Dans un tableau de proportionnalité, le rapport entre les deux lignes est :", ["Variable", "Constant", "Nul", "Négatif"], 1]], vf: [["Si on double la quantité, le prix double dans une situation de proportionnalité.", true]] },
        { titre: "La symétrie axiale", qcm: [["Combien d'axes de symétrie a un carré ?", ["1", "2", "3", "4"], 3], ["Combien d'axes de symétrie a un rectangle qui n'est pas un carré ?", ["1", "2", "3", "4"], 1]], vf: [["Un triangle équilatéral a trois axes de symétrie.", true]] },
        { titre: "Les parallélogrammes", qcm: [["Quel quadrilatère a ses côtés opposés parallèles ?", ["Le parallélogramme", "Le trapèze quelconque", "Le cerf-volant", "Le triangle"], 0], ["Un losange a :", ["Quatre côtés de même longueur", "Un seul angle droit", "Trois côtés", "Deux côtés seulement"], 0]], vf: [["Un rectangle est un parallélogramme.", true]] },
      ]),
    ],
  },
  {
    id: "4e", nom: "4e", cycle: "Post-primaire",
    matieres: [
      HG([
        { titre: "La traite négrière", qcm: [["Quel commerce reliait l'Europe, l'Afrique et l'Amérique ?", ["Le commerce triangulaire", "La route de la soie", "Le commerce transsaharien uniquement", "Le commerce du pétrole"], 0], ["Sur quelle île sénégalaise se trouve un lieu de mémoire de la traite ?", ["Gorée", "Madagascar", "Zanzibar", "Bioko"], 0]], vf: [["La traite atlantique a profondément affaibli démographiquement l'Afrique.", true]] },
        { titre: "La population du Burkina Faso", qcm: [["Quelle est la capitale du Burkina Faso ?", ["Bobo-Dioulasso", "Koudougou", "Ouagadougou", "Ouahigouya"], 2]], vf: [["La population burkinabè est majoritairement jeune.", true]] },
        { titre: "La Révolution industrielle", qcm: [["Dans quel pays a débuté la Révolution industrielle ?", ["En Angleterre", "Au Burkina Faso", "Au Japon", "En Égypte"], 0], ["Quelle machine symbolise la Révolution industrielle ?", ["La machine à vapeur", "L'ordinateur", "Le téléphone portable", "La radio"], 0]], vf: [["La Révolution industrielle a entraîné l'essor des usines et des villes.", true]] },
        { titre: "La Révolution française", qcm: [["Quel événement du 14 juillet 1789 est resté célèbre ?", ["La prise de la Bastille", "Le sacre de Napoléon", "La bataille de Waterloo", "La fin de la guerre"], 0], ["Quel texte célèbre est adopté en 1789 ?", ["La Déclaration des droits de l'homme et du citoyen", "La Charte de l'ONU", "La Constitution de 1960", "Le Code noir"], 0]], vf: [["La Révolution française a affirmé que les hommes naissent libres et égaux en droits.", true]] },
        { titre: "Les grandes découvertes", qcm: [["Quel navigateur atteint l'Amérique en 1492 ?", ["Christophe Colomb", "Vasco de Gama", "Magellan", "Mungo Park"], 0], ["Quel navigateur portugais atteint les Indes en contournant l'Afrique ?", ["Vasco de Gama", "Christophe Colomb", "Cortés", "Cook"], 0]], vf: [["Les grandes découvertes ont mis en relation de nouveaux continents.", true]] },
        { titre: "Les activités économiques au Burkina Faso", qcm: [["Quelle activité occupe la majorité de la population active burkinabè ?", ["L'agriculture", "La pêche en mer", "L'industrie lourde", "Le tourisme"], 0], ["Quelle céréale est à la base de l'alimentation au Burkina Faso ?", ["Le cacao", "Le mil", "Le café", "L'hévéa"], 1]], vf: [["L'orpaillage est l'exploitation artisanale de l'or.", true]] },
      ]),
      SVT([
        { titre: "La digestion", qcm: [["Où commence la digestion ?", ["Dans l'estomac", "Dans la bouche", "Dans l'intestin grêle", "Dans le foie"], 1], ["Où les nutriments passent-ils dans le sang ?", ["Intestin grêle", "Œsophage", "Bouche", "Rein"], 0]], vf: [["Les enzymes digestives transforment les aliments.", true]] },
        { titre: "La circulation sanguine", qcm: [["Quel organe pompe le sang ?", ["Le poumon", "Le cœur", "Le cerveau", "L'estomac"], 1]], vf: [["Les globules rouges transportent le dioxygène.", true]] },
        { titre: "La respiration humaine", qcm: [["Quel organe assure les échanges gazeux ?", ["Les poumons", "Le foie", "L'estomac", "Le rein"], 0], ["Où se font les échanges gazeux dans les poumons ?", ["Dans les alvéoles pulmonaires", "Dans la trachée", "Dans le nez", "Dans le larynx"], 0]], vf: [["L'air expiré contient plus de dioxyde de carbone que l'air inspiré.", true]] },
        { titre: "Les aliments et l'hygiène alimentaire", qcm: [["Quelle maladie est due à un manque de protéines ?", ["Le kwashiorkor", "La grippe", "Le paludisme", "La rougeole"], 0], ["Quel nutriment est la principale source d'énergie ?", ["Les glucides", "L'eau", "Les sels minéraux", "Les fibres"], 0]], vf: [["Une alimentation équilibrée doit contenir des aliments variés.", true]] },
        { titre: "Le squelette et les muscles", qcm: [["Quel os protège le cerveau ?", ["Le crâne", "Le fémur", "L'humérus", "Le sternum"], 0], ["Qu'est-ce qui relie un muscle à un os ?", ["Un tendon", "Un nerf", "Une veine", "Un ligament"], 0]], vf: [["Les articulations permettent le mouvement des os.", true]] },
        { titre: "Les dents et l'hygiène bucco-dentaire", qcm: [["Combien de dents de lait possède un enfant ?", ["20", "28", "32", "16"], 0], ["Quelle règle protège les dents ?", ["Se brosser les dents chaque jour", "Casser des objets durs avec les dents", "Manger beaucoup de sucreries", "Ne jamais se brosser les dents"], 0]], vf: [["La carie est causée par la fermentation de débris alimentaires.", true]] },
      ]),
      PC([
        { titre: "La matière et ses états", qcm: [["Comment appelle-t-on le passage de l'état solide à l'état liquide ?", ["Solidification", "Fusion", "Vaporisation", "Condensation"], 1], ["À quelle température l'eau pure bout-elle (pression normale) ?", ["0 °C", "50 °C", "100 °C", "200 °C"], 2]], vf: [["La glace est de l'eau à l'état solide.", true]] },
        { titre: "Les circuits électriques", qcm: [["Quel appareil mesure l'intensité du courant ?", ["Voltmètre", "Ampèremètre", "Thermomètre", "Balance"], 1]], vf: [["Dans un circuit ouvert, le courant circule.", false]] },
        { titre: "Mélanges et corps purs", qcm: [["L'eau salée est :", ["Un mélange homogène", "Un corps pur", "Un solide", "Un gaz"], 0], ["Quelle méthode permet de séparer le sable de l'eau ?", ["La filtration", "La congélation", "La combustion", "La respiration"], 0]], vf: [["L'eau du robinet est un corps pur.", false]] },
        { titre: "Masse et volume", qcm: [["Quelle est l'unité de masse du Système international ?", ["Le kilogramme", "Le litre", "Le mètre", "Le newton"], 0], ["1 litre est égal à :", ["1 dm³", "1 m³", "1 cm³", "10 dm³"], 0]], vf: [["La masse volumique s'obtient en divisant la masse par le volume.", true]] },
        { titre: "La propagation de la lumière", qcm: [["Comment la lumière se propage-t-elle dans un milieu homogène ?", ["En ligne droite", "En zigzag", "En cercle", "Elle ne se propage pas"], 0], ["Quel objet forme une ombre ?", ["Un objet opaque", "Une vitre transparente", "L'air", "L'eau pure"], 0]], vf: [["La lumière peut se propager dans le vide.", true]] },
        { titre: "Conducteurs et isolants", qcm: [["Lequel de ces matériaux est un conducteur ?", ["Le bois", "Le plastique", "Le cuivre", "Le verre"], 2], ["Dans un montage en série, le courant :", ["A un seul chemin", "A plusieurs chemins", "Ne circule pas", "Change de sens sans cesse"], 0]], vf: [["Le plastique est un bon conducteur électrique.", false]] },
      ]),
    ],
  },
  {
    id: "3e", nom: "3e", cycle: "Post-primaire",
    matieres: [
      HG([
        { titre: "La colonisation et la Haute-Volta", qcm: [["En quelle année la colonie de Haute-Volta a-t-elle été créée ?", ["1919", "1932", "1947", "1960"], 0], ["En quelle année la Haute-Volta a-t-elle été reconstituée après sa dislocation de 1932 ?", ["1940", "1947", "1958", "1966"], 1]], vf: [["La Haute-Volta est devenue indépendante le 5 août 1960.", true]] },
        { titre: "Les ressources du Burkina Faso", qcm: [["Quel produit minier est le premier produit d'exportation du Burkina Faso ?", ["Le pétrole", "L'or", "Le diamant", "L'uranium"], 1]], vf: [["Le coton est une culture de rente importante au Burkina Faso.", true]] },
        { titre: "La Seconde Guerre mondiale", qcm: [["En quelle année commence la Seconde Guerre mondiale ?", ["1914", "1939", "1945", "1960"], 1], ["En quelle année se termine-t-elle ?", ["1918", "1939", "1945", "1960"], 2]], vf: [["L'ONU a été créée après la Seconde Guerre mondiale.", true]] },
        { titre: "L'ONU", qcm: [["Où se trouve le siège de l'ONU ?", ["New York", "Paris", "Genève uniquement", "Addis-Abeba"], 0], ["En quelle année l'ONU a-t-elle été créée ?", ["1919", "1945", "1960", "1990"], 1]], vf: [["Le Burkina Faso est membre de l'ONU.", true]] },
        { titre: "L'agriculture et l'élevage au Burkina Faso", qcm: [["Quelle culture de rente est très importante au Burkina Faso ?", ["Le coton", "Le cacao", "Le thé", "Le blé"], 0], ["Quelle céréale est cultivée pour l'alimentation ?", ["Le sorgho", "Le riz de montagne uniquement", "Le seigle", "L'avoine"], 0]], vf: [["L'élevage contribue à l'économie du Burkina Faso.", true]] },
        { titre: "La CEDEAO", qcm: [["En quelle année la CEDEAO a-t-elle été créée ?", ["1960", "1975", "1990", "2002"], 1], ["Où se trouve le siège de la commission de la CEDEAO ?", ["Abuja", "Dakar", "Paris", "Nairobi"], 0]], vf: [["La CEDEAO est une organisation régionale d'Afrique de l'Ouest.", true]] },
      ]),
      SVT([
        { titre: "La reproduction humaine", qcm: [["Où se produit habituellement la fécondation ?", ["Dans l'utérus", "Dans la trompe", "Dans l'ovaire", "Dans le vagin"], 1], ["Quelle cellule reproductrice est produite par les testicules ?", ["L'ovule", "Le spermatozoïde", "Le globule rouge", "Le neurone"], 1]], vf: [["Le préservatif protège contre les IST, dont le VIH.", true]] },
        { titre: "L'immunité", qcm: [["Quel moyen prépare l'organisme à lutter contre une maladie ?", ["La vaccination", "Le jeûne", "Le sommeil seul", "Le sucre"], 0]], vf: [["Les antibiotiques sont efficaces contre les virus.", false]] },
        { titre: "Le squelette et les os", qcm: [["Combien de vertèbres compte la colonne vertébrale ?", ["12", "24", "33", "46"], 2], ["Quelle est la principale substance organique de l'os ?", ["L'osséine", "Le calcium", "L'eau", "La chlorophylle"], 0]], vf: [["L'humérus est l'os de l'avant-bras.", false]] },
        { titre: "Les muscles", qcm: [["Comment appelle-t-on la propriété d'un muscle de se raccourcir ?", ["La contractilité", "L'élasticité", "La conductibilité", "La digestion"], 0], ["Quel organe relie un muscle à un os ?", ["Le tendon", "Le nerf", "L'artère", "La veine"], 0]], vf: [["La crampe est un accident musculaire.", true]] },
        { titre: "Le système nerveux et les réflexes", qcm: [["Quel centre nerveux assure les réflexes médullaires ?", ["La moelle épinière", "Le cervelet", "Le cerveau", "Le bulbe"], 0], ["Quelle partie de l'encéphale assure l'équilibre ?", ["Le cervelet", "Le cerveau", "Le foie", "Le cœur"], 0]], vf: [["Le neurone est la cellule du tissu nerveux.", true]] },
        { titre: "L'œil et la vision", qcm: [["Quelle membrane de l'œil est sensible à la lumière ?", ["La rétine", "La sclérotique", "La cornée", "L'iris"], 0], ["Quelle anomalie de la vision se corrige avec des verres divergents ?", ["La myopie", "La presbytie", "L'hypermétropie", "Le daltonisme"], 0]], vf: [["Le cristallin assure l'accommodation de l'œil.", true]] },
        { titre: "Les aliments et la ration alimentaire", qcm: [["Quelle carence provoque le goitre ?", ["L'iode", "Le fer", "La vitamine C", "Le calcium"], 0], ["Quels aliments sont surtout riches en glucides ?", ["Les féculents", "L'eau", "Le sel", "Les huiles uniquement"], 0]], vf: [["1 g de lipides apporte plus d'énergie que 1 g de glucides.", true]] },
        { titre: "Le sang et les groupes sanguins", qcm: [["Quel groupe est appelé donneur universel ?", ["O négatif", "AB positif", "A positif", "B négatif"], 0], ["Quelle est une maladie héréditaire du sang ?", ["La drépanocytose", "Le paludisme", "La rougeole", "Le tétanos"], 0]], vf: [["Un individu du groupe AB possède des anticorps anti-A et anti-B dans son plasma.", false]] },
        { titre: "Les microbes et les maladies microbiennes", qcm: [["Quel est l'agent du paludisme ?", ["Le plasmodium", "Le tréponème pâle", "Le bacille de Koch", "Le VIH"], 0], ["Quel microbe provoque le tétanos ?", ["Le bacille de Nicolaier", "Le plasmodium", "Le gonocoque", "Le virus rabique"], 0]], vf: [["Le sérum est un moyen curatif.", true]] },
        { titre: "Les fléaux sociaux", qcm: [["Quel fléau social est lié à la consommation de tabac ?", ["Le tabagisme", "L'alcoolisme", "La famine", "Le paludisme"], 0], ["Quel organe est atteint par la cirrhose due à l'alcool ?", ["Le foie", "Le cœur", "L'œil", "Le poumon"], 0]], vf: [["L'alcoolisme est un fléau social.", true]] },
      ]),
      PC([
        { titre: "Atomes et ions", qcm: [["Quel est le symbole chimique du fer ?", ["F", "Fe", "Fr", "I"], 1], ["Une solution de pH 3 est :", ["Acide", "Neutre", "Basique", "Salée"], 0]], vf: [["L'atome est électriquement neutre.", true]] },
        { titre: "Forces et poids", qcm: [["Quelle est l'unité de la force ?", ["Le kilogramme", "Le newton", "Le joule", "Le watt"], 1]], vf: [["Le poids et la masse sont la même grandeur.", false]] },
        { titre: "La loi d'Ohm", qcm: [["Comment s'écrit la loi d'Ohm pour un conducteur ohmique ?", ["U = R × I", "U = R + I", "I = U × R", "R = U × I"], 0], ["Quelle est l'unité de la résistance ?", ["L'ohm", "Le volt", "L'ampère", "Le watt"], 0]], vf: [["Le voltmètre se branche en dérivation.", true]] },
        { titre: "La puissance et l'énergie électriques", qcm: [["Comment calcule-t-on la puissance électrique ?", ["P = U × I", "P = U + I", "P = U / I", "P = I − U"], 0], ["Quelle est l'unité de la puissance ?", ["Le watt", "Le joule", "Le newton", "Le volt"], 0]], vf: [["Le kilowattheure est une unité d'énergie.", true]] },
        { titre: "Les réactions chimiques", qcm: [["Comment appelle-t-on les substances de départ d'une réaction chimique ?", ["Les réactifs", "Les produits", "Les catalyseurs", "Les solvants"], 0], ["Au cours d'une réaction chimique, la masse totale :", ["Se conserve", "Double", "Disparaît", "Diminue toujours"], 0]], vf: [["Au cours d'une réaction chimique, les atomes se conservent.", true]] },
        { titre: "Les lentilles", qcm: [["Une lentille convergente a des bords :", ["Minces", "Épais", "Carrés", "Troués"], 0], ["Quelle lentille corrige la myopie ?", ["La lentille divergente", "La lentille convergente", "Le miroir plan", "La vitre"], 0]], vf: [["Une lentille convergente fait converger les rayons lumineux.", true]] },
        { titre: "Le fer et la corrosion", qcm: [["Comment appelle-t-on la corrosion du fer ?", ["La rouille", "La fusion", "La dilution", "La filtration"], 0], ["Quel moyen protège le fer de la rouille ?", ["La peinture", "L'eau", "L'humidité", "Le sel"], 0]], vf: [["Le fer rouille en présence d'air et d'humidité.", true]] },
      ]),
    ],
  },
  {
    id: "2nde", nom: "2nde", cycle: "Secondaire",
    matieres: [
      HG([
        { titre: "L'Afrique précoloniale", qcm: [["Quel empire ouest-africain avait pour capitale Gao ?", ["L'empire songhaï", "L'empire du Ghana", "Le royaume du Kongo", "L'empire zoulou"], 0], ["Quel commerce reliait l'Afrique de l'Ouest au Maghreb ?", ["Le commerce transsaharien", "Le commerce triangulaire", "Le commerce baltique", "Le commerce pacifique"], 0]], vf: [["L'empire du Ghana est antérieur à l'empire du Mali.", true]] },
        { titre: "Le climat et l'eau", qcm: [["Quel fleuve traverse l'ouest du Burkina Faso ?", ["Le Mouhoun", "Le Congo", "Le Nil", "Le Zambèze"], 0]], vf: [["La désertification touche le nord du Burkina Faso.", true]] },
        { titre: "Le partage de l'Afrique", qcm: [["Quelle conférence organise le partage de l'Afrique entre puissances européennes ?", ["Celle de Berlin", "Celle de Yalta", "Celle de Bandung", "Celle de Paris en 1960"], 0], ["En quelles années s'est tenue cette conférence ?", ["1884-1885", "1914-1918", "1939-1945", "1960-1961"], 0]], vf: [["Les peuples africains ont été consultés lors du partage de l'Afrique.", false]] },
        { titre: "La résistance à la colonisation", qcm: [["Quel almamy a résisté à la conquête française en Afrique de l'Ouest ?", ["Samory Touré", "Napoléon", "Cécil Rhodes", "Mussolini"], 0], ["Quel pays africain a vaincu l'Italie à Adoua en 1896 ?", ["L'Éthiopie", "Le Ghana", "Le Mali", "Le Sénégal"], 0]], vf: [["Samory Touré a été capturé en 1898.", true]] },
        { titre: "Les grands ensembles africains", qcm: [["Quel est le plus grand désert chaud du monde ?", ["Le Sahara", "Le Kalahari", "Le Gobi", "Le Namib"], 0], ["Quel est le plus long fleuve d'Afrique ?", ["Le Nil", "Le Niger", "Le Congo", "Le Zambèze"], 0]], vf: [["L'équateur traverse l'Afrique.", true]] },
        { titre: "L'exode rural et l'urbanisation", qcm: [["Qu'est-ce que l'exode rural ?", ["Le départ des ruraux vers les villes", "Le retour en campagne", "La construction de routes", "Une fête traditionnelle"], 0], ["Quel problème peut causer une urbanisation rapide ?", ["Les quartiers précaires", "La disparition de toutes les villes", "Le manque de population", "Moins de besoins en logements"], 0]], vf: [["L'urbanisation désigne la croissance des villes.", true]] },
      ]),
      SVT([
        { titre: "La cellule", qcm: [["Quelle structure contient l'information génétique ?", ["Le noyau", "La membrane", "La paroi", "La vacuole"], 0], ["Quel organite réalise la photosynthèse ?", ["La mitochondrie", "Le chloroplaste", "Le ribosome", "Le noyau"], 1]], vf: [["La cellule est l'unité de base du vivant.", true]] },
        { titre: "Les écosystèmes", qcm: [["Dans une chaîne alimentaire, la plante est :", ["Un producteur", "Un consommateur", "Un décomposeur", "Un prédateur"], 0]], vf: [["La déforestation favorise la biodiversité.", false]] },
        { titre: "La photosynthèse", qcm: [["Quel gaz les plantes absorbent-elles pour la photosynthèse ?", ["Le dioxyde de carbone", "L'azote", "Le méthane", "L'hélium"], 0], ["Quels produits la photosynthèse fournit-elle ?", ["Du glucose et du dioxygène", "Du sel et de l'eau", "Du plastique", "De l'urée"], 0]], vf: [["La photosynthèse se déroule dans les chloroplastes.", true]] },
        { titre: "La respiration cellulaire", qcm: [["Dans quel organite se déroule la respiration cellulaire ?", ["La mitochondrie", "Le noyau", "La vacuole", "Le ribosome"], 0], ["Quelle molécule stocke l'énergie utilisable par la cellule ?", ["L'ATP", "L'ADN", "L'eau", "La cellulose"], 0]], vf: [["La respiration cellulaire utilise du dioxygène et du glucose.", true]] },
        { titre: "La mitose", qcm: [["Combien de cellules filles produit une mitose ?", ["2", "4", "8", "1"], 0], ["La mitose produit des cellules filles :", ["Identiques à la cellule mère", "Très différentes", "Sans noyau", "Sans ADN"], 0]], vf: [["La mitose permet la croissance et le renouvellement des cellules.", true]] },
        { titre: "La biodiversité", qcm: [["Qu'appelle-t-on biodiversité ?", ["La variété des êtres vivants", "Le nombre d'habitants d'un pays", "La quantité d'eau d'un lac", "Un type de sol"], 0], ["Quelle activité menace la biodiversité ?", ["Le braconnage", "La protection des réserves", "Le reboisement", "La création d'aires protégées"], 0]], vf: [["La destruction des habitats menace de nombreuses espèces.", true]] },
      ]),
      PC([
        { titre: "Mouvement et vitesse", qcm: [["Un véhicule parcourt 120 km en 2 h. Sa vitesse moyenne est :", ["30 km/h", "60 km/h", "120 km/h", "240 km/h"], 1], ["L'unité de vitesse dans le Système international est :", ["km/h", "m/s", "m", "s"], 1]], vf: [["Le mouvement dépend du référentiel choisi.", true]] },
        { titre: "La mole", qcm: [["Quel est le symbole de la quantité de matière ?", ["m", "n", "M", "V"], 1]], vf: [["Une mole contient environ 6,02 × 10²³ entités.", true]] },
        { titre: "La structure de l'atome", qcm: [["Quelles particules composent le noyau d'un atome ?", ["Protons et neutrons", "Électrons et neutrons", "Électrons seulement", "Photons"], 0], ["Quelle est la charge électrique d'un électron ?", ["Négative", "Positive", "Nulle", "Variable"], 0]], vf: [["Le numéro atomique Z est égal au nombre de protons.", true]] },
        { titre: "La classification périodique", qcm: [["Comment appelle-t-on la famille du sodium ?", ["Les alcalins", "Les halogènes", "Les gaz nobles", "Les métaux de transition"], 0], ["Les éléments d'une même colonne ont :", ["Des propriétés chimiques voisines", "Le même numéro atomique", "Le même nombre de neutrons", "Des propriétés opposées"], 0]], vf: [["Les éléments sont classés par numéro atomique croissant.", true]] },
        { titre: "La concentration d'une solution", qcm: [["Comment calcule-t-on la concentration molaire ?", ["C = n / V", "C = n × V", "C = V / n", "C = n + V"], 0], ["Quelle est l'unité de la concentration molaire ?", ["mol/L", "g", "L", "m/s"], 0]], vf: [["Diluer une solution diminue sa concentration.", true]] },
        { titre: "Les actions mécaniques", qcm: [["Comment s'écrit le poids d'un corps ?", ["P = m × g", "P = m / g", "P = m + g", "P = g / m"], 0], ["Selon le principe des actions réciproques, si A agit sur B, alors :", ["B agit sur A avec une force opposée", "B n'agit pas sur A", "A disparaît", "B double sa masse"], 0]], vf: [["Une force peut modifier le mouvement d'un corps.", true]] },
      ]),
    ],
  },
  {
    id: "1ere", nom: "1ère", cycle: "Secondaire",
    matieres: [
      HG([
        { titre: "La Première Guerre mondiale", qcm: [["En quelle année commence la Première Guerre mondiale ?", ["1905", "1914", "1918", "1939"], 1], ["Comment appelait-on les soldats africains de l'armée française ?", ["Les tirailleurs sénégalais", "Les cosaques", "Les samouraïs", "Les légionnaires romains"], 0]], vf: [["La révolte de 1915-1916 dans la boucle de la Volta s'opposait au recrutement colonial.", true]] },
        { titre: "L'Union africaine et l'intégration", qcm: [["Où se trouve le siège de l'Union africaine ?", ["Addis-Abeba", "Abuja", "Dakar", "Ouagadougou"], 0]], vf: [["L'Union africaine a remplacé l'OUA en 2002.", true]] },
        { titre: "La crise de 1929 et les régimes totalitaires", qcm: [["Quel événement boursier marque l'année 1929 ?", ["Le krach de Wall Street", "La chute du mur de Berlin", "L'indépendance du Ghana", "La création de l'ONU"], 0], ["Qui dirigeait l'Allemagne nazie ?", ["Hitler", "Staline", "Mussolini", "Churchill"], 0]], vf: [["Mussolini dirigeait l'Italie fasciste.", true]] },
        { titre: "La Seconde Guerre mondiale", qcm: [["Quel événement déclenche la guerre en Europe en 1939 ?", ["L'invasion de la Pologne", "La chute du mur de Berlin", "La crise de Cuba", "La Révolution française"], 0], ["Quelles puissances forment l'Axe ?", ["Allemagne, Italie, Japon", "France, Angleterre, URSS", "États-Unis, Chine, Inde", "Espagne, Portugal, Brésil"], 0]], vf: [["Pearl Harbor est une base américaine attaquée par le Japon en 1941.", true]] },
        { titre: "La guerre froide", qcm: [["Quel mur est tombé en 1989 ?", ["Le mur de Berlin", "La muraille de Chine", "Le mur d'Hadrien", "Le mur de l'Atlantique"], 0], ["Quel pacte militaire regroupait le bloc de l'Ouest ?", ["L'OTAN", "Le Pacte de Varsovie", "L'OUA", "L'ONU"], 0]], vf: [["La crise de Cuba a eu lieu en 1962.", true]] },
        { titre: "Les ressources énergétiques de l'Afrique", qcm: [["Quel pays est un grand producteur de pétrole en Afrique de l'Ouest ?", ["Le Nigéria", "Le Burkina Faso", "Le Niger", "Le Mali"], 0], ["Quelle énergie est renouvelable ?", ["L'énergie solaire", "Le charbon", "Le pétrole", "Le gaz naturel"], 0]], vf: [["Le Burkina Faso dispose d'un fort ensoleillement favorable à l'énergie solaire.", true]] },
      ]),
      SVT([
        { titre: "La génétique", qcm: [["Combien de chromosomes possède une cellule humaine normale ?", ["23", "44", "46", "48"], 2], ["Quelle molécule porte l'information génétique ?", ["Le glucose", "L'ADN", "L'amidon", "Le lipide"], 1]], vf: [["Un gène est une portion d'ADN.", true]] },
        { titre: "Le système nerveux", qcm: [["Quelle cellule transmet le message nerveux ?", ["Le neurone", "Le globule blanc", "L'ovule", "La cellule musculaire"], 0]], vf: [["Le réflexe rotulien met en jeu la moelle épinière.", true]] },
        { titre: "Hormones et glycémie", qcm: [["Quelle hormone produite par le pancréas fait baisser la glycémie ?", ["L'insuline", "L'adrénaline", "La testostérone", "La thyroxine"], 0], ["Quelle est la glycémie normale approximative ?", ["1 g/L", "10 g/L", "0,1 g/L", "5 g/L"], 0]], vf: [["Le diabète se traduit par un excès de glucose dans le sang.", true]] },
        { titre: "Les lois de Mendel", qcm: [["Sur quelle plante Mendel a-t-il travaillé ?", ["Le pois", "Le maïs", "Le mil", "Le manguier"], 0], ["Un individu hétérozygote possède :", ["Deux allèles différents", "Deux allèles identiques", "Un seul chromosome", "Aucun gène"], 0]], vf: [["Un allèle dominant s'exprime même s'il est présent en un seul exemplaire.", true]] },
        { titre: "Les mutations", qcm: [["Comment appelle-t-on une modification de l'ADN ?", ["Une mutation", "Une digestion", "Une pollinisation", "Une fermentation"], 0], ["La drépanocytose est liée à :", ["Une mutation du gène de l'hémoglobine", "Un microbe", "Un manque d'eau", "Un excès de sel"], 0]], vf: [["Toutes les mutations sont dangereuses.", false]] },
        { titre: "Le muscle et l'énergie", qcm: [["Quelle molécule fournit directement l'énergie à la contraction musculaire ?", ["L'ATP", "L'eau", "Le sel", "La cellulose"], 0], ["Quel acide s'accumule lors d'un effort intense avec peu de dioxygène ?", ["L'acide lactique", "L'acide sulfurique", "L'acide chlorhydrique", "L'acide acétique"], 0]], vf: [["Le muscle se contracte sous l'effet d'un influx nerveux moteur.", true]] },
      ]),
      PC([
        { titre: "Énergie et travail", qcm: [["Quelle est l'unité de l'énergie ?", ["Le newton", "Le joule", "Le volt", "Le pascal"], 1], ["La puissance P est égale à :", ["E × t", "E / t", "t / E", "E + t"], 1]], vf: [["L'énergie cinétique dépend de la vitesse.", true]] },
        { titre: "Chimie organique", qcm: [["Quel élément est présent dans tous les composés organiques ?", ["Le carbone", "Le fer", "Le sodium", "Le cuivre"], 0]], vf: [["Le méthane a pour formule CH₄.", true]] },
        { titre: "Les alcanes", qcm: [["Quelle est la formule générale des alcanes ?", ["CnH2n+2", "CnH2n", "CnH2n−2", "CnHn"], 0], ["Quel est le nom de C₂H₆ ?", ["L'éthane", "Le méthane", "Le propane", "Le butane"], 0]], vf: [["Le butane comporte quatre atomes de carbone.", true]] },
        { titre: "Les alcools", qcm: [["Quel groupe caractérise les alcools ?", ["Le groupe hydroxyle −OH", "Le groupe carboxyle −COOH", "Le groupe amine", "Le groupe nitro"], 0], ["Quel alcool est présent dans les boissons alcoolisées ?", ["L'éthanol", "Le méthanol", "Le propanol", "Le butanol"], 0]], vf: [["Le méthanol est toxique.", true]] },
        { titre: "L'oxydoréduction", qcm: [["L'oxydation correspond à :", ["Une perte d'électrons", "Un gain d'électrons", "Un gain de protons", "Une perte de neutrons"], 0], ["Un réducteur est une espèce qui :", ["Cède des électrons", "Capte des électrons", "Capte des protons", "Cède des neutrons"], 0]], vf: [["Une oxydation s'accompagne toujours d'une réduction.", true]] },
        { titre: "Le champ magnétique", qcm: [["Quelle est l'unité du champ magnétique ?", ["Le tesla", "Le volt", "Le watt", "Le newton"], 0], ["Les pôles de même nom de deux aimants :", ["Se repoussent", "S'attirent", "S'annulent", "Fusionnent"], 0]], vf: [["Un courant électrique crée un champ magnétique.", true]] },
      ]),
    ],
  },
  {
    id: "terminale", nom: "Terminale", cycle: "Secondaire",
    matieres: [
      HG([
        { titre: "Les indépendances africaines", qcm: [["Quel pays d'Afrique subsaharienne obtient son indépendance en 1957 ?", ["Le Ghana", "Le Kenya", "L'Angola", "Le Burkina Faso"], 0], ["Quand la Haute-Volta devient-elle Burkina Faso ?", ["1960", "1966", "1984", "1991"], 2]], vf: [["L'année 1960 est appelée « l'année de l'Afrique ».", true]] },
        { titre: "La mondialisation", qcm: [["Quelle organisation régionale regroupe des États d'Afrique de l'Ouest et utilise le franc CFA ?", ["UEMOA", "UE", "ASEAN", "MERCOSUR"], 0]], vf: [["La guerre froide opposait les États-Unis et l'URSS.", true]] },
        { titre: "Les organisations internationales", qcm: [["Combien de membres permanents compte le Conseil de sécurité de l'ONU ?", ["3", "5", "10", "15"], 1], ["Quel texte a créé l'ONU ?", ["La Charte des Nations unies", "Le Traité de Versailles", "L'Acte de Berlin", "Le Pacte de Varsovie"], 0]], vf: [["Le Conseil de sécurité est chargé du maintien de la paix et de la sécurité internationales.", true]] },
        { titre: "La construction européenne", qcm: [["Quel traité a créé l'Union européenne ?", ["Le traité de Rome", "Le traité de Maastricht", "Le traité de Versailles", "Le traité de Berlin"], 1], ["Quelle monnaie est utilisée par de nombreux pays de l'Union européenne ?", ["L'euro", "Le dollar", "Le franc CFA", "Le yen"], 0]], vf: [["L'Union européenne est une organisation d'États européens.", true]] },
        { titre: "Le développement durable", qcm: [["Le développement durable répond aux besoins du présent :", ["Sans compromettre ceux des générations futures", "Sans tenir compte du climat", "En épuisant les ressources", "En ignorant la pauvreté"], 0], ["Quels gaz renforcent l'effet de serre ?", ["Le dioxyde de carbone et le méthane", "L'hélium et l'argon", "Le dioxygène pur", "L'azote pur"], 0]], vf: [["Le réchauffement climatique est lié aux gaz à effet de serre.", true]] },
        { titre: "L'évolution politique du Burkina Faso", qcm: [["Qui fut le premier président de la Haute-Volta indépendante ?", ["Maurice Yaméogo", "Thomas Sankara", "Blaise Compaoré", "Sangoulé Lamizana"], 0], ["Que signifie « Burkina Faso » ?", ["Le pays des hommes intègres", "Le pays des eaux", "La terre rouge", "Le pays du coton"], 0]], vf: [["Thomas Sankara est arrivé au pouvoir en 1983.", true]] },
      ]),
      SVT([
        { titre: "Hérédité et brassage", qcm: [["Quelle division cellulaire produit les gamètes ?", ["La mitose", "La méiose", "La photosynthèse", "La fécondation"], 1], ["Combien de chromosomes contient un gamète humain ?", ["23", "46", "92", "12"], 0]], vf: [["La méiose favorise la diversité génétique.", true]] },
        { titre: "L'immunologie", qcm: [["Quelles cellules produisent les anticorps ?", ["Les plasmocytes", "Les hématies", "Les plaquettes", "Les neurones"], 0]], vf: [["Le VIH infecte les lymphocytes T4.", true]] },
        { titre: "L'évolution des espèces", qcm: [["Quel scientifique a proposé la théorie de la sélection naturelle ?", ["Darwin", "Pasteur", "Mendel", "Newton"], 0], ["Que nous apprennent les fossiles ?", ["Les êtres vivants du passé", "La météo de demain", "Le prix des céréales", "La distance de la Lune"], 0]], vf: [["Les fossiles fournissent des indices sur l'évolution du vivant.", true]] },
        { titre: "La tectonique des plaques", qcm: [["Qui a proposé la théorie de la dérive des continents ?", ["Wegener", "Darwin", "Lavoisier", "Curie"], 0], ["Où se produisent souvent les séismes ?", ["Aux limites des plaques", "Au centre des déserts uniquement", "Dans l'atmosphère", "Dans les nuages"], 0]], vf: [["La lithosphère est découpée en plaques.", true]] },
        { titre: "Le VIH/sida et les IST", qcm: [["Quelle IST est causée par le tréponème pâle ?", ["La syphilis", "Le paludisme", "La rougeole", "Le choléra"], 0], ["Quel moyen réduit le risque de transmission sexuelle du VIH ?", ["Le préservatif", "Le jeûne", "Les antibiotiques seuls", "L'eau chaude"], 0]], vf: [["Les antirétroviraux contrôlent le VIH sans le supprimer complètement.", true]] },
        { titre: "Les biotechnologies et les OGM", qcm: [["Qu'est-ce qu'un OGM ?", ["Un organisme dont le génome a été modifié", "Un animal sauvage", "Un engrais", "Un médicament"], 0], ["Quel domaine utilise le génie génétique ?", ["La production de médicaments", "La construction de routes", "Le tissage", "La poterie"], 0]], vf: [["Le génie génétique permet de transférer un gène d'une espèce à une autre.", true]] },
      ]),
      PC([
        { titre: "Mécanique", qcm: [["La 2e loi de Newton s'écrit :", ["ΣF = m·a", "E = m·c", "P = U·I", "U = R/I"], 0], ["L'accélération de la pesanteur g vaut environ :", ["1 m/s²", "9,8 m/s²", "98 m/s²", "0,98 m/s²"], 1]], vf: [["En chute libre, seul le poids agit sur le corps.", true]] },
        { titre: "Acides et bases", qcm: [["Le pH d'une solution neutre à 25 °C est :", ["0", "5", "7", "14"], 2]], vf: [["Un acide fort se dissocie totalement dans l'eau.", true]] },
        { titre: "Les ondes", qcm: [["Qu'est-ce qu'une onde transporte ?", ["De l'énergie sans transport de matière", "De la matière uniquement", "Des électrons uniquement", "Rien"], 0], ["Quelle relation lie la célérité, la longueur d'onde et la fréquence ?", ["v = λ × f", "v = λ / f", "v = f − λ", "v = λ + f"], 0]], vf: [["Le son ne se propage pas dans le vide.", true]] },
        { titre: "La radioactivité", qcm: [["Quels sont les trois types de rayonnements radioactifs ?", ["α, β et γ", "X, Y et Z", "UV, IR et radio", "A, B et C"], 0], ["Que mesure la demi-vie d'un noyau radioactif ?", ["Le temps pour que la moitié des noyaux se désintègre", "La masse de l'atome", "La vitesse de la lumière", "La charge du noyau"], 0]], vf: [["Le rayonnement gamma est un rayonnement électromagnétique.", true]] },
        { titre: "L'estérification", qcm: [["Quels produits obtient-on par estérification ?", ["Un ester et de l'eau", "Un acide et un sel", "Un alcool et du gaz", "Du sel et de l'eau"], 0], ["Quels réactifs donnent un ester ?", ["Un acide carboxylique et un alcool", "Un sel et une base", "Deux acides", "Deux alcools seulement"], 0]], vf: [["L'estérification est une réaction lente et limitée.", true]] },
        { titre: "La cinétique chimique", qcm: [["Que fait un catalyseur ?", ["Il accélère la réaction", "Il ralentit toujours la réaction", "Il change la masse totale", "Il supprime les réactifs"], 0], ["Quel facteur augmente généralement la vitesse d'une réaction ?", ["La température", "Le froid", "La dilution infinie", "L'absence de réactifs"], 0]], vf: [["Une élévation de température accélère généralement une réaction.", true]] },
      ]),
    ],
  },
];

export const getClasse = (id: string) => CLASSES.find((c) => c.id === id);
export const getMatiere = (c: string, m: string) => getClasse(c)?.matieres.find((x) => x.id === m);
export const TOTAL_QUESTIONS = CLASSES.reduce((n, c) => n + c.matieres.reduce((k, m) => k + m.questions.length, 0), 0);

export function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j]!, r[i]!]; }
  return r;
}
