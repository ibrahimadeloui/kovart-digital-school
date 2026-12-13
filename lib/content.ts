export const site = {
  name: "Kovart Digital School",
  company: "Kovart Digital Studios",
  short: "KDS",
  founded: 2021,
  city: "Porto-Novo, Bénin",
  slogan: "Quand l’avenir vous ouvre ses portes.",
  phoneDisplay: "01 50 43 72 15",
  phoneTel: "+2290150437215",
  whatsappNumber: "2290150437215",
  whatsapp:
    "https://wa.me/2290150437215?text=" +
    encodeURIComponent(
      "Bonjour KOVART DIGITAL (KDS), je souhaite avoir des informations sur vos offres et formations.",
    ),
  maps: "https://www.google.com/maps/search/?api=1&query=EPP+Houinvi%C3%A9-Djassin+Porto-Novo+B%C3%A9nin",
  address: [
    "Porto-Novo, Quartier Houinvié",
    "Maison R+1 peinte en gris et blanc",
    "En face de l’EPP Houinvié-Djassin",
  ],
  mission:
    "Accompagner les clients dans la valorisation de leur image, la production de contenus professionnels et le développement de compétences pratiques.",
  vision:
    "Devenir une référence au Bénin et en Afrique dans la création audiovisuelle, la communication digitale et la formation aux métiers créatifs.",
  positioning:
    "Un partenaire créatif qui réunit production audiovisuelle, communication digitale et formation professionnelle.",
};

export function whatsappFor(topic: string) {
  return (
    "https://wa.me/2290150437215?text=" +
    encodeURIComponent(
      `Bonjour KDS, je souhaite des informations sur la formation « ${topic} ».`,
    )
  );
}

export function whatsappQuoteFor(offer: string) {
  return (
    "https://wa.me/2290150437215?text=" +
    encodeURIComponent(
      `Bonjour KOVART DIGITAL STUDIOS, je souhaite demander un devis pour : « ${offer} ».`,
    )
  );
}

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos & PDG" },
  { href: "/kds-studios", label: "KDS Studios" },
  { href: "/kds-school", label: "KDS School" },
  { href: "/kds-medias", label: "KDS Medias" },
  { href: "/actualites", label: "Activités" },
  { href: "/contact", label: "Contact / Devis" },
] as const;

export const poles = [
  {
    num: "01",
    slug: "kds-studios",
    name: "KDS Studios",
    tag: "Production audiovisuelle",
    href: "/kds-studios",
    cta: "Explorer le studio & les réalisations",
    summary:
      "Photographie professionnelle, production vidéo, prises de vues aériennes par drone (stabilisé & FPV), design graphique et création de contenus à fort impact.",
    highlights: [
      "Photographie corporate, portraits & événementiel",
      "Films institutionnels, spots publicitaires & reportages",
      "Drone stabilisé & FPV, immobilier & valorisation de sites",
      "Identité visuelle, chartes graphiques & contenus social media",
    ],
  },
  {
    num: "02",
    slug: "kds-school",
    name: "KDS School",
    tag: "Formation professionnelle",
    href: "/kds-school",
    cta: "Découvrir les 7 filières",
    summary:
      "Centre de formation pratique aux métiers de l’audiovisuel et du numérique à Porto-Novo : formations certifiées, masterclass, bourses Women Empowerment et Imole Kids.",
    highlights: [
      "7 filières orientées pratique en salle et sur le terrain",
      "Programme Women Empowerment : 10 bourses annuelles pour les femmes",
      "Programme vacances Imole Kids pour les 10–13 ans",
      "Soutenances, stages pratiques et Gala Les Étoiles de KDS",
    ],
  },
  {
    num: "03",
    slug: "kds-medias",
    name: "KDS Medias",
    tag: "La vitrine des talents audiovisuels",
    href: "/kds-medias",
    cta: "Découvrir nos offres médias",
    summary:
      "Stratégie digitale, gestion de réseaux sociaux, reportages, interviews, podcasts et couverture médiatique pour valoriser les marques, talents et institutions.",
    highlights: [
      "Gestion social media & stratégie de communication digitale",
      "Interviews, portraits, reportages & podcasts éditoriaux",
      "Couverture médiatique complète d’événements",
      "Formules Starter, Business, Premium & Institutionnelle",
    ],
  },
] as const;

