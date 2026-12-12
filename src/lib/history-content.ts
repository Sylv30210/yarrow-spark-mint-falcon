export type TopicId = "civilisations" | "conflits" | "echanges";
export type QuestionKind = "qcm" | "vrai-faux" | "courte";

export interface RevisionSheet {
  id: string;
  title: string;
  subtitle: string;
  points: string[];
  key: string;
}

export interface Flashcard {
  id: string;
  topic: TopicId;
  front: string;
  back: string;
}

export interface QuizQuestion {
  id: string;
  topic: TopicId;
  kind: QuestionKind;
  difficulty: 1 | 2 | 3;
  prompt: string;
  answer: string;
  options?: string[];
  accepted?: string[];
  explanation: string;
}

export interface TimelineEvent {
  date: string;
  year: number;
  title: string;
  detail: string;
  topic: TopicId;
}

export interface MapPlace {
  id: string;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
  description: string;
  topic: TopicId;
}

export const topics: { id: TopicId; title: string; short: string; color: string }[] = [
  { id: "civilisations", title: "Trois civilisations", short: "Civilisations", color: "blue" },
  { id: "conflits", title: "Conflits et croisades", short: "Conflits", color: "rust" },
  { id: "echanges", title: "Réseaux d’échanges", short: "Échanges", color: "green" },
];

export const definitions: Record<string, string> = {
  Civilisation:
    "Un ensemble territorial dont les habitants partagent des caractéristiques sociales, politiques, religieuses, économiques ou culturelles.",
  "Chrétienté latine":
    "L’Europe occidentale chrétienne du Moyen Âge, qui reconnaît l’autorité du pape, évêque de Rome.",
  Schisme:
    "Une division au sein d’une communauté religieuse. En 1054, la séparation oppose les Églises de Rome et de Constantinople.",
  Califat:
    "Institution qui incarne l’unité musulmane ; le calife est considéré comme le successeur de Mahomet et exerce une autorité politique et religieuse.",
  Croisade:
    "Expédition militaire menée sous l’impulsion de l’Église, notamment pour conquérir ou défendre les lieux saints de Palestine. Le terme s’applique aussi à des campagnes en Espagne et dans le nord de l’Europe.",
  "Ordre militaire":
    "Ordre religieux né dans le contexte des croisades : ses membres suivent une règle religieuse et combattent, comme les Templiers et les Hospitaliers.",
  Jihad:
    "En arabe, « effort ». Le mot peut désigner l’effort spirituel individuel ou, dans un contexte militaire, la guerre menée contre des non-musulmans.",
  "République maritime":
    "Ville italienne gouvernée par une oligarchie et dotée d’une grande puissance commerciale en Méditerranée, comme Venise, Gênes, Pise ou Amalfi.",
  Caravane: "Groupe de marchands qui voyagent ensemble, notamment à travers le désert.",
  Diaspora:
    "Communauté dispersée hors de sa région d’origine, dont les membres entretiennent des liens entre eux et avec cette région.",
  Basileus:
    "Titre grec de l’empereur byzantin, qui concentre l’autorité politique et religieuse.",
  Théocratie:
    "Régime dans lequel le pouvoir politique est considéré comme venant de Dieu.",
  Comptoir:
    "Établissement commercial installé dans un port étranger afin d’y faciliter et d’y contrôler les échanges.",
};

export const revisionSheets: RevisionSheet[] = [
  {
    id: "civilisations",
    title: "Trois civilisations, trois organisations",
    subtitle: "Des rives proches, des pouvoirs et des religions distincts",
    points: [
      "Byzance : empire grec chrétien, capitale Constantinople, dirigé par un basileus ; l’orthodoxie reconnaît le patriarche de Constantinople.",
      "Chrétienté latine : Occident européen, latin et catholique ; le pape siège à Rome, mais les pouvoirs politiques sont morcelés.",
      "Monde musulman : des rives sud et est jusqu’à l’Espagne ; arabe et musulman, il est traversé par des divisions politiques et religieuses.",
      "Ces espaces ne sont pas homogènes : les frontières évoluent et plusieurs États coexistent au sein d’une même civilisation.",
    ],
    key: "Byzance = Constantinople / grec / orthodoxe ; Occident = Rome / latin / pape ; monde musulman = arabe / califes / pluralité d’États.",
  },
  {
    id: "conflicts",
    title: "Des conflits aux motivations multiples",
    subtitle: "Foi, pouvoir et maîtrise des routes se mêlent",
    points: [
      "En 1095, le pape Urbain II appelle à la croisade ; les croisés prennent Jérusalem en 1099 et fondent les États latins d’Orient.",
      "Les croisades suivantes échouent à préserver ces États. En 1204, la quatrième croisade est détournée et Constantinople est mise à sac.",
      "La Reconquista désigne les conquêtes chrétiennes de la péninsule Ibérique, qui s’achèvent en 1492 avec la chute de Grenade.",
      "Religion, rivalités politiques et intérêts économiques expliquent les guerres ; des chrétiens et des musulmans peuvent aussi combattre côte à côte.",
    ],
    key: "1095 appel d’Urbain II · 1099 Jérusalem · 1204 Constantinople · 1212 Las Navas de Tolosa · 1492 Grenade.",
  },
  {
    id: "exchanges",
    title: "Une mer parcourue par les échanges",
    subtitle: "Ports, marchands et diasporas relient les trois rives",
    points: [
      "Les navires latins transportent des matières premières vers Byzance et le monde musulman ; des produits précieux circulent en retour.",
      "Venise, Gênes, Pise et Amalfi s’appuient sur leurs flottes et leurs comptoirs pour relier l’Europe, l’Afrique du Nord, le Proche-Orient et la mer Noire.",
      "Les caravanes musulmanes acheminent des marchandises venues d’Asie centrale, de Chine et d’Inde.",
      "Ports, îles et frontières favorisent les contacts ; la Sicile accueille des communautés chrétiennes, orthodoxes, musulmanes et juives.",
      "Les diasporas juives contribuent au commerce et à la circulation des livres, des savoirs et des techniques.",
    ],
    key: "Une mer de commerce et de contacts, mais aussi un espace stratégique disputé.",
  },
  {
    id: "repères",
    title: "Les dates à savoir",
    subtitle: "Les jalons essentiels du chapitre",
    points: [
      "1054 : séparation des Églises de Rome et de Constantinople.",
      "1095 : Urbain II appelle à la première croisade ; 1099 : prise de Jérusalem.",
      "1144 : Zengi reprend Édesse ; 1187 : Saladin reprend Jérusalem.",
      "1204 : les croisés mettent Constantinople à sac ; 1212 : victoire chrétienne à Las Navas de Tolosa.",
      "1453 : les Ottomans prennent Constantinople ; 1492 : chute de Grenade.",
    ],
    key: "1054 · 1095 · 1099 · 1144 · 1187 · 1204 · 1212 · 1453 · 1492",
  },
  {
    id: "personnages",
    title: "Personnages et pouvoirs",
    subtitle: "Qui agit, et au nom de quelle autorité ?",
    points: [
      "Mahomet (570–632) : sa prédication marque l’émergence de l’islam.",
      "Le calife est considéré comme le successeur de Mahomet ; plusieurs califats se disputent cependant l’autorité.",
      "Urbain II : pape qui appelle à la croisade en 1095.",
      "Zengi et Saladin : dirigeants musulmans qui reprennent respectivement Édesse (1144) et Jérusalem (1187).",
      "Le basileus gouverne Byzance ; le pape dirige l’Église latine ; le patriarche dirige l’Église orthodoxe.",
    ],
    key: "Mahomet · Urbain II · Zengi · Saladin · basileus · calife · pape · patriarche.",
  },
  {
    id: "vocabulaire",
    title: "Le vocabulaire à maîtriser",
    subtitle: "Les notions centrales du cours",
    points: [
      "Croisade : expédition militaire entreprise sous l’impulsion de l’Église.",
      "Jihad : « effort », spirituel ou militaire selon le contexte.",
      "République maritime : cité italienne commerçante et puissante en mer.",
      "Caravane : groupe de marchands voyageant ensemble.",
      "Diaspora : communauté dispersée qui maintient des liens avec son origine.",
    ],
    key: "Savoir définir les notions, mais aussi les replacer dans leur contexte.",
  },
];