export const ceoBio = {
  name: "Koudousse Moustapha",
  roleBadge: "Fondateur de Kovart Digital Studios · Promoteur de Kovart Digital School",
  titles: [
    "Entrepreneur",
    "Photographe professionnel",
    "Producteur audiovisuel",
    "Télépilote de drone",
    "Formateur",
  ],
  portraitSrc: "/images/pdg-koudousse-moustapha.jpg",
  portraitAlt:
    "Portrait de Koudousse Moustapha, Fondateur de Kovart Digital Studios et Promoteur de Kovart Digital School.",
  actionSrc: "/images/formateur.jpg",
  actionAlt:
    "Koudousse Moustapha animant une séance de formation à Kovart Digital School à Porto-Novo.",
  duoSrc: "/images/studios/gnsd-pdg-et-invitee.jpg",
  duoAlt:
    "Koudousse Moustapha lors d’une masterclass entrepreneuriale et digitale à Kovart Digital School.",
  intro:
    "Koudousse Moustapha est un entrepreneur et professionnel béninois de l’audiovisuel, fondateur de Kovart Digital Studios et promoteur de Kovart Digital School. Son parcours est celui d’un homme qui a su transformer les difficultés en opportunités et faire d’une passion le point de départ d’une ambition entrepreneuriale et sociale.",
  milestones: [
    {
      year: "2015",
      title: "Baccalauréat & Architecture à Lagos",
      detail:
        "Formation en architecture bâtiment chez Damatrix Limited (Lagos, Nigeria), où il intègre déjà la photographie pour documenter le terrain.",
    },
    {
      year: "2019",
      title: "Photographe professionnel & Télépilote",
      detail:
        "Déploiement professionnel en photographie, reportage, production audiovisuelle et pilotage de drone stabilisé & FPV.",
    },
    {
      year: "2021",
      title: "Obtention du CQM & Fondation de KDS",
      detail:
        "Certificat de Qualification aux Métiers (CQM) et création de Kovart Digital Studios à Porto-Novo, Bénin.",
    },
    {
      year: "2022",
      title: "Lauréat Union Européenne au Bénin",
      detail:
        "Distingué du Prix du meilleur photographe décerné par l’Union européenne au Bénin.",
    },
    {
      year: "2023",
      title: "Prix international François Sergy",
      detail:
        "Récompensé par une distinction internationale majeure dans le domaine du photojournalisme.",
    },
  ],
  partners: ["Forum des Médias (FOMECAF)", "ONG Mata Yara", "CETA au Bénin", "Union européenne au Bénin (Lauréat 2022)"],
  chapters: [
    {
      eyebrow: "01 — Genèse & résilience",
      heading: "De l’architecture à Lagos à la maîtrise professionnelle de l’image",
      paragraphs: [
        "Après l’obtention de son baccalauréat en 2015, il poursuit ses études au Nigeria, précisément à Lagos, où il entreprend une formation en architecture bâtiment au sein de Damatrix Limited. Durant ses deux années de formation, il se distingue par son sérieux, son dynamisme et son intérêt particulier pour les réalités du terrain. Là où les exercices académiques se limitaient souvent aux rapports écrits, il prend l’initiative d’intégrer des photographies pour illustrer ses observations et documenter ses travaux pratiques. Cette approche, appréciée par ses encadreurs, révèle déjà son sens de l’observation et son rapport particulier à l’image.",
        "Cependant, confronté à des difficultés financières qui ne lui permettent pas de poursuivre sa troisième année, il doit interrompre son parcours en architecture. C’est dans cette période de remise en question qu’une autre passion prend progressivement forme : la photographie.",
        "Ce qui commence comme un intérêt personnel devient peu à peu un véritable projet professionnel. Déterminé à acquérir les compétences nécessaires, il s’engage dans un parcours de professionnalisation, suit une formation aux métiers de l’audiovisuel et obtient en 2021 son Certificat de Qualification aux Métiers (CQM). Il complète ensuite son apprentissage par de nombreuses formations spécialisées, notamment en prise de vue, traitement et retouche d’images, avec une attention particulière portée à la maîtrise des outils professionnels.",
        "Photographe professionnel depuis 2019, il développe progressivement son expertise dans la photographie, le reportage, la production audiovisuelle et les prises de vues aériennes par drone, notamment en pilotage stabilisé et FPV.",
        "Son professionnalisme lui permet de collaborer avec différentes organisations, entreprises et institutions. Il intervient notamment dans le cadre de projets photographiques et audiovisuels pour le Forum des Médias (FOMECAF), l’ONG Mata Yara et le CETA au Bénin.",
        "Son travail est également distingué à plusieurs reprises. En 2022, il est lauréat du prix du meilleur photographe décerné par l’Union européenne au Bénin. En 2023, il reçoit le Prix François Sergy, une distinction internationale dans le domaine du photojournalisme.",
      ],
    },
    {
      eyebrow: "02 — Bâtir & transmettre",
      heading: "De la passion à l’entrepreneuriat",
      paragraphs: [
        "En 2021, animé par la volonté de donner une dimension plus structurée à son expertise, il fonde Kovart Digital Studios, une entreprise spécialisée dans la production audiovisuelle et la communication digitale, basée à Porto-Novo, au Bénin.",
        "À travers cette structure, il ambitionne de proposer des solutions créatives et professionnelles aux entreprises, institutions, organisations et particuliers, tout en développant une équipe de jeunes professionnels capables de répondre aux exigences du marché.",
        "Mais pour lui, construire une entreprise ne suffit pas. Il faut également construire les compétences qui permettront à toute une génération de faire évoluer le secteur.",
        "C’est dans cette perspective qu’il développe Kovart Digital School, un centre de formation consacré aux métiers de l’audiovisuel et du numérique. Son objectif est de transmettre des compétences pratiques, rapprocher les apprenants des réalités professionnelles et favoriser leur insertion dans un secteur en pleine évolution.",
      ],
    },
    {
      eyebrow: "03 — Impact social",
      heading: "Women Empowerment : faire une place aux femmes dans l’audiovisuel",
      paragraphs: [
        "Au fil de ses expériences dans la photographie et la production audiovisuelle, Koudousse Moustapha fait un constat : les femmes restent encore insuffisamment représentées dans plusieurs métiers techniques et créatifs du secteur.",
        "Pourtant, il est convaincu que leur sensibilité artistique, leur créativité et leur potentiel peuvent contribuer considérablement à l’évolution du cinéma et de l’industrie audiovisuelle.",
        "C’est cette conviction qui le conduit à initier Women Empowerment, un programme de bourses destiné à favoriser l’accès des jeunes femmes défavorisées aux métiers de l’audiovisuel.",
        "Le programme offre chaque année une opportunité de formation gratuite à dix bénéficiaires, qui peuvent choisir leur spécialisation parmi trois filières : la photographie, la vidéographie et le graphisme design.",
        "Au-delà de la formation, cette initiative porte une ambition plus profonde : permettre aux femmes de développer leur autonomie, d’acquérir des compétences professionnelles et de prendre pleinement leur place dans la construction de l’industrie créative africaine.",
      ],
    },
    {
      eyebrow: "04 — Horizon",
      heading: "Une vision qui dépasse les frontières",
      paragraphs: [
        "Aujourd’hui, Koudousse Moustapha ne souhaite pas simplement être reconnu comme un bon photographe ou un entrepreneur du numérique. Il aspire à devenir un modèle pour les jeunes générations et à participer activement à la construction d’une industrie audiovisuelle solide, structurée et capable de traverser les générations.",
        "Sa vision est de contribuer à élever le cinéma béninois et africain, de favoriser l’émergence de nouveaux talents, de professionnaliser les métiers de l’image et de créer des opportunités économiques durables autour de la créativité.",
        "Pour lui, le véritable succès ne se mesure pas uniquement aux réalisations personnelles, mais aussi à ce que l’on construit, aux personnes que l’on accompagne et à l’héritage que l’on laisse.",
      ],
    },
  ],
  signatureQuote:
    "De l’architecture à la photographie, de la photographie à l’entrepreneuriat, et de l’entrepreneuriat à la transmission, son parcours traduit une conviction : une passion peut devenir un métier, un métier peut devenir une entreprise et une entreprise peut devenir le point de départ d’une industrie.",
};