export const flashcards: Flashcard[] = [
  { id: "f01", topic: "civilisations", front: "Qu’est-ce qu’une civilisation ?", back: "Un ensemble territorial partageant des caractéristiques sociales, politiques, religieuses, économiques ou culturelles." },
  { id: "f02", topic: "civilisations", front: "Quelle est la capitale de l’Empire byzantin ?", back: "Constantinople, au carrefour de la Méditerranée et de la mer Noire." },
  { id: "f03", topic: "civilisations", front: "Qui gouverne l’Empire byzantin ?", back: "Le basileus, empereur qui concentre l’autorité politique et religieuse." },
  { id: "f04", topic: "civilisations", front: "Quelle langue est utilisée dans l’Empire byzantin ?", back: "Le grec." },
  { id: "f05", topic: "civilisations", front: "Quelle Église est reconnue par les Byzantins ?", back: "L’Église orthodoxe, dirigée par le patriarche de Constantinople." },
  { id: "f06", topic: "civilisations", front: "Que se passe-t-il en 1054 ?", back: "Le schisme sépare les Églises de Rome et de Constantinople." },
  { id: "f07", topic: "civilisations", front: "Quand Constantinople est-elle prise par les Ottomans ?", back: "En 1453, après plusieurs siècles de déclin byzantin." },
  { id: "f08", topic: "civilisations", front: "Qui est à la tête de la chrétienté latine ?", back: "Le pape, évêque de Rome." },
  { id: "f09", topic: "civilisations", front: "Pourquoi parle-t-on d’un Occident politiquement morcelé ?", back: "Il est composé de plusieurs royaumes, empires et républiques indépendants." },
  { id: "f10", topic: "civilisations", front: "Quelles langues écrites distinguent les trois espaces ?", back: "Latin médiéval à l’Ouest, arabe médiéval dans le monde musulman et grec dans l’Empire byzantin." },
  { id: "f11", topic: "civilisations", front: "Qui est considéré comme le successeur de Mahomet ?", back: "Le calife, détenteur d’une autorité politique et religieuse." },
  { id: "f12", topic: "civilisations", front: "Quelles sont les deux grandes divisions de l’islam citées dans le cours ?", back: "Les sunnites et les chiites ; les Kharidjites sont aussi mentionnés." },
  { id: "f13", topic: "civilisations", front: "Quels sont les deux principaux lieux saints de l’islam ?", back: "La Mecque et Médine." },
  { id: "f14", topic: "civilisations", front: "Quels héritages le monde musulman intègre-t-il ?", back: "Des héritages grecs, indiens et perses, en plus de la langue arabe et de l’islam." },
  { id: "f15", topic: "civilisations", front: "Quelles dynasties concurrencent le califat abbasside ?", back: "Entre autres, les Fatimides en Égypte, les Omeyyades de Cordoue, les Seldjoukides et les Ayyoubides." },
  { id: "f16", topic: "conflits", front: "Que signifie « croisade » dans le cours ?", back: "Une expédition militaire lancée sous l’impulsion de l’Église, vers la Terre sainte ou d’autres régions." },
  { id: "f17", topic: "conflits", front: "En quelle année Urbain II appelle-t-il à la croisade ?", back: "En 1095." },
  { id: "f18", topic: "conflits", front: "Quand les croisés prennent-ils Jérusalem ?", back: "En 1099." },
  { id: "f19", topic: "conflits", front: "Que fondent les croisés après la prise de Jérusalem ?", back: "Les États latins d’Orient." },
  { id: "f20", topic: "conflits", front: "Quel est le rôle des Templiers et des Hospitaliers ?", back: "Ces ordres militaires protègent les pèlerins et les États latins d’Orient." },
  { id: "f21", topic: "conflits", front: "Que signifie le mot « jihad » ?", back: "« Effort » en arabe ; il peut être spirituel ou désigner une guerre dans un contexte militaire." },
  { id: "f22", topic: "conflits", front: "Qui reprend Édesse en 1144 ?", back: "Zengi." },
  { id: "f23", topic: "conflits", front: "Qui reprend Jérusalem en 1187 ?", back: "Saladin." },
  { id: "f24", topic: "conflits", front: "Que se passe-t-il à Constantinople en 1204 ?", back: "La quatrième croisade, détournée de son objectif, met la ville à sac." },
  { id: "f25", topic: "conflits", front: "Quel rôle les intérêts vénitiens jouent-ils en 1204 ?", back: "Venise défend ses intérêts commerciaux après la remise en cause de ses privilèges." },
  { id: "f26", topic: "conflits", front: "Qu’appelle-t-on la Reconquista ?", back: "Les conquêtes des États chrétiens d’Espagne et du Portugal contre les États musulmans d’Ibérie." },
  { id: "f27", topic: "conflits", front: "Que se passe-t-il à Las Navas de Tolosa en 1212 ?", back: "Les chrétiens remportent une victoire contre les Almohades, qui accélère leurs conquêtes en Ibérie." },
  { id: "f28", topic: "conflits", front: "Jusqu’à quand l’émirat de Grenade subsiste-t-il ?", back: "Jusqu’en 1492, dernier État musulman de la péninsule Ibérique." },
  { id: "f29", topic: "conflits", front: "Les croisades sont-elles uniquement religieuses ?", back: "Non. Des intérêts politiques et économiques comptent aussi, et les alliances ne suivent pas toujours les religions." },
  { id: "f30", topic: "conflits", front: "Pourquoi les ports et les îles sont-ils disputés ?", back: "Ils commandent des routes et des intérêts commerciaux, et permettent de déplacer soldats et marchandises." },
  { id: "f31", topic: "conflits", front: "Quelles villes italiennes combattent en mer à partir du XIe siècle ?", back: "Venise, Gênes, Pise et Amalfi." },
  { id: "f32", topic: "conflits", front: "Quelle cité est la grande rivale de Venise ?", back: "Gênes, sa principale rivale commerciale et militaire." },
  { id: "f33", topic: "conflits", front: "Qui soutient l’action des Templiers au nom de la guerre sainte ?", back: "Bernard de Clairvaux." },
  { id: "f34", topic: "echanges", front: "Qu’est-ce qu’une république maritime ?", back: "Une ville italienne gouvernée par une oligarchie et dont la puissance commerciale en mer est forte." },
  { id: "f35", topic: "echanges", front: "Quelles sont les quatre républiques maritimes citées ?", back: "Venise, Gênes, Pise et Amalfi." },
  { id: "f36", topic: "echanges", front: "Qu’est-ce qu’un comptoir ?", back: "Un établissement commercial installé dans une ville ou un port étranger." },
  { id: "f37", topic: "echanges", front: "Citez trois comptoirs vénitiens mentionnés dans le cours.", back: "Tunis, Tyr et Rhodes." },
  { id: "f38", topic: "echanges", front: "À quoi sert l’Arsenal de Venise ?", back: "À construire les navires de la flotte vénitienne." },
  { id: "f39", topic: "echanges", front: "Quel avantage les Byzantins accordent-ils aux marchands vénitiens ?", back: "Des privilèges commerciaux et douaniers." },
  { id: "f40", topic: "echanges", front: "Que transportent les Latins vers Byzance et le monde musulman ?", back: "Des matières premières ; des produits précieux repartent vers l’Ouest." },
  { id: "f41", topic: "echanges", front: "D’où viennent des marchandises acheminées par les caravanes musulmanes ?", back: "D’Asie centrale, de Chine et d’Inde." },
  { id: "f42", topic: "echanges", front: "Quels lieux favorisent les contacts entre civilisations ?", back: "Les ports, les îles et les zones frontalières." },
  { id: "f43", topic: "echanges", front: "Quelles communautés coexistent en Sicile ?", back: "Des chrétiens latins, des chrétiens orthodoxes, des musulmans et des juifs." },
  { id: "f44", topic: "echanges", front: "Qu’est-ce qu’une diaspora ?", back: "Une communauté dispersée qui garde des liens avec ses membres et sa région d’origine." },
  { id: "f45", topic: "echanges", front: "Quel rôle les diasporas juives jouent-elles dans les échanges ?", back: "Elles servent d’intermédiaires et de passeurs culturels ; livres et savoirs circulent par leurs réseaux." },
  { id: "f46", topic: "echanges", front: "Citez trois grands ports méditerranéens du chapitre.", back: "Par exemple Venise, Gênes, Barcelone, Constantinople, Alexandrie ou Palerme." },
  { id: "f47", topic: "echanges", front: "Pourquoi Venise est-elle un intermédiaire commercial ?", back: "Ses routes et comptoirs relient l’Europe, l’Afrique du Nord, le Proche-Orient, l’Anatolie et la mer Noire." },
  { id: "f48", topic: "echanges", front: "Les échanges sont-ils seulement commerciaux ?", back: "Non : ils sont aussi humains, culturels et techniques." },
];

function qcm(
  id: string,
  topic: TopicId,
  difficulty: 1 | 2 | 3,
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
): QuizQuestion {
  return { id, topic, kind: "qcm", difficulty, prompt, answer, options: [answer, ...wrong], explanation };
}

function vf(
  id: string,
  topic: TopicId,
  difficulty: 1 | 2 | 3,
  prompt: string,
  isTrue: boolean,
  explanation: string,
): QuizQuestion {
  return { id, topic, kind: "vrai-faux", difficulty, prompt, answer: isTrue ? "Vrai" : "Faux", options: ["Vrai", "Faux"], explanation };
}

function short(
  id: string,
  topic: TopicId,
  difficulty: 1 | 2 | 3,
  prompt: string,
  answer: string,
  accepted: string[],
  explanation: string,
): QuizQuestion {
  return { id, topic, kind: "courte", difficulty, prompt, answer, accepted, explanation };
}

export const quizQuestions: QuizQuestion[] = [
  qcm("q01", "civilisations", 1, "Quelle ville est la capitale de l’Empire byzantin ?", "Constantinople", ["Rome", "Alexandrie", "Jérusalem"], "Constantinople est le centre politique de l’Empire byzantin."),
  qcm("q02", "civilisations", 1, "Comment appelle-t-on l’empereur byzantin ?", "Le basileus", ["Le calife", "Le doge", "Le patriarche"], "Le basileus concentre le pouvoir politique et religieux."),
  vf("q03", "civilisations", 1, "L’Empire byzantin est de langue grecque et de religion chrétienne.", true, "Le grec et le christianisme orthodoxe caractérisent l’Empire byzantin."),
  short("q04", "civilisations", 1, "En quelle année le schisme sépare-t-il les Églises de Rome et de Constantinople ?", "1054", ["1054"], "Le schisme de 1054 marque la séparation entre chrétiens latins et orthodoxes."),
  qcm("q05", "civilisations", 2, "Qui dirige l’Église de la chrétienté latine ?", "Le pape à Rome", ["Le patriarche à Constantinople", "Le calife à Bagdad", "Le basileus à Jérusalem"], "Le pape, évêque de Rome, est l’autorité religieuse de la chrétienté latine."),
  vf("q06", "civilisations", 1, "La chrétienté latine forme un empire politiquement unifié.", false, "L’Occident est politiquement morcelé en royaumes, empires et républiques."),
  qcm("q07", "civilisations", 2, "Quelle langue écrite est associée à la chrétienté latine ?", "Le latin médiéval", ["Le grec ancien", "L’arabe médiéval", "Le persan"], "Le cours distingue latin médiéval, arabe médiéval et grec ancien."),
  qcm("q08", "civilisations", 1, "Qui est considéré comme le successeur de Mahomet ?", "Le calife", ["Le basileus", "Le pape", "Le doge"], "Le calife est investi d’une autorité politique et religieuse."),
  vf("q09", "civilisations", 1, "Les sunnites et les chiites sont deux courants de l’islam.", true, "Le cours rappelle que le monde musulman connaît des divisions religieuses."),
  short("q10", "civilisations", 1, "Quelles sont les deux villes saintes citées pour l’islam ?", "La Mecque et Médine", ["la mecque et medine", "la mecque medine", "mecca et medina"], "La Mecque et Médine sont les deux centres religieux mentionnés dans le cours."),
  qcm("q11", "civilisations", 2, "Quelle dynastie gouverne le califat abbasside entre 750 et 1258 ?", "Les Abbassides", ["Les Fatimides", "Les Omeyyades de Cordoue", "Les Ayyoubides"], "Le califat abbasside perd progressivement du pouvoir au profit d’autres dynasties."),
  qcm("q12", "civilisations", 2, "Quel califat rival se trouve en Égypte ?", "Le califat fatimide", ["Le califat abbasside", "L’Empire byzantin", "Le royaume de Grenade"], "Les Fatimides établissent un califat concurrent en Égypte."),
  vf("q13", "civilisations", 2, "Le monde musulman médiéval est politiquement unifié sous un seul calife.", false, "Plusieurs dynasties et califats se concurrencent."),
  qcm("q14", "civilisations", 2, "Quelles influences le monde musulman intègre-t-il, selon le cours ?", "Grecs, Indiens et Perses", ["Uniquement romaines", "Vikings et celtes", "Aucune influence extérieure"], "Le cours souligne ses héritages grecs, indiens et perses."),
  short("q15", "civilisations", 2, "Quel est le nom grec de l’empereur byzantin ?", "Basileus", ["basileus"], "Le basileus détient l’autorité impériale à Byzance."),
  qcm("q16", "civilisations", 2, "Quelle religion est officielle dans l’Empire byzantin ?", "Le christianisme orthodoxe", ["Le catholicisme latin", "L’islam sunnite", "Le judaïsme"], "Les Byzantins reconnaissent le patriarche de Constantinople."),
  vf("q17", "civilisations", 2, "La chrétienté latine reconnaît le pape, évêque de Rome.", true, "C’est le principal point commun religieux de cet ensemble."),
  qcm("q18", "civilisations", 2, "Où se situe principalement l’Empire byzantin au Moyen Âge ?", "Dans les Balkans et en Asie Mineure", ["En Scandinavie et dans les îles Britanniques", "Au Maghreb et en Ibérie", "En Gaule et en Germanie"], "Le tableau du cours situe Byzance au nord-est de la Méditerranée."),
  short("q19", "civilisations", 2, "Quel événement met fin à l’Empire byzantin en 1453 ?", "La prise de Constantinople par les Ottomans", ["prise de constantinople par les ottomans", "la prise de constantinople", "prise de constantinople"], "Les Ottomans prennent la capitale byzantine en 1453."),
  vf("q20", "civilisations", 2, "Le pape tente progressivement d’imposer son autorité aux princes européens.", true, "L’autorité pontificale se renforce au sein d’une chrétienté politiquement divisée."),
  qcm("q21", "civilisations", 2, "Qui prêche l’islam entre 570 et 632 ?", "Mahomet", ["Saladin", "Urbain II", "Zengi"], "Le cours donne les dates 570–632 pour Mahomet."),
  vf("q22", "civilisations", 3, "Les Seldjoukides sont une dynastie d’origine turque.", true, "Les Seldjoukides font partie des dynasties qui gagnent en pouvoir dans le monde musulman."),
  qcm("q23", "civilisations", 3, "Quelle dynastie d’origine kurde est citée dans le cours ?", "Les Ayyoubides", ["Les Abbassides", "Les Fatimides", "Les Omeyyades"], "Les Ayyoubides sont cités parmi les dynasties d’origine kurde."),
  short("q24", "civilisations", 3, "Comment nomme-t-on la division d’une communauté religieuse ?", "Un schisme", ["schisme"], "Un schisme est une division au sein d’une communauté religieuse."),
  vf("q25", "civilisations", 3, "La Méditerranée met en contact trois civilisations aux organisations politiques identiques.", false, "Les pouvoirs, les langues et les structures religieuses diffèrent entre les trois espaces."),
  qcm("q26", "conflits", 1, "En quelle année Urbain II appelle-t-il à la croisade ?", "1095", ["1054", "1144", "1212"], "L’appel d’Urbain II est lancé en 1095."),
  short("q27", "conflits", 1, "En quelle année les croisés prennent-ils Jérusalem ?", "1099", ["1099"], "La prise de Jérusalem par les croisés a lieu en 1099."),
  qcm("q28", "conflits", 1, "Quel est l’objectif principal annoncé de la première croisade ?", "Conquérir la Terre sainte et permettre le pèlerinage", ["Prendre Constantinople aux Byzantins", "Conquérir la Sicile", "Défendre Venise contre Gênes"], "L’appel vise les lieux saints de Palestine, notamment Jérusalem."),
  vf("q29", "conflits", 2, "Des rois et des empereurs conduisent la première croisade après l’appel de 1095.", false, "Le cours précise qu’aucun roi ni empereur ne part avec les seigneurs européens."),
  qcm("q30", "conflits", 1, "Que fondent les croisés après la prise de Jérusalem ?", "Les États latins d’Orient", ["Le califat fatimide", "L’Empire ottoman", "La république de Gênes"], "Les croisés établissent des États latins au Proche-Orient."),
  qcm("q31", "conflits", 2, "Quel est le rôle des ordres militaires en Orient ?", "Protéger les pèlerins et les États latins", ["Lever l’impôt pour les califes", "Diriger le commerce de la mer Noire", "Élire le patriarche"], "Les Templiers et les Hospitaliers sont à la fois religieux et combattants."),
  vf("q32", "conflits", 2, "Les Templiers sont un ordre militaire.", true, "Le cours les cite comme exemple d’ordre religieux et combattant."),
  short("q33", "conflits", 2, "Quel chef reprend Édesse en 1144 ?", "Zengi", ["zengi"], "Zengi reprend Édesse en 1144."),
  short("q34", "conflits", 2, "Quel dirigeant reprend Jérusalem en 1187 ?", "Saladin", ["saladin"], "Saladin reconquiert Jérusalem en 1187."),
  qcm("q35", "conflits", 2, "Que se passe-t-il lors de la quatrième croisade en 1204 ?", "Constantinople est mise à sac", ["Jérusalem est prise pour la première fois", "Grenade tombe aux mains des chrétiens", "Le schisme prend fin"], "Détournés de leur objectif, les croisés attaquent Constantinople, pourtant chrétienne."),
  vf("q36", "conflits", 3, "La quatrième croisade est détournée de ses objectifs initiaux.", true, "Des intérêts politiques et commerciaux, notamment vénitiens, contribuent au détournement."),
  qcm("q37", "conflits", 2, "Comment appelle-t-on la longue reconquête chrétienne de la péninsule Ibérique ?", "La Reconquista", ["Le schisme", "La diaspora", "Le jihad"], "La Reconquista s’étend entre le XIe et le XVe siècle."),
  short("q38", "conflits", 2, "En quelle année la bataille de Las Navas de Tolosa a-t-elle lieu ?", "1212", ["1212"], "La victoire chrétienne de 1212 accélère la conquête de la péninsule."),
  qcm("q39", "conflits", 2, "Contre qui les chrétiens remportent-ils la bataille de Las Navas de Tolosa ?", "Les Almohades", ["Les Seldjoukides", "Les Fatimides", "Les Ottomans"], "Les Almohades sont vaincus en 1212."),
  short("q40", "conflits", 2, "Jusqu’à quelle année l’émirat musulman de Grenade subsiste-t-il ?", "1492", ["1492"], "Grenade est le dernier État musulman ibérique jusqu’en 1492."),
  qcm("q41", "conflits", 3, "Quel religieux soutient l’action des Templiers ?", "Bernard de Clairvaux", ["Urbain II", "Mahomet", "Le patriarche de Constantinople"], "Bernard de Clairvaux soutient la guerre sainte menée par les Templiers."),
  vf("q42", "conflits", 3, "Tous les conflits entre chrétiens et musulmans sont uniquement religieux.", false, "Les rivalités de pouvoir et les intérêts économiques sont également déterminants."),
  qcm("q43", "conflits", 3, "Quelle puissance domine encore largement la Méditerranée jusqu’au XIe siècle ?", "L’Empire byzantin", ["Venise", "Le royaume de Grenade", "L’Empire ottoman"], "La domination byzantine est remise en cause par les raids et la piraterie."),
  qcm("q44", "conflits", 2, "Pourquoi les villes italiennes s’affirment-elles en mer à partir du XIe siècle ?", "Pour défendre et développer leurs intérêts commerciaux", ["Pour mettre fin au commerce méditerranéen", "Pour déplacer le siège du pape", "Pour unifier l’Empire byzantin"], "Ports et routes ont une forte valeur économique et stratégique."),
  vf("q45", "conflits", 3, "Des soldats chrétiens et musulmans peuvent parfois combattre dans le même camp.", true, "Les alliances sont aussi politiques : elles ne suivent pas toujours les appartenances religieuses."),
  qcm("q46", "conflits", 3, "Quelle autre motivation explique les rivalités entre Venise et Gênes ?", "Le contrôle du commerce et des routes maritimes", ["Le choix du calife", "La rivalité entre Rome et Constantinople", "La conquête de Grenade"], "Venise et Gênes sont des rivales commerciales et militaires."),
  short("q47", "conflits", 3, "Quel mot arabe signifie littéralement « effort » ?", "Jihad", ["jihad"], "Le jihad peut avoir un sens spirituel ou militaire selon le contexte."),
  vf("q48", "conflits", 2, "La piraterie et les razzias remettent en cause la domination byzantine en mer.", true, "Le cours les cite comme facteurs de conflictualité avant le XIe siècle."),
  qcm("q49", "conflits", 3, "Pourquoi la Méditerranée est-elle un espace stratégique pour les armées ?", "La mer permet de déplacer rapidement des soldats, des armes et des marchandises", ["Elle interdit tout déplacement de grande ampleur", "Elle ne possède aucun port", "Elle est éloignée des routes de commerce"], "La voie maritime transporte efficacement des hommes et des cargaisons."),
  short("q50", "conflits", 3, "En quelle année les Ottomans prennent-ils Constantinople ?", "1453", ["1453"], "La prise de Constantinople en 1453 met fin à l’Empire byzantin."),
  qcm("q51", "echanges", 1, "Quelles villes sont des républiques maritimes ?", "Venise, Gênes, Pise et Amalfi", ["Rome, Paris, Londres et Tolède", "Tunis, Tyr, Rhodes et Jérusalem", "Palerme, Alexandrie, Cordoue et Grenade"], "Ces quatre villes italiennes sont citées comme républiques maritimes."),
  vf("q52", "echanges", 1, "Une caravane est un groupe de marchands voyageant ensemble.", true, "Les caravanes permettent notamment les échanges à travers les espaces désertiques."),
  qcm("q53", "echanges", 1, "Que désigne une diaspora ?", "Une communauté dispersée qui garde des liens entre ses membres", ["Une flotte de navires de guerre", "Un impôt payé dans les ports", "Un ordre de chevaliers"], "La diaspora juive est un exemple central du cours."),
  short("q54", "echanges", 2, "Citez un comptoir vénitien mentionné dans le cours.", "Tunis, Tyr ou Rhodes", ["tunis", "tyr", "rhodes"], "Venise installe des comptoirs à Tunis, Tyr et Rhodes."),
  qcm("q55", "echanges", 2, "Quel établissement vénitien construit les navires ?", "L’Arsenal", ["Le patriarcat", "Le califat", "Le forum"], "L’Arsenal est un chantier naval majeur de Venise."),
  vf("q56", "echanges", 2, "Les Byzantins accordent des avantages commerciaux et douaniers aux Vénitiens.", true, "Ces privilèges facilitent le commerce vénitien dans l’Empire."),
  qcm("q57", "echanges", 2, "Quels produits les Latins fournissent-ils principalement aux Byzantins et aux musulmans ?", "Des matières premières", ["Uniquement des armes", "Des livres imprimés", "Des épices produites en Europe"], "Le cours oppose les matières premières latines aux produits précieux venus d’Orient."),
  qcm("q58", "echanges", 1, "D’où viennent les marchandises acheminées par les caravanes musulmanes ?", "D’Asie centrale, de Chine et d’Inde", ["Du nord de l’Europe uniquement", "De l’Atlantique", "Des îles Britanniques"], "Les réseaux musulmans relient la Méditerranée aux espaces asiatiques."),
  short("q59", "echanges", 2, "Citez une grande ville portuaire méditerranéenne du chapitre.", "Venise, Gênes, Barcelone, Constantinople, Alexandrie ou Palerme", ["venise", "genes", "barcelone", "constantinople", "alexandrie", "palerme"], "Ces ports s’enrichissent grâce aux échanges."),
  qcm("q60", "echanges", 2, "Quels lieux sont particulièrement des espaces de contact ?", "Les ports, les îles et les frontières", ["Les seuls espaces de montagne", "Les capitales uniquement", "Les déserts sans routes"], "Ces espaces servent de points de passage entre territoires."),
  vf("q61", "echanges", 2, "La Sicile peut accueillir des communautés chrétiennes, orthodoxes, musulmanes et juives.", true, "Le cours présente la Sicile comme un espace de coexistence et d’influences culturelles."),
  qcm("q62", "echanges", 3, "Quel rôle les diasporas juives jouent-elles dans le chapitre ?", "Des intermédiaires commerciaux et des passeurs culturels", ["Elles commandent toutes les flottes", "Elles gouvernent l’Empire byzantin", "Elles mettent fin au commerce"], "Leurs liens transmettent des livres et des savoirs entre communautés."),
  vf("q63", "echanges", 2, "Les échanges en Méditerranée sont seulement commerciaux.", false, "Ils sont aussi humains, culturels et techniques."),
  qcm("q64", "echanges", 2, "Quels espaces Venise relie-t-elle par ses routes maritimes ?", "Europe, Afrique du Nord, Proche-Orient, Anatolie et mer Noire", ["Atlantique, Baltique et Scandinavie uniquement", "Inde et Chine sans escale", "Rome et Paris uniquement"], "Les routes vénitiennes relient plusieurs rives et prolongent les réseaux terrestres."),
  vf("q65", "echanges", 3, "Les marchands vénitiens commercent uniquement avec des États chrétiens.", false, "Venise commerce avec des États de différentes religions et alliances."),
  qcm("q66", "echanges", 3, "Pourquoi les ports méditerranéens s’enrichissent-ils ?", "Ils concentrent les échanges entre les différentes rives", ["Ils remplacent toutes les routes terrestres", "Ils interdisent les comptoirs", "Ils sont à l’écart des circulations"], "Les grandes villes portuaires sont des lieux d’échange et de redistribution."),
  short("q67", "echanges", 2, "Quelle ville est la principale rivale commerciale et militaire de Venise ?", "Gênes", ["genes", "genoa"], "Venise et Gênes s’affrontent pour la maîtrise des échanges."),
  vf("q68", "echanges", 3, "Venise peut utiliser la force militaire pour protéger ses intérêts commerciaux.", true, "La flotte de guerre et les conquêtes territoriales soutiennent sa domination."),
  qcm("q69", "echanges", 3, "Quel lieu de Sicile témoigne d’influences architecturales variées ?", "Les palais et lieux de culte", ["Les seuls arsenaux", "Les champs de bataille", "Les caravanes du désert"], "Décors islamiques, mosaïques orthodoxes et images chrétiennes coexistent."),
  short("q70", "echanges", 3, "Citez une forme d’échange non commercial du chapitre.", "Échange humain, culturel ou technique", ["humain", "culturel", "technique", "echanges humains", "echanges culturels", "echanges techniques"], "Les circulations concernent aussi les personnes, les connaissances et les techniques."),
  qcm("q71", "echanges", 3, "Quel avantage les républiques maritimes tirent-elles du transport des croisés ?", "Elles renforcent leur place dans les routes et les échanges", ["Elles abandonnent leurs flottes", "Elles obtiennent le califat", "Elles déplacent le siège du patriarche"], "Le transport des croisés contribue à asseoir la domination maritime italienne."),
  vf("q72", "echanges", 3, "Le commerce méditerranéen relie des territoires au-delà des trois rives de la mer.", true, "Les caravanes et les ports connectent aussi l’Asie centrale, l’Inde et la Chine."),
  qcm("q73", "echanges", 3, "Quel outil rend possible le transport de lourdes cargaisons sur de longues distances en Méditerranée ?", "La navigation maritime", ["Le déplacement à pied uniquement", "Les routes de montagne", "Les pèlerinages terrestres seuls"], "La voie maritime transporte de grandes quantités de marchandises et de personnes."),
  short("q74", "echanges", 2, "Nommez une communauté qui sert de passeur culturel dans le cours.", "La diaspora juive", ["diaspora juive", "les juifs", "communautes juives"], "Les réseaux juifs font circuler livres et savoirs entre les civilisations."),
  vf("q75", "echanges", 3, "Le commerce peut créer des rencontres pacifiques entre des communautés en conflit ailleurs.", true, "Ports et îles sont des lieux de contacts où les échanges dépassent parfois les oppositions politiques."),
];