export const filieres = [
  {
    num: "01",
    title: "Photographie",
    text: "Prise de vue, exposition, composition, maîtrise de la lumière, retouche professionnelle et pratique en studio.",
    modules: ["Exposition & cadrage", "Éclairage studio & extérieur", "Retouche & colorimétrie", "Reportage & portrait corporate"],
  },
  {
    num: "02",
    title: "Vidéographie — Cadrage et montage",
    text: "Cadrage, tournage, prise de son, montage rythmé et postproduction complète, du brief au film final.",
    modules: ["Cadrage & mouvements caméra", "Prise de son & lumière vidéo", "Montage & étalonnage", "Réalisation terrain"],
  },
  {
    num: "03",
    title: "Design graphique",
    text: "Conception graphique, outils de création, identité visuelle, chartes et supports de communication imprimés et digitaux.",
    modules: ["Suite créative professionnelle", "Logo & charte graphique", "Affiches, flyers & brochures", "Visuels de marque & social media"],
  },
  {
    num: "04",
    title: "Développement web",
    text: "Conception, création et gestion de sites web modernes et responsives avec une pratique guidée en salle.",
    modules: ["Architecture HTML/CSS/JS", "Interfaces modernes & responsive", "Mise en ligne & administration", "Projets web concrets"],
  },
  {
    num: "05",
    title: "Community management",
    text: "Stratégie digitale, ligne éditoriale, animation de communautés et gestion professionnelle des réseaux sociaux.",
    modules: ["Calendrier éditorial", "Copywriting & engagement", "Gestion de pages & campagnes", "Analyse de performances"],
  },
  {
    num: "06",
    title: "Création de contenu",
    text: "Storytelling, formats courts (Reels, TikTok, Shorts), production agile et diffusion de contenus engageants.",
    modules: ["Storytelling & scénarisation", "Tournage mobile & caméra", "Montage dynamique formats courts", "Stratégie de diffusion"],
  },
  {
    num: "07",
    title: "Pilotage de drone",
    text: "Pilotage de drones stabilisés et FPV, cadrage aérien, règles de sécurité et usages professionnels de la vue du ciel.",
    modules: ["Prise en main & sécurité aérienne", "Pilotage stabilisé photo/vidéo", "Initiation FPV dynamique", "Captation immobilière & événementielle"],
  },
] as const;

export const schoolFormats = [
  {
    title: "Formations professionnelles longues",
    detail: "Parcours complets certifiés avec projets pratiques, soutenance devant jury et remise d’attestation au Gala Les Étoiles de KDS.",
  },
  {
    title: "Formations accélérées & spécialisées",
    detail: "Modules intensifs ciblés pour monter rapidement en compétence sur un outil ou un métier précis.",
  },
  {
    title: "Masterclass & Ateliers pratiques",
    detail: "Sessions animées par Koudousse Moustapha et des experts invités (équipement pro, art oratoire, santé, création de contenu).",
  },
  {
    title: "Formations entreprises & institutions",
    detail: "Accompagnement sur mesure pour renforcer l’autonomie créative et digitale des équipes.",
  },
  {
    title: "Programme Bourses Women Empowerment",
    detail: "10 bourses gratuites offertes chaque année aux jeunes femmes en photographie, vidéographie et graphisme design.",
  },
  {
    title: "Programme Vacances Imole Kids",
    detail: "Éveil créatif, numérique, sorties pédagogiques et touristiques dédiés aux enfants et adolescents (10–13 ans).",
  },
] as const;

export const studiosServices = [
  {
    num: "01",
    title: "Photographie professionnelle",
    subtitle: "Sublimer votre image institutionnelle, commerciale et événementielle",
    description:
      "Des prises de vues soignées en studio ou sur site, pensées pour valoriser vos dirigeants, vos équipes, vos produits et vos temps forts.",
    deliverables: [
      "Photographie corporate et institutionnelle",
      "Portraits professionnels et portraits de dirigeants",
      "Photographie événementielle (conférences, galas, séminaires)",
      "Photographie publicitaire, commerciale et de produits",
      "Photographie immobilière, architecture et espaces",
      "Photographie de mode, beauté, scolaire, familiale & studio",
    ],
  },
  {
    num: "02",
    title: "Production vidéo",
    subtitle: "Raconter, convaincre et marquer les esprits en mouvement",
    description:
      "De l’écriture au montage final, KDS Studios réalise des productions audiovisuelles haute définition adaptées à la diffusion TV, web et événementielle.",
    deliverables: [
      "Films institutionnels et films de présentation d’entreprise",
      "Films et spots publicitaires",
      "Reportages et documentaires de terrain",
      "Couverture vidéo d’événements & captation multicaméra",
      "Interviews, témoignages et portraits vidéo",
      "Clips promotionnels et vidéos réseaux sociaux",
    ],
  },
  {
    num: "03",
    title: "Services drones (Stabilisé & FPV)",
    subtitle: "Prendre de la hauteur avec des perspectives aériennes spectaculaires",
    description:
      "Pilotage professionnel par télépilote qualifié pour offrir des vues aériennes inédites, fluides ou immersives selon les conditions opérationnelles et autorisations.",
    deliverables: [
      "Prises de vues aériennes photo et vidéo haute résolution",
      "Photographie et vidéo immobilières & foncières",
      "Captation aérienne d’événements d’envergure",
      "Valorisation touristique, architecturale et de sites",
      "Plans drones stabilisés et vols immersifs FPV",
    ],
  },
  {
    num: "04",
    title: "Graphisme & identité visuelle",
    subtitle: "Construire une signature visuelle forte, cohérente et mémorable",
    description:
      "Conception de systèmes visuels complets et de supports imprimés ou numériques alignés sur l’ambition de votre marque.",
    deliverables: [
      "Création de logo et refonte d’identité visuelle",
      "Charte graphique complète",
      "Affiches, flyers, dépliants et brochures",
      "Catalogues, rapports et supports institutionnels",
      "Visuels créatifs pour campagnes et réseaux sociaux",
    ],
  },
  {
    num: "05",
    title: "Création de contenus digitaux",
    subtitle: "Captiver votre audience sur les plateformes contemporaines",
    description:
      "Production régulière de formats courts, rythmés et éditorialisés pour nourrir la visibilité et l’engagement de votre marque.",
    deliverables: [
      "Reels Instagram, TikTok et YouTube Shorts",
      "Capsules vidéo pédagogiques et contenus éditoriaux",
      "Storytelling de marque et coulisses métiers",
      "Contenus publicitaires et promotionnels prêts à diffuser",
    ],
  },
] as const;

export type StudioWorkCategory =
  | "Tous"
  | "Conférences & Digital"
  | "Sensibilisation & Impact"
  | "Portraits & Direction"
  | "Studio & Académie";

export type StudioWork = {
  id: string;
  src: string;
  title: string;
  category: Exclude<StudioWorkCategory, "Tous">;
  project: string;
  year: string;
  orientation: "portrait" | "landscape";
  description: string;
};

export const studioCategories: StudioWorkCategory[] = [
  "Tous",
  "Conférences & Digital",
  "Sensibilisation & Impact",
  "Portraits & Direction",
  "Studio & Académie",
];