export const timelineEvents: TimelineEvent[] = [
  { date: "IVe siècle", year: 395, title: "Partition de l’Empire romain", detail: "L’Empire romain d’Orient est à l’origine de l’Empire byzantin, centré ensuite sur Constantinople.", topic: "civilisations" },
  { date: "570–632", year: 570, title: "Mahomet", detail: "La prédication de Mahomet marque l’émergence de l’islam et précède les conquêtes musulmanes.", topic: "civilisations" },
  { date: "750–1258", year: 750, title: "Califat abbasside", detail: "Le califat abbasside perd progressivement de son pouvoir au profit de dynasties concurrentes.", topic: "civilisations" },
  { date: "1054", year: 1054, title: "Schisme entre Rome et Constantinople", detail: "La séparation entre les Églises d’Occident et d’Orient s’affirme ; les chrétiens orientaux sont orthodoxes.", topic: "civilisations" },
  { date: "1095", year: 1095, title: "Appel d’Urbain II", detail: "Le pape appelle les seigneurs d’Occident à partir en croisade vers la Terre sainte.", topic: "conflits" },
  { date: "1099", year: 1099, title: "Prise de Jérusalem", detail: "Les croisés prennent Jérusalem et fondent les États latins d’Orient.", topic: "conflits" },
  { date: "XIe–XIIIe siècles", year: 1100, title: "Essor des républiques maritimes", detail: "Venise, Gênes, Pise et Amalfi étendent leur commerce et leur puissance navale.", topic: "echanges" },
  { date: "1144", year: 1144, title: "Zengi reprend Édesse", detail: "La prise d’Édesse relance la mobilisation autour des États latins d’Orient.", topic: "conflits" },
  { date: "1187", year: 1187, title: "Saladin reprend Jérusalem", detail: "La reconquête de Jérusalem par Saladin mobilise l’idée du jihad.", topic: "conflits" },
  { date: "1204", year: 1204, title: "Sac de Constantinople", detail: "Détournée de son objectif, la quatrième croisade s’attaque à la capitale byzantine, notamment dans un contexte de rivalités commerciales.", topic: "conflits" },
  { date: "1212", year: 1212, title: "Las Navas de Tolosa", detail: "La victoire des royaumes chrétiens contre les Almohades accélère la conquête de la péninsule Ibérique.", topic: "conflits" },
  { date: "XIIe–XIIIe siècles", year: 1300, title: "Recul des États latins d’Orient", detail: "Les croisades échouent progressivement à maintenir les États latins face à la réorganisation des pouvoirs musulmans.", topic: "conflits" },
  { date: "1453", year: 1453, title: "Prise de Constantinople", detail: "Les Ottomans prennent la capitale byzantine ; l’empire disparaît après plusieurs siècles de déclin.", topic: "civilisations" },
  { date: "1492", year: 1492, title: "Chute de Grenade", detail: "La fin de l’émirat de Grenade clôt la Reconquista dans la péninsule Ibérique.", topic: "conflits" },
];