export const studiosWorks: StudioWork[] = [
  {
    id: "gnsd-01",
    src: "/images/studios/gnsd-vue-ensemble-salle.jpg",
    title: "Masterclass Entrepreneuriat & Architecture Web",
    category: "Conférences & Digital",
    project: "Reportage GNSD · KDS Porto-Novo",
    year: "2025",
    orientation: "landscape",
    description:
      "Couverture photographique grand angle d’une session interactive dédiée aux sites e-commerce et applications SaaS.",
  },
  {
    id: "oct-01",
    src: "/images/studios/octobre-rose-projection.jpg",
    title: "Sensibilisation Santé & Prévention — Octobre Rose",
    category: "Sensibilisation & Impact",
    project: "Campagne Octobre Rose · KDS",
    year: "2025",
    orientation: "landscape",
    description:
      "Reportage événementiel lors de la conférence de sensibilisation féminine avec support visuel didactique.",
  },
  {
    id: "gnsd-02",
    src: "/images/studios/gnsd-portrait-intervenante.jpg",
    title: "Portrait Éditorial d’Intervenante",
    category: "Portraits & Direction",
    project: "Reportage GNSD · KDS Studios",
    year: "2025",
    orientation: "portrait",
    description:
      "Cadrage portrait lumineux mettant en valeur la prestance et l’art oratoire en situation réelle de conférence.",
  },
  {
    id: "gnsd-03",
    src: "/images/studios/gnsd-photo-famille-studio.jpg",
    title: "Photo Officielle sous Fond Studio KDS",
    category: "Studio & Académie",
    project: "Studio KDS · Houinvié",
    year: "2025",
    orientation: "landscape",
    description:
      "Prise de vue de groupe en configuration studio avec éclairage professionnel et fonds déroulants KDS.",
  },
  {
    id: "oct-02",
    src: "/images/studios/octobre-rose-message.jpg",
    title: "Prise de Parole Engagée — Octobre Rose",
    category: "Sensibilisation & Impact",
    project: "Campagne Octobre Rose · KDS",
    year: "2025",
    orientation: "portrait",
    description:
      "Captation sur le vif de l’intervenante principale lors de la journée de sensibilisation santé.",
  },
  {
    id: "gnsd-04",
    src: "/images/studios/gnsd-pdg-et-invitee.jpg",
    title: "Rencontre & Leadership — Direction KDS",
    category: "Portraits & Direction",
    project: "Kovart Digital Studios",
    year: "2025",
    orientation: "portrait",
    description:
      "Portrait officiel réunissant Koudousse Moustapha et l’intervenante invitée à l’issue de la masterclass.",
  },
  {
    id: "gnsd-05",
    src: "/images/studios/gnsd-echange-etudiants.jpg",
    title: "Immersion & Dialogue avec les Apprenants",
    category: "Conférences & Digital",
    project: "Reportage GNSD · KDS",
    year: "2025",
    orientation: "landscape",
    description:
      "Restitution fidèle de l’énergie et de la participation active au cœur de la salle de formation.",
  },
  {
    id: "oct-03",
    src: "/images/studios/octobre-rose-groupe.jpg",
    title: "Mobilisation Collective — Octobre Rose",
    category: "Sensibilisation & Impact",
    project: "Octobre Rose · Porto-Novo",
    year: "2025",
    orientation: "landscape",
    description:
      "Photo commémorative réunissant intervenante, encadreurs et étudiants engagés autour de la prévention.",
  },
  {
    id: "gnsd-06",
    src: "/images/studios/gnsd-demo-mobile.jpg",
    title: "Démonstration Mobile & Création Digitale",
    category: "Conférences & Digital",
    project: "Reportage GNSD · KDS Studios",
    year: "2025",
    orientation: "landscape",
    description:
      "Gros plan narratif illustrant les usages mobiles et numériques enseignés lors des ateliers.",
  },
  {
    id: "oct-04",
    src: "/images/studios/octobre-rose-etudiante.jpg",
    title: "Regard d’Apprenante — Série Portraits KDS",
    category: "Portraits & Direction",
    project: "Octobre Rose · KDS",
    year: "2025",
    orientation: "portrait",
    description:
      "Portrait naturel tout en douceur mettant à l’honneur la jeunesse féminine formée à KDS.",
  },
  {
    id: "gnsd-07",
    src: "/images/studios/gnsd-conference-web.jpg",
    title: " Stratégie E-Commerce & Applications SaaS",
    category: "Conférences & Digital",
    project: "Reportage GNSD · KDS",
    year: "2025",
    orientation: "landscape",
    description:
      "Reportage corporate valorisant la transmission de compétences web et entrepreneuriales.",
  },
  {
    id: "oct-05",
    src: "/images/studios/octobre-rose-explications.jpg",
    title: "Pédagogie Visuelle & Prévention Santé",
    category: "Sensibilisation & Impact",
    project: "Masterclass Santé · KDS",
    year: "2025",
    orientation: "landscape",
    description:
      "Équilibre d’exposition entre l’oratrice et l’écran de projection haute définition en conférence.",
  },
  {
    id: "gnsd-08",
    src: "/images/studios/gnsd-energie-masterclass.jpg",
    title: "L’Art Oratoire en Mouvement",
    category: "Portraits & Direction",
    project: "Reportage GNSD · KDS Studios",
    year: "2025",
    orientation: "landscape",
    description:
      "Instant décisif capturant l’enthousiasme, la gestuelle et la force de conviction face au public.",
  },
  {
    id: "studio-01",
    src: "/images/atelier.jpg",
    title: "Maîtrise des Téléobjectifs Pro en Studio",
    category: "Studio & Académie",
    project: "Atelier Pratique KDS",
    year: "2024",
    orientation: "portrait",
    description:
      "Prise en main d’optiques professionnelles série L lors des séances pratiques encadrées.",
  },
  {
    id: "oct-06",
    src: "/images/studios/octobre-rose-ouverture.jpg",
    title: "Tribune d’Ouverture — Sensibilisation",
    category: "Sensibilisation & Impact",
    project: "Octobre Rose · KDS",
    year: "2025",
    orientation: "landscape",
    description:
      "Cadrage institutionnel d’ouverture de conférence avec maîtrise des couleurs et des contrastes.",
  },
  {
    id: "gnsd-09",
    src: "/images/studios/gnsd-expression-oratrice.jpg",
    title: "Silhouette & Présence Scénique",
    category: "Portraits & Direction",
    project: "Reportage GNSD · KDS",
    year: "2025",
    orientation: "portrait",
    description:
      "Portrait vertical éditorial réalisé en lumière maîtrisée lors de l’intervention à Houinvié.",
  },
  {
    id: "oct-07",
    src: "/images/studios/octobre-rose-questions.jpg",
    title: "Temps d’Échanges & Questions-Réponses",
    category: "Sensibilisation & Impact",
    project: "Octobre Rose · KDS",
    year: "2025",
    orientation: "landscape",
    description:
      "Narration visuelle d’un moment d’écoute et de dialogue direct avec les participants.",
  },
  {
    id: "studio-02",
    src: "/images/evenement.jpg",
    title: "Panel d’Intervenants & Professionnels de l’Image",
    category: "Studio & Académie",
    project: "Événementiel KDS",
    year: "2025",
    orientation: "portrait",
    description:
      "Couverture photo des jurys, formateurs et invités lors des grands rendez-vous de KDS.",
  },
  {
    id: "oct-08",
    src: "/images/studios/octobre-rose-jeunesse.jpg",
    title: "Portrait d’Étudiant en Lumière Naturelle",
    category: "Portraits & Direction",
    project: "Vie Étudiante KDS",
    year: "2025",
    orientation: "portrait",
    description:
      "Rendu colorimétrique fidèle et bokeh doux caractéristique des productions portrait KDS Studios.",
  },
  {
    id: "gnsd-10",
    src: "/images/studios/gnsd-focus-discours.jpg",
    title: "Focus & Conviction",
    category: "Conférences & Digital",
    project: "Reportage GNSD · KDS",
    year: "2025",
    orientation: "portrait",
    description:
      "Plan rapproché valorisant l’intensité du regard et la précision du message transmis.",
  },
  {
    id: "oct-09",
    src: "/images/studios/octobre-rose-ecoute-1.jpg",
    title: "Concentration en Salle de Conférence",
    category: "Sensibilisation & Impact",
    project: "Octobre Rose · KDS",
    year: "2025",
    orientation: "portrait",
    description:
      "Captation discrète au téléobjectif préservant l’authenticité des émotions du public.",
  },
  {
    id: "studio-03",
    src: "/images/promotion.jpg",
    title: "Photographie Officielle de Promotion",
    category: "Studio & Académie",
    project: "Soutenances & Promotions KDS",
    year: "2025",
    orientation: "landscape",
    description:
      "Portrait collectif devant photocall officiel Kovart Digital School à Porto-Novo.",
  },
  {
    id: "oct-10",
    src: "/images/studios/octobre-rose-participant.jpg",
    title: "Portrait Reportage — Public Invité",
    category: "Portraits & Direction",
    project: "Reportage Événementiel KDS",
    year: "2025",
    orientation: "portrait",
    description:
      "Qualité constante sur chaque portrait individuel réalisé durant nos couvertures d’événements.",
  },
  {
    id: "studio-04",
    src: "/images/salle.jpg",
    title: "Cadre de Formation & Studio Académique",
    category: "Studio & Académie",
    project: "Campus Houinvié · Porto-Novo",
    year: "2025",
    orientation: "landscape",
    description:
      "Vue d’ensemble de l’espace pédagogique KDS en face de l’EPP Houinvié-Djassin.",
  },
];

export const mediasCapabilities = [
  "Gestion et animation professionnelle des réseaux sociaux",
  "Stratégie de communication digitale sur mesure",
  "Création régulière de contenus photo et vidéo pour entreprises",
  "Production de vidéos publicitaires et films institutionnels",
  "Interviews, portraits, reportages de terrain et podcasts",
  "Couverture médiatique complète d’événements",
  "Campagnes digitales multicanales et valorisation de marques",
  "Conseil et communication institutionnelle",
] as const;

export const mediasOffers = [
  {
    badge: "Offre 01",
    name: "Communication Starter",
    target: "Jeunes entreprises, entrepreneurs & initiatives locales",
    summary:
      "Présence digitale structurée, création de contenus essentiels et accompagnement de base pour lancer votre visibilité avec rigueur.",
    includes: [
      "Structuration et harmonisation des pages sociales",
      "Création de visuels et capsules photo/vidéo essentiels",
      "Calendrier éditorial mensuel clair",
      "Accompagnement conseil de proximité",
    ],
  },
  {
    badge: "Offre 02 · Populaire",
    name: "Communication Business",
    target: "PME, commerces, écoles & marques en croissance",
    summary:
      "Gestion régulière de vos réseaux sociaux et production continue de contenus audiovisuels pour convertir votre audience en clients.",
    includes: [
      "Animation régulière et modération de communauté",
      "Tournages photo & vidéo périodiques sur site",
      "Formats courts dynamiques (Reels, TikTok, Shorts)",
      "Bilan d’audience et recommandations mensuelles",
    ],
    featured: true,
  },
  {
    badge: "Offre 03",
    name: "Communication Premium",
    target: "Grandes entreprises, marques ambitieuses & organisations",
    summary:
      "Stratégie 360°, production audiovisuelle haut de gamme (studio, multicaméra, drone) et pilotage digital renforcé.",
    includes: [
      "Direction artistique et stratégie éditoriale complète",
      "Productions vidéo corporate, spots & prises de vues drone",
      "Gestion digitale multicanale et campagnes sponsorisées",
      "Équipe dédiée KDS Studios + KDS Medias",
    ],
  },
  {
    badge: "Offre 04",
    name: "Couverture Événementielle",
    target: "Conférences, séminaires, lancements, galas & cérémonies",
    summary:
      "Photos, vidéos, captation, interviews à chaud et contenus de valorisation livrés rapidement pour amplifier l’écho de votre événement.",
    includes: [
      "Reportage photographique haute définition",
      "Aftermovie officiel & capsules réseaux sociaux",
      "Interviews d’intervenants et témoignages participants",
      "Option prise de vue aérienne par drone",
    ],
  },
  {
    badge: "Offre 05",
    name: "Communication Institutionnelle",
    target: "Institutions publiques, ONG, projets de développement & fondations",
    summary:
      "Conseil, valorisation d’impact sur le terrain, documentaires et contenus institutionnels respectant vos standards éditoriaux.",
    includes: [
      "Reportages et documentaires de projets de terrain",
      "Portraits de bénéficiaires et études d’impact visuelles",
      "Supports graphiques institutionnels & rapports illustrés",
      "Couverture protocolaire et médiatique",
    ],
  },
] as const;