export const mapPlaces: MapPlace[] = [
  { id: "venise", name: "Venise", region: "Chrétienté latine", latitude: 45.44, longitude: 12.32, description: "République maritime, réseau de comptoirs et flotte puissante ; l’Arsenal construit ses navires.", topic: "echanges" },
  { id: "genes", name: "Gênes", region: "Chrétienté latine", latitude: 44.41, longitude: 8.93, description: "Grande puissance maritime et principale rivale commerciale et militaire de Venise.", topic: "echanges" },
  { id: "pise", name: "Pise", region: "Chrétienté latine", latitude: 43.72, longitude: 10.4, description: "République maritime italienne active dans les échanges méditerranéens.", topic: "echanges" },
  { id: "rome", name: "Rome", region: "Chrétienté latine", latitude: 41.9, longitude: 12.5, description: "Siège du pape, autorité religieuse de la chrétienté latine.", topic: "civilisations" },
  { id: "barcelone", name: "Barcelone", region: "Chrétienté latine", latitude: 41.39, longitude: 2.17, description: "Grand port de la rive nord-ouest, enrichi par les échanges.", topic: "echanges" },
  { id: "grenade", name: "Grenade", region: "Monde musulman", latitude: 37.18, longitude: -3.6, description: "Dernier émirat musulman de la péninsule Ibérique jusqu’en 1492.", topic: "conflits" },
  { id: "cordoue", name: "Cordoue", region: "Monde musulman", latitude: 37.89, longitude: -4.78, description: "Centre du califat omeyyade de Cordoue dans la péninsule Ibérique.", topic: "civilisations" },
  { id: "palermo", name: "Palerme", region: "Espace de contact", latitude: 38.12, longitude: 13.36, description: "Port de Sicile, île-carrefour où se rencontrent plusieurs communautés.", topic: "echanges" },
  { id: "tunis", name: "Tunis", region: "Monde musulman", latitude: 36.81, longitude: 10.18, description: "Port d’Afrique du Nord où Venise installe un comptoir.", topic: "echanges" },
  { id: "constantinople", name: "Constantinople", region: "Empire byzantin", latitude: 41.01, longitude: 28.98, description: "Capitale de l’Empire byzantin, prise par les croisés en 1204 puis par les Ottomans en 1453.", topic: "civilisations" },
  { id: "rhodes", name: "Rhodes", region: "Espace de contact", latitude: 36.43, longitude: 28.22, description: "Île et point de passage en Méditerranée orientale, avec un comptoir vénitien.", topic: "echanges" },
  { id: "alexandrie", name: "Alexandrie", region: "Monde musulman", latitude: 31.2, longitude: 29.92, description: "Grand port du sud-est méditerranéen, centre du commerce et de la circulation des marchandises.", topic: "echanges" },
  { id: "jerusalem", name: "Jérusalem", region: "Espace de contact", latitude: 31.78, longitude: 35.22, description: "Lieu saint en Palestine, pris par les croisés en 1099 puis repris par Saladin en 1187.", topic: "conflits" },
  { id: "tyr", name: "Tyr", region: "Espace de contact", latitude: 33.27, longitude: 35.2, description: "Port du Proche-Orient cité parmi les comptoirs vénitiens.", topic: "echanges" },
];