export const packsPhares = [
  {
    num: "01",
    pole: "KDS Studios",
    title: "Pack Image Professionnelle",
    description:
      "Portraits officiels de dirigeants, photographie d’équipe, photographie corporate et reportage au cœur de vos locaux.",
  },
  {
    num: "02",
    pole: "KDS Studios & Medias",
    title: "Pack Visibilité Entreprise",
    description:
      "Film de présentation d’entreprise, spots vidéo publicitaires et déclinaisons de contenus digitaux prêts à diffuser.",
  },
  {
    num: "03",
    pole: "KDS Studios · Drone",
    title: "Pack Drone & Immobilier",
    description:
      "Photographies aériennes, vidéos immobilières stabilisées ou FPV et mise en valeur architecturale de terrains et bâtiments.",
  },
  {
    num: "04",
    pole: "KDS Medias",
    title: "Pack Communication Digitale",
    description:
      "Stratégie éditoriale, animation continue de vos réseaux sociaux et production régulière de visuels et vidéos.",
  },
  {
    num: "05",
    pole: "KDS School",
    title: "Pack Formation Professionnelle",
    description:
      "Formations longues certifiées, modules courts spécialisés, perfectionnement d’équipes et masterclass métiers.",
  },
  {
    num: "06",
    pole: "KDS Studios & Medias",
    title: "Pack Couverture Événementielle",
    description:
      "Photographie, captation vidéo, interviews, vue drone et livrables post-événement pour maximiser votre rayonnement.",
  },
] as const;

export type KdsActivity = {
  year: 2024 | 2025;
  num: string;
  date: string;
  title: string;
  subtitle?: string;
  audience: string;
  lead: string;
  tag: string;
  image?: string;
};

export const kdsActivities: KdsActivity[] = [
  // 2025 (12 activités officielles)
  {
    year: 2025,
    num: "12",
    date: "20 Décembre 2025",
    title: "Gala « Les Étoiles de KDS » & Remise d’attestations",
    audience: "Étudiants et grand public",
    lead: "Koudousse Moustapha",
    tag: "Gala & Certification",
    image: "/images/promotion.jpg",
  },
  {
    year: 2025,
    num: "11",
    date: "29 Octobre 2025",
    title: "Masterclass Santé & Sensibilisation Octobre Rose",
    audience: "Femmes & communauté KDS",
    lead: "Ondemba C. Dorian",
    tag: "Impact & Santé",
    image: "/images/studios/octobre-rose-projection.jpg",
  },
  {
    year: 2025,
    num: "10",
    date: "22 et 23 Octobre 2025",
    title: "Formation dédiée en Création de Contenu",
    audience: "Femmes",
    lead: "Koudousse Moustapha",
    tag: "Women Empowerment",
    image: "/images/studios/gnsd-demo-mobile.jpg",
  },
  {
    year: 2025,
    num: "09",
    date: "17 Septembre 2025",
    title: "Journée Détente KDS",
    audience: "Étudiants de KDS & Formateurs",
    lead: "Koudousse Moustapha",
    tag: "Vie d’école",
  },
  {
    year: 2025,
    num: "08",
    date: "21 et 22 Août 2025",
    title: "Journées Portes Ouvertes KDS",
    audience: "Nouveaux bacheliers",
    lead: "Koudousse Moustapha",
    tag: "Orientation",
    image: "/images/campagne.jpg",
  },
  {
    year: 2025,
    num: "07",
    date: "11 Août 2025",
    title: "Pré-rentrée Boursière — Deuxième Édition",
    subtitle: "Programme d’accès aux métiers créatifs pour les jeunes filles",
    audience: "Nouveaux étudiants (en particulier les jeunes filles)",
    lead: "Koudousse Moustapha",
    tag: "Bourses & Inclusion",
    image: "/images/studios/octobre-rose-etudiante.jpg",
  },
  {
    year: 2025,
    num: "06",
    date: "09 Août 2025",
    title: "Sorties Touristiques Imole Kids",
    audience: "Enfants Imole Kids",
    lead: "Koudousse Moustapha",
    tag: "Imole Kids",
  },
  {
    year: 2025,
    num: "05",
    date: "02 Août 2025",
    title: "Sortie Pédagogique Imole Kids",
    audience: "Enfants Imole Kids",
    lead: "Koudousse Moustapha",
    tag: "Imole Kids",
  },
  {
    year: 2025,
    num: "04",
    date: "07 Juillet au 09 Août 2025",
    title: "Lancement Première Phase IMOLE",
    audience: "Enfants de 10 à 13 ans",
    lead: "Koudousse Moustapha",
    tag: "Imole Kids",
  },
  {
    year: 2025,
    num: "03",
    date: "16 Avril 2025",
    title: "Masterclass : « Choisir son équipement comme un pro »",
    audience: "Étudiants & Professionnels de l’audiovisuel",
    lead: "M. Koudousse Moustapha",
    tag: "Masterclass",
    image: "/images/atelier.jpg",
  },
  {
    year: 2025,
    num: "02",
    date: "31 Mars 2025",
    title: "Nouvelle Rentrée Académique",
    audience: "Nouveaux étudiants",
    lead: "Koudousse Moustapha",
    tag: "Rentrée",
    image: "/images/salle.jpg",
  },
  {
    year: 2025,
    num: "01",
    date: "26 et 27 Mars 2025",
    title: "Soutenance des Projets de Fin de Formation",
    audience: "Étudiants finissants",
    lead: "Jurys de soutenance",
    tag: "Certification",
    image: "/images/evenement.jpg",
  },
  // 2024 (8 activités officielles)
  {
    year: 2024,
    num: "08",
    date: "21 Octobre 2024",
    title: "Nouvelle Rentrée des Bacheliers",
    audience: "Nouveaux bacheliers",
    lead: "Formateurs KDS",
    tag: "Rentrée",
  },
  {
    year: 2024,
    num: "07",
    date: "30 au 31 Août 2024",
    title: "Initiation Passionnante au Community Management",
    audience: "Étudiants & Grand public",
    lead: "Deo-Gratias Kpessou",
    tag: "Atelier Digital",
    image: "/images/studios/gnsd-conference-web.jpg",
  },
  {
    year: 2024,
    num: "06",
    date: "15 Juillet au 16 Août 2024",
    title: "Formations Vacances : Photographie, Cadrage, Montage Vidéo & Graphisme",
    audience: "Grand public",
    lead: "Formateurs KDS",
    tag: "Formations Vacances",
  },
  {
    year: 2024,
    num: "05",
    date: "15 Juillet au 03 Août 2024",
    title: "Programme Vacances IMOLE KIDS",
    subtitle: "Programme vacances de formation créative des enfants",
    audience: "Enfants Imole Kids",
    lead: "Koudousse Moustapha",
    tag: "Imole Kids",
  },
  {
    year: 2024,
    num: "04",
    date: "04 au 05 Juillet 2024",
    title: "Ateliers Créatifs Ouverts",
    audience: "Grand public",
    lead: "Formateurs KDS",
    tag: "Atelier Pratique",
  },
  {
    year: 2024,
    num: "03",
    date: "24 Juin 2024",
    title: "Sortie Pédagogique : Découverte d’une Imprimerie",
    audience: "Étudiants KDS",
    lead: "Formateurs KDS",
    tag: "Sortie Terrain",
  },
  {
    year: 2024,
    num: "02",
    date: "12 Février 2024",
    title: "Créations Inspirantes, Paroles Inspirées",
    subtitle: "Thème : Prenez confiance en votre vision grâce à l’art oratoire",
    audience: "Étudiants et grand public",
    lead: "Dodji Juliette Kpessou",
    tag: "Conférence & Art Oratoire",
    image: "/images/studios/gnsd-portrait-intervenante.jpg",
  },
  {
    year: 2024,
    num: "01",
    date: "12 Février 2024",
    title: "Nouvelle Rentrée Académique 2024",
    audience: "Nouveaux étudiants",
    lead: "Koudousse Moustapha",
    tag: "Rentrée",
  },
];

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  contain?: boolean;
  position?: string;
};

export const photos: Photo[] = [
  {
    src: "/images/salle.jpg",
    alt: "Salle de cours de Kovart Digital School : apprenants en polo blanc et formateur au tableau.",
    caption: "La salle de cours à Houinvié",
  },
  {
    src: "/images/formateur.jpg",
    alt: "Koudousse Moustapha pendant un cours à Kovart Digital School, marqueur à la main.",
    caption: "Koudousse Moustapha en cours",
    position: "object-[center_18%]",
  },
  {
    src: "/images/studios/gnsd-vue-ensemble-salle.jpg",
    alt: "Masterclass digitale et entrepreneuriale dans la salle Kovart Digital School.",
    caption: "Masterclass E-commerce & Digital",
  },
  {
    src: "/images/studios/octobre-rose-projection.jpg",
    alt: "Séance de sensibilisation Octobre Rose à Kovart Digital School.",
    caption: "Sensibilisation Octobre Rose à KDS",
  },
  {
    src: "/images/atelier.jpg",
    alt: "Atelier photographie à KDS : réglage d’un téléobjectif en salle.",
    caption: "Atelier photographie professionnelle",
  },
  {
    src: "/images/studios/gnsd-photo-famille-studio.jpg",
    alt: "Photo de groupe sous les fonds déroulants du studio KDS.",
    caption: "En configuration studio KDS",
  },
  {
    src: "/images/etudiant.jpg",
    alt: "Apprenant de dos, en polo KDS, concentré pendant une séance.",
    caption: "Concentration en séance",
    position: "object-[center_22%]",
  },
  {
    src: "/images/evenement.jpg",
    alt: "Équipe et intervenants devant la bannière Kovart Digital School.",
    caption: "Jurys et intervenants KDS",
  },
  {
    src: "/images/promotion.jpg",
    alt: "Promotion de Kovart Digital School posant devant la bannière de l’école.",
    caption: "Une promotion certifiée KDS",
  },
  {
    src: "/images/studios/octobre-rose-groupe.jpg",
    alt: "Photo de groupe lors de la masterclass santé Octobre Rose à KDS.",
    caption: "Mobilisation Octobre Rose",
  },
  {
    src: "/images/campagne.jpg",
    alt: "Apprenants KDS avec ordinateur, appareil photo et caméra.",
    caption: "Apprendre, créer, devenir un pro",
    contain: true,
  },
  {
    src: "/images/filieres.jpg",
    alt: "Affiche KDS présentant les filières : image, graphisme, community management, web et drone.",
    caption: "Nos filières certifiées",
    contain: true,
  },
];