export const courseParts = [
  {
    id: "civilisations" as const,
    title: "Trois civilisations autour d’une même mer",
    intro: "Au Moyen Âge, la Méditerranée met en présence la chrétienté latine, le monde musulman et l’Empire byzantin. Ces ensembles partagent un espace, mais pas les mêmes langues, pouvoirs ni centres religieux.",
    sections: [
      { title: "Byzance, un empire grec chrétien", body: "Issu de l’Empire romain d’Orient, l’Empire byzantin est centré sur Constantinople. Le basileus y concentre les pouvoirs politique et religieux. De langue grecque, l’empire adopte le christianisme orthodoxe et reconnaît le patriarche de Constantinople. En 1054, le schisme entérine la séparation avec l’Église de Rome. Défait par les Seldjoukides à la fin du XIe siècle puis affaibli par les croisés au début du XIIIe siècle, l’empire disparaît après la prise de Constantinople par les Ottomans en 1453." },
      { title: "La chrétienté latine, unie par le pape mais morcelée", body: "L’Europe occidentale chrétienne reconnaît l’autorité du pape, installé à Rome. Cette unité religieuse ne signifie pas l’unité politique : royaumes, empire et républiques coexistent. À partir du XIe siècle, la croissance démographique et économique renforce les princes et l’emprise commerciale occidentale sur la Méditerranée." },
      { title: "Le monde musulman, un espace pluriel", body: "Après la prédication de Mahomet (570–632), les conquêtes musulmanes atteignent les rives sud et est de la Méditerranée et une partie de l’Ibérie. Sunnites, chiites et Kharidjites se distinguent ; les Abbassides, Fatimides, Omeyyades de Cordoue, Seldjoukides et Ayyoubides se partagent les pouvoirs. L’arabe et l’islam fédèrent un monde qui intègre aussi des héritages grecs, indiens et perses." },
    ],
    dates: ["1054 — schisme entre Rome et Constantinople", "1453 — prise de Constantinople par les Ottomans"],
    people: ["Mahomet", "Le basileus", "Le calife", "Le pape", "Le patriarche de Constantinople"],
    notions: ["Civilisation", "Chrétienté latine", "Schisme", "Califat", "Basileus", "Théocratie"],
  },
  {
    id: "conflits" as const,
    title: "Une Méditerranée traversée par les conflits",
    intro: "Les ports, les îles et les routes maritimes concentrent les échanges et les intérêts stratégiques. Les guerres sont souvent présentées en termes religieux, mais s’expliquent aussi par des rivalités politiques et commerciales.",
    sections: [
      { title: "Une mer stratégique", body: "La Méditerranée permet de déplacer de grandes quantités de marchandises, de soldats et d’armes. Les routes et les ports attisent les rivalités. Jusqu’au XIe siècle, Byzance domine encore largement la mer, malgré les razzias et la piraterie. Puis les villes italiennes — Venise, Gênes, Pise et Amalfi — s’imposent dans les conflits maritimes." },
      { title: "Croisades et Reconquista", body: "En 1095, Urbain II appelle les seigneurs d’Occident à libérer les lieux saints. Jérusalem est prise en 1099 et les États latins d’Orient sont fondés. Huit autres croisades sont organisées aux XIIe et XIIIe siècles pour défendre ces États, mais les désunions entre croisés et la montée en puissance des États musulmans conduisent à leur échec. En 1204, la quatrième croisade se détourne de son objectif et met Constantinople à sac. En Ibérie, la Reconquista se poursuit du XIe au XVe siècle. La victoire de Las Navas de Tolosa (1212) accélère les conquêtes chrétiennes ; Grenade subsiste jusqu’en 1492." },
      { title: "Au-delà des motifs religieux", body: "Les croisades et la Reconquista mobilisent la foi, et le jihad peut aussi servir à rassembler des forces, comme lors de la reprise d’Édesse par Zengi en 1144 ou de Jérusalem par Saladin en 1187. Pourtant, des soldats chrétiens et musulmans peuvent combattre ensemble. Les intérêts de Venise à Constantinople en 1204 ou ses rivalités avec Gênes montrent le poids des enjeux politiques et économiques." },
    ],
    dates: ["1095 — appel d’Urbain II", "1099 — prise de Jérusalem", "1144 — Zengi reprend Édesse", "1187 — Saladin reprend Jérusalem", "1204 — sac de Constantinople", "1212 — Las Navas de Tolosa", "1492 — chute de Grenade"],
    people: ["Urbain II", "Zengi", "Saladin", "Bernard de Clairvaux"],
    notions: ["Croisade", "Ordre militaire", "Jihad"],
  },
  {
    id: "echanges" as const,
    title: "Une mer de contacts et d’échanges",
    intro: "La Méditerranée relie les rives nord, sud et est à de vastes réseaux terrestres. La circulation des produits s’accompagne de contacts humains et culturels.",
    sections: [
      { title: "Des réseaux commerciaux actifs", body: "Les Latins exportent des matières premières vers Byzance et le monde musulman, qui fournissent en retour des produits précieux. Venise, Gênes, Barcelone, Constantinople, Alexandrie et Palerme s’enrichissent. Les caravanes relient le monde musulman à l’Asie centrale, la Chine et l’Inde ; les villes maritimes italiennes contrôlent une part croissante des routes." },
      { title: "Venise, une puissance maritime", body: "Installée dans une lagune, Venise s’appuie sur son Arsenal, ses navires et ses comptoirs — notamment à Tunis, Tyr et Rhodes. Les privilèges commerciaux et douaniers accordés par les Byzantins facilitent son activité. Elle commerce avec des États de différentes religions, mais défend ses intérêts par la force et affronte sa rivale Gênes." },
      { title: "Des espaces de rencontre", body: "Ports, îles et frontières favorisent les contacts entre communautés. En Sicile, sous des souverains normands ou musulmans, coexistent chrétiens latins, orthodoxes, musulmans et juifs ; l’architecture porte la trace de ces influences. Les diasporas juives jouent un rôle de passeurs : leurs réseaux contribuent à la circulation des livres, des savoirs et des techniques." },
    ],
    dates: ["XIe–XIIIe siècles — essor des républiques maritimes"],
    people: ["Marchands et marins des républiques maritimes"],
    notions: ["République maritime", "Comptoir", "Caravane", "Diaspora"],
  },
];

