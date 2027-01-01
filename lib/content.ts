export const site = {
  name: "Kovart Digital School",
  company: "Kovart Digital Studios",
  short: "KDS",
  founded: 2021,
  city: "Porto-Novo, Bénin",
  slogan: "Quand l’avenir vous ouvre ses portes.",
  phoneDisplay: "01 50 43 72 15",
  phoneTel: "+2290150437215",
  email: "contact.kovartdigital@gmail.com",
  mailto: "mailto:contact.kovartdigital@gmail.com",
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
  { href: "/realisations", label: "Réalisations" },
  { href: "/kds-studios", label: "KDS Studios" },
  { href: "/kds-school", label: "KDS School" },
  { href: "/kds-medias", label: "KDS Medias" },
  { href: "/a-propos", label: "À propos" },
  { href: "/actualites", label: "Activités" },
  { href: "/contact", label: "Devis / Contact" },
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
      "Programme vacances Imolè Kids pour les 10 à 17 ans",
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
  portraitSrc: "/images/pdg-koudousse-moustapha-v2.jpg",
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
    previewSrc: "/images/studios/wt-studio-elegance-royale.jpg",
    previewCaption: "Portrait haute couture réalisé en studio par KDS",
  },
  {
    num: "02",
    title: "Vidéographie — Cadrage et montage",
    text: "Cadrage, tournage, prise de son, montage rythmé et postproduction complète, du brief au film final.",
    modules: ["Cadrage & mouvements caméra", "Prise de son & lumière vidéo", "Montage & étalonnage", "Réalisation terrain"],
    previewSrc: "/images/studios/wt-festival-show-live.jpg",
    previewCaption: "Captation scénique et événementielle grand format",
  },
  {
    num: "03",
    title: "Design graphique",
    text: "Conception graphique, outils de création, identité visuelle, chartes et supports de communication imprimés et digitaux.",
    modules: ["Suite créative professionnelle", "Logo & charte graphique", "Affiches, flyers & brochures", "Visuels de marque & social media"],
    previewSrc: "/images/filieres.jpg",
    previewCaption: "Création d’affiches, identités visuelles et supports de marque",
  },
  {
    num: "04",
    title: "Développement web",
    text: "Conception, création et gestion de sites web modernes et responsives avec une pratique guidée en salle.",
    modules: ["Architecture HTML/CSS/JS", "Interfaces modernes & responsive", "Mise en ligne & administration", "Projets web concrets"],
    previewSrc: "/images/studios/gnsd-conference-web.jpg",
    previewCaption: "Conception d’applications web, sites vitrines et e-commerce",
  },
  {
    num: "05",
    title: "Community management",
    text: "Stratégie digitale, ligne éditoriale, animation de communautés et gestion professionnelle des réseaux sociaux.",
    modules: ["Calendrier éditorial", "Copywriting & engagement", "Gestion de pages & campagnes", "Analyse de performances"],
    previewSrc: "/images/studios/gnsd-demo-mobile.jpg",
    previewCaption: "Stratégie social media et animation de communautés",
  },
  {
    num: "06",
    title: "Création de contenu",
    text: "Storytelling, formats courts (Reels, TikTok, Shorts), production agile et diffusion de contenus engageants.",
    modules: ["Storytelling & scénarisation", "Tournage mobile & caméra", "Montage dynamique formats courts", "Stratégie de diffusion"],
    previewSrc: "/images/studios/wt-culinaire-dressage-chef.jpg",
    previewCaption: "Contenus visuels de marque à fort impact pour les réseaux",
  },
  {
    num: "07",
    title: "Pilotage de drone",
    text: "Pilotage de drones stabilisés et FPV, cadrage aérien, règles de sécurité et usages professionnels de la vue du ciel.",
    modules: ["Prise en main & sécurité aérienne", "Pilotage stabilisé photo/vidéo", "Initiation FPV dynamique", "Captation immobilière & événementielle"],
    previewSrc: "/images/studios/wt-drone-tata-somba.jpg",
    previewCaption: "Prises de vues aériennes par drone DJI à travers le Bénin",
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
    title: "Programme Vacances Imolè Kids",
    detail: "Éveil créatif, numérique, sorties pédagogiques et touristiques dédiés aux enfants et adolescents (10 à 17 ans).",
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
  | "Drone & Aérien"
  | "Studio, Mode & Corporate"
  | "Culture & Concerts"
  | "Mariage & Cérémonies"
  | "Culinaire & Marque"
  | "Conférences & Impact";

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
  "Drone & Aérien",
  "Studio, Mode & Corporate",
  "Culture & Concerts",
  "Mariage & Cérémonies",
  "Culinaire & Marque",
  "Conférences & Impact",
];

export const studiosWorks: StudioWork[] = [
  // NOUVELLES PRODUCTIONS PHARES (MISES EN AVANT DANS LE HERO, LE COVERFLOW 3D & LA GRILLE)
  {
    id: "new-couple-01",
    src: "/images/studios/kds-studio-couple-rose-closeup.jpg",
    title: "Complicité & Éclat — Shooting Studio Couple Pop Rose",
    category: "Studio, Mode & Corporate",
    project: "Collection Studio Couple KDS · Porto-Novo",
    year: "2026",
    orientation: "landscape",
    description:
      "Gros plan lumineux et chaleureux capturé au studio KDS sur fond rose pop avec éclairage multi-sources et retouche peau naturelle.",
  },
  {
    id: "new-mode-01",
    src: "/images/studios/kds-mode-plage-heure-bleue.jpg",
    title: "Éditorial Mode Plage & Heure Bleue au Flash Déporté",
    category: "Studio, Mode & Corporate",
    project: "Direction Artistique Beachwear · Côte Béninoise",
    year: "2026",
    orientation: "landscape",
    description:
      "Séance mode éditoriale sur la plage à l’heure bleue, combinant bokeh urbain lointain et flash déporté haute précision.",
  },
  {
    id: "new-beaute-01",
    src: "/images/studios/kds-beaute-glamour-profil.jpg",
    title: "Portrait Beauté & Glamour Haute Définition — Studio KDS",
    category: "Studio, Mode & Corporate",
    project: "Campagne Beauté & Make-up · Studio KDS",
    year: "2026",
    orientation: "portrait",
    description:
      "Portrait studio de profil mettant en valeur le maquillage éditorial, le grain de peau naturel et les reflets bijoux.",
  },
  {
    id: "new-mode-02",
    src: "/images/studios/kds-mode-rochers-nuit-allonge.jpg",
    title: "Mise en Scène Mode sur Rochers — Éclairage Studio de Nuit",
    category: "Studio, Mode & Corporate",
    project: "Direction Artistique Beachwear · Côte Béninoise",
    year: "2026",
    orientation: "landscape",
    description:
      "Contraste dramatique entre roche sombre et modelé lumineux créé en plein air nocturne grâce aux techniques strobist KDS.",
  },
  {
    id: "new-couple-02",
    src: "/images/studios/kds-studio-couple-rose-enlacement.jpg",
    title: "Duo Tout en Blanc — Séance Couple & Fiançailles au Studio",
    category: "Mariage & Cérémonies",
    project: "Collection Studio Couple KDS · Porto-Novo",
    year: "2026",
    orientation: "portrait",
    description:
      "Direction de pose dynamique et complice pour une séance couple tout en blanc pleine de fraîcheur et d’élégance.",
  },
  {
    id: "new-beaute-02",
    src: "/images/studios/kds-beaute-glamour-sourire.jpg",
    title: "Campagne Beauté & Maquillage Éditorial — Sourire Signature",
    category: "Studio, Mode & Corporate",
    project: "Campagne Beauté & Make-up · Studio KDS",
    year: "2026",
    orientation: "portrait",
    description:
      "Portrait beauté expressif pensé pour les marques cosmétiques, instituts, make-up artists et books mannequins.",
  },
  {
    id: "new-mode-03",
    src: "/images/studios/kds-mode-vagues-crepuscule.jpg",
    title: "Silhouette Mode face à l’Océan au Crépuscule",
    category: "Studio, Mode & Corporate",
    project: "Direction Artistique Beachwear · Côte Béninoise",
    year: "2026",
    orientation: "portrait",
    description:
      "Cadrage vertical magazine au bord de l’écume, sublimant les tons chauds de la tenue face au bleu crépusculaire de l’océan.",
  },
  {
    id: "new-portrait-01",
    src: "/images/studios/kds-studio-portrait-nb-homme.jpg",
    title: "Portrait Sculptural Monochrome Noir & Blanc — Studio KDS",
    category: "Studio, Mode & Corporate",
    project: "Collection Studio Portraits · Porto-Novo",
    year: "2026",
    orientation: "portrait",
    description:
      "Travail fin des volumes et des contrastes en noir et blanc intemporel pour book mannequin, fitness et édition.",
  },
  {
    id: "new-mode-04",
    src: "/images/studios/kds-mode-rochers-lumiere-nocturne.jpg",
    title: "Direction Artistique Nocturne sur Rochers Côtiers",
    category: "Studio, Mode & Corporate",
    project: "Direction Artistique Beachwear · Côte Béninoise",
    year: "2026",
    orientation: "portrait",
    description:
      "Éclairage directionnel maîtrisé sculptant la silhouette et les textures de la pierre sous un ciel noir profond.",
  },
  {
    id: "new-couple-03",
    src: "/images/studios/kds-studio-couple-rose-tendresse.jpg",
    title: "Instant de Tendresse — Shooting Studio Couple KDS",
    category: "Mariage & Cérémonies",
    project: "Collection Studio Couple KDS · Porto-Novo",
    year: "2026",
    orientation: "portrait",
    description:
      "Capture d’une émotion sincère sur fond studio coloré, idéale pour save-the-date, fiançailles et portraits souvenirs.",
  },
  {
    id: "new-beaute-03",
    src: "/images/studios/kds-beaute-glamour-regard.jpg",
    title: "Regard Éditorial & Lumière Sculptée — Campagne Beauté",
    category: "Studio, Mode & Corporate",
    project: "Campagne Beauté & Make-up · Studio KDS",
    year: "2026",
    orientation: "portrait",
    description:
      "Éclairage doux enveloppant qui révèle la profondeur du regard, la finesse du maquillage et les détails des accessoires.",
  },
  {
    id: "new-mode-05",
    src: "/images/studios/kds-mode-rochers-editorial.jpg",
    title: "Série Magazine Beachwear & Crochet sur Roche",
    category: "Studio, Mode & Corporate",
    project: "Direction Artistique Beachwear · Côte Béninoise",
    year: "2026",
    orientation: "landscape",
    description:
      "Composition éditoriale horizontale mettant en avant la texture artisanale de la maille et le caractère du décor rocheux.",
  },
  {
    id: "new-couple-04",
    src: "/images/studios/kds-studio-couple-rose-duo.jpg",
    title: "Composition Éditoriale Couple sur Fond Rose Pop",
    category: "Mariage & Cérémonies",
    project: "Collection Studio Couple KDS · Porto-Novo",
    year: "2026",
    orientation: "portrait",
    description:
      "Pose graphique et épurée à deux soulignant la symétrie, la sobriété du blanc et la force visuelle du fond rose pop.",
  },
  {
    id: "new-portrait-02",
    src: "/images/studios/kds-studio-portrait-rose-homme.jpg",
    title: "Portrait Studio Masculin — Colorimétrie Pop & Contraste",
    category: "Studio, Mode & Corporate",
    project: "Collection Studio Portraits · Porto-Novo",
    year: "2026",
    orientation: "portrait",
    description:
      "Portrait éditorial contemporain associant fond couleur saturé, lumière frontale propre et retouche naturelle.",
  },
  // MIXED CURATED ORDER FOR MAXIMUM VISUAL IMPACT IN 3D STAGE & GRID
  {
    id: "wt-drone-01",
    src: "/images/studios/wt-drone-tata-somba.jpg",
    title: "Architecture Traditionnelle Tata Somba Vue du Ciel",
    category: "Drone & Aérien",
    project: "Captation Drone DJI · Patrimoine du Bénin",
    year: "2026",
    orientation: "landscape",
    description:
      "Prise de vue aérienne stabilisée valorisant l’architecture traditionnelle fortifiée et son environnement naturel.",
  },
  {
    id: "wt-fest-01",
    src: "/images/studios/wt-festival-zangbeto.jpg",
    title: "Gardiens Zangbeto en Mouvement — Festival des Masques",
    category: "Culture & Concerts",
    project: "Festival des Masques · Porto-Novo",
    year: "2025",
    orientation: "landscape",
    description:
      "Reportage culturel au cœur du Festival des Masques de Porto-Novo capturant la ronde spectaculaire des Zangbeto.",
  },
  {
    id: "wt-studio-01",
    src: "/images/studios/wt-studio-elegance-royale.jpg",
    title: "Portrait Haute Couture & Prestiges d’Afrique",
    category: "Studio, Mode & Corporate",
    project: "Séance Studio KDS · Porto-Novo",
    year: "2026",
    orientation: "portrait",
    description:
      "Éclairage studio sculpté, colorimétrie riche et direction de pose mettant en valeur l’élégance vestimentaire.",
  },
  {
    id: "wt-cul-01",
    src: "/images/studios/wt-culinaire-dressage-chef.jpg",
    title: "Photographie Culinaire & Gastronomie Signature",
    category: "Culinaire & Marque",
    project: "Shooting Publicitaire Restaurant · KDS Studios",
    year: "2026",
    orientation: "landscape",
    description:
      "Mise en scène minimaliste sur fond chaud pensée pour les cartes de restaurants, campagnes et réseaux sociaux.",
  },
  {
    id: "wt-mar-01",
    src: "/images/studios/wt-mariage-complicite.jpg",
    title: "Complicité des Mariés & Cortège d’Honneur",
    category: "Mariage & Cérémonies",
    project: "Reportage Mariage · KDS Studios",
    year: "2025",
    orientation: "landscape",
    description:
      "Instant spontané plein de vie capté en extérieur avec une colorimétrie cinéma naturelle et lumineuse.",
  },
  {
    id: "wt-drone-02",
    src: "/images/studios/wt-drone-route-savane.jpg",
    title: "Perspective Aérienne — Route & Grands Espaces",
    category: "Drone & Aérien",
    project: "Mission Drone DJI · Infrastructures & Territoire",
    year: "2026",
    orientation: "landscape",
    description:
      "Cadrage aérien grand angle illustrant la maîtrise du télépilotage pour la valorisation territoriale et immobilière.",
  },
  {
    id: "wt-fest-02",
    src: "/images/studios/wt-festival-danse-masques.jpg",
    title: "Chorégraphie des Masques Sacrés de Porto-Novo",
    category: "Culture & Concerts",
    project: "Festival des Masques · Porto-Novo",
    year: "2025",
    orientation: "landscape",
    description:
      "Vitesse d’obturation haute précision figeant la synchronisation et l’énergie des danseurs masqués.",
  },
  {
    id: "wt-studio-02",
    src: "/images/studios/wt-studio-dirigeant-corporate.jpg",
    title: "Portrait Corporate & Image de Dirigeant",
    category: "Studio, Mode & Corporate",
    project: "Pack Image Professionnelle · KDS Studios",
    year: "2025",
    orientation: "portrait",
    description:
      "Portrait institutionnel en studio conçu pour la communication officielle des cadres, entrepreneurs et décideurs.",
  },
  {
    id: "wt-mar-02",
    src: "/images/studios/wt-dot-cortege-offrandes.jpg",
    title: "Cortège Nocturne de la Dot Traditionnelle",
    category: "Mariage & Cérémonies",
    project: "Reportage Dot & Mariage · KDS Studios",
    year: "2025",
    orientation: "landscape",
    description:
      "Maîtrise de l’éclairage nocturne restituant la solennité, les couleurs et l’émotion des cérémonies de dot.",
  },
  {
    id: "wt-benin-01",
    src: "/images/studios/wt-beninbee-finale.jpg",
    title: "Finale Nationale BeninBee — Spelling Bee",
    category: "Conférences & Impact",
    project: "Couverture Officielle BeninBee",
    year: "2026",
    orientation: "landscape",
    description:
      "Couverture médiatique et institutionnelle du concours national d’épellation BeninBee.",
  },
  {
    id: "wt-studio-03",
    src: "/images/studios/wt-studio-couple-indigo.jpg",
    title: "Duo Royal en Dentelle Bleu Cobalt",
    category: "Studio, Mode & Corporate",
    project: "Séance Studio KDS · Porto-Novo",
    year: "2026",
    orientation: "portrait",
    description:
      "Harmonie chromatique et lumière enveloppante en studio pour des portraits de couple intemporels.",
  },
  {
    id: "wt-fest-03",
    src: "/images/studios/wt-festival-show-live.jpg",
    title: "Grand Concert Nocturne — Festival des Masques",
    category: "Culture & Concerts",
    project: "Scène Live · Porto-Novo",
    year: "2025",
    orientation: "landscape",
    description:
      "Captation scénique basse lumière saisissant les jeux de projecteurs, les danseurs et la présence d’artiste.",
  },
  {
    id: "wt-drone-03",
    src: "/images/studios/wt-drone-collines-atacora.jpg",
    title: "Reliefs & Villages — Cartographie Visuelle par Drone",
    category: "Drone & Aérien",
    project: "Captation Aérienne DJI · KDS Studios",
    year: "2026",
    orientation: "landscape",
    description:
      "Vue plongeante haute définition idéale pour les documentaires, projets touristiques et études d’aménagement.",
  },
  {
    id: "wt-cul-02",
    src: "/images/studios/wt-culinaire-table-restaurant.jpg",
    title: "Art de la Table & Ambiance Gastronomique",
    category: "Culinaire & Marque",
    project: "Valorisation Hôtellerie & Restauration",
    year: "2026",
    orientation: "landscape",
    description:
      "Composition éditoriale mettant en valeur l’expérience client, le mobilier bois massif et la signature culinaire.",
  },
  {
    id: "wt-studio-04",
    src: "/images/studios/wt-studio-beaute-lumiere.jpg",
    title: "Portrait Beauté en Lumière Dorée",
    category: "Studio, Mode & Corporate",
    project: "Book Mode & Beauté · KDS Studios",
    year: "2026",
    orientation: "portrait",
    description:
      "Travail précis des tons chair et du modelé lumineux pour books mannequins, artistes et campagnes beauté.",
  },
  {
    id: "gnsd-01",
    src: "/images/studios/gnsd-vue-ensemble-salle.jpg",
    title: "Masterclass Entrepreneuriat & Architecture Web",
    category: "Conférences & Impact",
    project: "Reportage GNSD · KDS Porto-Novo",
    year: "2025",
    orientation: "landscape",
    description:
      "Couverture photographique grand angle d’une session interactive dédiée aux sites e-commerce et applications SaaS.",
  },
  {
    id: "wt-mar-03",
    src: "/images/studios/wt-mariage-alliances-art.jpg",
    title: "Macro Créative des Alliances en Reflet",
    category: "Mariage & Cérémonies",
    project: "Signature Kovart Digital Studios",
    year: "2025",
    orientation: "landscape",
    description:
      "Photographie de détail artistique jouant sur la symétrie, la chaleur des lampes et la finesse des alliances.",
  },
  {
    id: "wt-fest-04",
    src: "/images/studios/wt-festival-corteges-masques.jpg",
    title: "Parures & Masques Royaux en Cortège",
    category: "Culture & Concerts",
    project: "Festival des Masques · Porto-Novo",
    year: "2025",
    orientation: "landscape",
    description:
      "Richesse des étoffes brodées et patrimoine immatériel immortalisés au téléobjectif par KDS Studios.",
  },
  {
    id: "wt-studio-05",
    src: "/images/studios/wt-nature-clair-obscur.jpg",
    title: "Clair-Obscur en Pleine Nature au Flash Déporté",
    category: "Studio, Mode & Corporate",
    project: "Séance Privée Extérieur · KDS Studios",
    year: "2026",
    orientation: "landscape",
    description:
      "Technique strobist en extérieur créant une atmosphère cinématographique entre ombre naturelle et contre-jour.",
  },
  {
    id: "oct-01",
    src: "/images/studios/octobre-rose-projection.jpg",
    title: "Sensibilisation Santé & Prévention — Octobre Rose",
    category: "Conférences & Impact",
    project: "Campagne Octobre Rose · KDS",
    year: "2025",
    orientation: "landscape",
    description:
      "Reportage événementiel lors de la conférence de sensibilisation féminine avec support visuel didactique.",
  },
  {
    id: "wt-fest-05",
    src: "/images/studios/wt-concert-fofo-logozo.jpg",
    title: "Énergie Live — Concert Fofo Logozo (ELIFAZ)",
    category: "Culture & Concerts",
    project: "Couverture Concert Live · KDS Studios",
    year: "2025",
    orientation: "landscape",
    description:
      "Duo scénique saisi à l’instant culminant du spectacle, restituant toute l’intensité du live.",
  },
  {
    id: "wt-drone-04",
    src: "/images/studios/wt-drone-panorama-village.jpg",
    title: "Panorama Aérien Haute Altitude",
    category: "Drone & Aérien",
    project: "Télépilotage Drone · KDS Studios",
    year: "2026",
    orientation: "landscape",
    description:
      "Vue d’ensemble aérienne permettant d’embrasser l’organisation spatiale complète d’une localité.",
  },
  {
    id: "wt-mar-04",
    src: "/images/studios/wt-dot-couple-royal.jpg",
    title: "Union Traditionnelle & Tenues d’Apparat",
    category: "Mariage & Cérémonies",
    project: "Cérémonie de Dot · KDS Studios",
    year: "2025",
    orientation: "landscape",
    description:
      "Portrait officiel des fiancés célébrant l’authenticité des tissus tissés et l’élégance béninoise.",
  },
  {
    id: "wt-studio-06",
    src: "/images/studios/wt-studio-mode-silhouette.jpg",
    title: "Direction Artistique & Silhouette Contemporaine",
    category: "Studio, Mode & Corporate",
    project: "Éditorial Mode · Studio KDS",
    year: "2026",
    orientation: "portrait",
    description:
      "Minimalisme graphique sur fond texturé mettant l’accent sur la ligne, les bijoux et l’attitude.",
  },
  {
    id: "wt-cul-03",
    src: "/images/studios/wt-culinaire-plateau-grill.jpg",
    title: "Service Gourmand & Textures Culinaires",
    category: "Culinaire & Marque",
    project: "Photographie Commerciale · KDS Studios",
    year: "2026",
    orientation: "landscape",
    description:
      " Éclairage directionnel révélant le croustillant, les couleurs fraîches et la générosité du dressage.",
  },
  {
    id: "wt-fest-06",
    src: "/images/studios/wt-festival-jeunes-danseurs.jpg",
    title: "La Relève Culturelle en Pleine Expression",
    category: "Culture & Concerts",
    project: "Festival des Masques · Porto-Novo",
    year: "2025",
    orientation: "landscape",
    description:
      "Regard photojournalistique primé célébrant la transmission artistique auprès des jeunes générations.",
  },
  {
    id: "wt-mar-05",
    src: "/images/studios/wt-mariage-portrait-couple.jpg",
    title: "Tendresse & Portrait Intime des Mariés",
    category: "Mariage & Cérémonies",
    project: "Mariage Civil & Religieux · KDS Studios",
    year: "2025",
    orientation: "portrait",
    description:
      "Cadrage rapproché tout en émotion, alliant finesse du grain et douceur des hautes lumières.",
  },
  {
    id: "gnsd-04",
    src: "/images/studios/gnsd-pdg-et-invitee.jpg",
    title: "Rencontre & Leadership — Direction KDS",
    category: "Conférences & Impact",
    project: "Kovart Digital Studios",
    year: "2025",
    orientation: "portrait",
    description:
      "Portrait officiel réunissant Koudousse Moustapha et l’intervenante invitée à l’issue de la masterclass.",
  },
  {
    id: "wt-studio-07",
    src: "/images/studios/wt-studio-tradition-moderne.jpg",
    title: "Charisme & Héritage Vestimentaire en Studio",
    category: "Studio, Mode & Corporate",
    project: "Portrait Personnel · Studio KDS",
    year: "2026",
    orientation: "portrait",
    description:
      "Portrait masculin chaleureux associant étoffe traditionnelle noble et naturel de l’expression.",
  },
  {
    id: "wt-fest-07",
    src: "/images/studios/wt-festival-masques-scene.jpg",
    title: "Identité Visuelle Scénique — Festival des Masques",
    category: "Culture & Concerts",
    project: "Porto-Novo · Août 2025",
    year: "2025",
    orientation: "landscape",
    description:
      "Cliché emblématique d’ouverture du grand rendez-vous culturel de la capitale Porto-Novo.",
  },
  {
    id: "wt-benin-02",
    src: "/images/studios/wt-beninbee-jury.jpg",
    title: "Table du Jury & Délibérations — BeninBee",
    category: "Conférences & Impact",
    project: "Reportage Institutionnel BeninBee",
    year: "2026",
    orientation: "landscape",
    description:
      "Narration documentaire au cœur des délibérations officielles d’un événement éducatif national.",
  },
  {
    id: "gnsd-03",
    src: "/images/studios/gnsd-photo-famille-studio.jpg",
    title: "Photo Officielle d’Équipe sous Fond Studio KDS",
    category: "Conférences & Impact",
    project: "Studio KDS · Houinvié",
    year: "2025",
    orientation: "landscape",
    description:
      "Prise de vue de groupe en configuration studio avec éclairage professionnel et fonds déroulants KDS.",
  },
  {
    id: "oct-03",
    src: "/images/studios/octobre-rose-groupe.jpg",
    title: "Mobilisation Collective — Octobre Rose à KDS",
    category: "Conférences & Impact",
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
    category: "Conférences & Impact",
    project: "Reportage GNSD · KDS Studios",
    year: "2025",
    orientation: "landscape",
    description:
      "Gros plan narratif illustrant les usages mobiles et numériques enseignés lors des ateliers.",
  },
  {
    id: "gnsd-02",
    src: "/images/studios/gnsd-portrait-intervenante.jpg",
    title: "Portrait Éditorial de Conférencière",
    category: "Conférences & Impact",
    project: "Reportage GNSD · KDS Studios",
    year: "2025",
    orientation: "portrait",
    description:
      "Cadrage portrait lumineux mettant en valeur la prestance et l’art oratoire en situation réelle de conférence.",
  },
  {
    id: "oct-02",
    src: "/images/studios/octobre-rose-message.jpg",
    title: "Prise de Parole Engagée — Sensibilisation Santé",
    category: "Conférences & Impact",
    project: "Campagne Octobre Rose · KDS",
    year: "2025",
    orientation: "portrait",
    description:
      "Captation sur le vif de l’intervenante principale lors de la journée de sensibilisation santé.",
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
  image: string;
};

export const kdsActivities: KdsActivity[] = [
  // 2025 (12 activités officielles — 100% illustrées)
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
    image: "/images/studios/gnsd-photo-famille-studio.jpg",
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
    image: "/images/studios/wt-drone-tata-somba.jpg",
  },
  {
    year: 2025,
    num: "05",
    date: "02 Août 2025",
    title: "Sortie Pédagogique Imole Kids",
    audience: "Enfants Imole Kids",
    lead: "Koudousse Moustapha",
    tag: "Imole Kids",
    image: "/images/studios/wt-beninbee-finale.jpg",
  },
  {
    year: 2025,
    num: "04",
    date: "07 Juillet au 09 Août 2025",
    title: "Lancement Première Phase IMOLÈ",
    audience: "Enfants et jeunes de 10 à 17 ans",
    lead: "Koudousse Moustapha",
    tag: "Imole Kids",
    image: "/images/studios/wt-festival-jeunes-danseurs.jpg",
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
  // 2024 (8 activités officielles — 100% illustrées)
  {
    year: 2024,
    num: "08",
    date: "21 Octobre 2024",
    title: "Nouvelle Rentrée des Bacheliers",
    audience: "Nouveaux bacheliers",
    lead: "Formateurs KDS",
    tag: "Rentrée",
    image: "/images/studios/gnsd-echange-etudiants.jpg",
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
    image: "/images/etudiant.jpg",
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
    image: "/images/studios/wt-beninbee-jury.jpg",
  },
  {
    year: 2024,
    num: "04",
    date: "04 au 05 Juillet 2024",
    title: "Ateliers Créatifs Ouverts",
    audience: "Grand public",
    lead: "Formateurs KDS",
    tag: "Atelier Pratique",
    image: "/images/studios/gnsd-vue-ensemble-salle.jpg",
  },
  {
    year: 2024,
    num: "03",
    date: "24 Juin 2024",
    title: "Sortie Pédagogique : Découverte d’une Imprimerie",
    audience: "Étudiants KDS",
    lead: "Formateurs KDS",
    tag: "Sortie Terrain",
    image: "/images/filieres.jpg",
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
    image: "/images/formateur.jpg",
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

export type PortfolioSector =
  | "Tous les projets"
  | "Entreprises, Institutions & ONG"
  | "Drone, Immobilier & Territoire"
  | "Marques, Pub & Restauration"
  | "Grands Événements & Concerts"
  | "Studio, Corporate & Portraits"
  | "Mariages & Cérémonies";

export type PortfolioProject = {
  id: string;
  num: string;
  title: string;
  client: string;
  sector: Exclude<PortfolioSector, "Tous les projets">;
  year: string;
  location: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  deliverables: string[];
  recommendedOffer: string;
  ctaLabel: string;
  gallery: { src: string; caption: string }[];
};

export const portfolioSectors: PortfolioSector[] = [
  "Tous les projets",
  "Entreprises, Institutions & ONG",
  "Drone, Immobilier & Territoire",
  "Marques, Pub & Restauration",
  "Grands Événements & Concerts",
  "Studio, Corporate & Portraits",
  "Mariages & Cérémonies",
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "projet-editorial-plage-rochers",
    num: "01",
    title: "Shooting Éditorial Mode — Plage, Vagues & Rochers au Flash Déporté",
    client: "Direction Artistique Mode & Création Beachwear",
    sector: "Marques, Pub & Restauration",
    year: "2026",
    location: "Côte Béninoise · KDS Studios",
    summary:
      "Série éditoriale mode réalisée en bord de mer, de l’heure bleue jusqu’à la nuit, associant vagues de l’océan, rochers côtiers et éclairage studio déporté.",
    challenge:
      "Obtenir un rendu magazine net, lumineux et contrasté en plein air nocturne malgré le vent marin, l’obscurité totale et le mouvement des vagues.",
    solution:
      "Déploiement d’un kit flash déporté (strobist) haute puissance avec modeleurs directionnels, exposition équilibrée sur le ciel crépusculaire et direction artistique précise.",
    result:
      "Des visuels spectaculaires dignes d’une couverture mode internationale, capables d’arrêter immédiatement le scroll sur les réseaux sociaux et campagnes de marque.",
    deliverables: [
      "Série éditoriale plage, vagues & rochers (haute définition)",
      "Éclairage cinématographique multi-flashs en extérieur de nuit",
      "Colorimétrie & retouche magazine naturelle",
      "Formats paysage & vertical prêts pour campagnes digitales",
    ],
    recommendedOffer: "Pack Image Professionnelle",
    ctaLabel: "Réserver un shooting éditorial",
    gallery: [
      {
        src: "/images/studios/kds-mode-plage-heure-bleue.jpg",
        caption: "Éditorial mode à l’heure bleue face aux lumières de la côte",
      },
      {
        src: "/images/studios/kds-mode-rochers-nuit-allonge.jpg",
        caption: "Contraste dramatique sur rochers côtiers au flash déporté",
      },
      {
        src: "/images/studios/kds-mode-vagues-crepuscule.jpg",
        caption: "Silhouette mode dans l’écume au crépuscule",
      },
      {
        src: "/images/studios/kds-mode-rochers-lumiere-nocturne.jpg",
        caption: "Lumière directionnelle sculptant la pose en décor nocturne",
      },
      {
        src: "/images/studios/kds-mode-rochers-editorial.jpg",
        caption: "Détail des textures crochet & pierre en cadrage magazine",
      },
    ],
  },
  {
    id: "projet-studio-couple-pop",
    num: "02",
    title: "Shooting Studio Couple & Portraits Créatifs — Collection Pop Rose & N&B",
    client: "Séances Couple, Fiançailles & Book Mannequin",
    sector: "Studio, Corporate & Portraits",
    year: "2026",
    location: "Studio KDS · Houinvié, Porto-Novo",
    summary:
      "Direction artistique contemporaine au studio KDS mêlant portraits couple complices tout en blanc sur fond rose pop et portraits individuels couleur & noir et blanc.",
    challenge:
      "Allier spontanéité émotionnelle et exigence graphique pour livrer une série cohérente, moderne et immédiatement mémorable.",
    solution:
      "Schéma d’éclairage studio homogène sur fond rose saturé, coaching de pose fluide pour le duo et déclinaison monochrome haute précision.",
    result:
      "Des portraits signatures vibrants et intemporels, parfaits pour les fiançailles, save-the-date, réseaux sociaux et books professionnels.",
    deliverables: [
      "Séance guidée couple & portraits solo en studio climatisé",
      "Set pop rose saturé + version fine-art noir et blanc",
      "Retouche peau naturelle haute définition",
      "Galerie numérique livrée en pleine résolution",
    ],
    recommendedOffer: "Pack Image Professionnelle",
    ctaLabel: "Réserver ma séance Studio Couple / Book",
    gallery: [
      {
        src: "/images/studios/kds-studio-couple-rose-closeup.jpg",
        caption: "Complicité et éclat en gros plan sur fond rose pop",
      },
      {
        src: "/images/studios/kds-studio-couple-rose-enlacement.jpg",
        caption: "Duo tout en blanc — fraîcheur et élégance au studio KDS",
      },
      {
        src: "/images/studios/kds-studio-couple-rose-tendresse.jpg",
        caption: "Instant de tendresse saisi dans un éclairage doux",
      },
      {
        src: "/images/studios/kds-studio-couple-rose-duo.jpg",
        caption: "Composition éditoriale minimaliste et graphique",
      },
      {
        src: "/images/studios/kds-studio-portrait-nb-homme.jpg",
        caption: "Portrait sculptural monochrome noir et blanc",
      },
      {
        src: "/images/studios/kds-studio-portrait-rose-homme.jpg",
        caption: "Portrait masculin contemporain sur fond couleur pop",
      },
    ],
  },
  {
    id: "projet-beaute-glamour-studio",
    num: "03",
    title: "Campagne Beauté, Maquillage & Portraits Glamour au Studio KDS",
    client: "Beauté, Cosmétiques, Make-up & Portraits Prestige",
    sector: "Studio, Corporate & Portraits",
    year: "2026",
    location: "Studio KDS · Houinvié, Porto-Novo",
    summary:
      "Série de portraits beauté haute définition conçue pour sublimer le maquillage, les bijoux, la carnation et la prestance naturelle du modèle.",
    challenge:
      "Rendre fidèlement chaque nuance de make-up, l’éclat de la peau et les détails fins des accessoires sans jamais lisser artificiellement le visage.",
    solution:
      "Éclairage beauté sculpté à faible distance, fond neutre olive valorisant les carnations chaudes et retouche éditoriale respectant la texture réelle de la peau.",
    result:
      "Un rendu premium immédiatement exploitable en affichage, réseaux sociaux, portfolio make-up artist et campagne de marque cosmétique.",
    deliverables: [
      "Portraits beauté serrés (face, profil & expression)",
      "Éclairage studio haute fidélité carnation & make-up",
      "Retouche peau naturelle haute résolution",
      "Déclinaisons verticales pour Instagram, TikTok & presse",
    ],
    recommendedOffer: "Pack Image Professionnelle",
    ctaLabel: "Réserver un shooting Beauté & Marque",
    gallery: [
      {
        src: "/images/studios/kds-beaute-glamour-profil.jpg",
        caption: "Portrait beauté de profil — netteté du make-up et des bijoux",
      },
      {
        src: "/images/studios/kds-beaute-glamour-sourire.jpg",
        caption: "Expression lumineuse et sourire signature au studio KDS",
      },
      {
        src: "/images/studios/kds-beaute-glamour-regard.jpg",
        caption: "Regard éditorial sous lumière douce enveloppante",
      },
    ],
  },
  {
    id: "projet-festival-masques",
    num: "04",
    title: "Couverture Officielle — Festival des Masques de Porto-Novo",
    client: "Événement Culturel d’Envergure Nationale",
    sector: "Grands Événements & Concerts",
    year: "2025",
    location: "Porto-Novo, Bénin",
    summary:
      "Reportage photographique complet sur deux journées intenses mêlant danses patrimoniales (Zangbeto, Egungun), tribunes officielles et grands concerts nocturnes.",
    challenge:
      "Capturer à la fois des mouvements rapides en plein soleil et des concerts nocturnes à basse lumière, tout en livrant rapidement des visuels prêts pour la presse et les réseaux.",
    solution:
      "Déploiement multi-boîtiers avec téléobjectifs lumineux, réglages haute vitesse sur les chorégraphies sacrées et maîtrise de l’exposition scénique de nuit.",
    result:
      "Plus de 450 clichés haute définition livrés, valorisant le patrimoine culturel béninois avec une qualité éditoriale digne des médias internationaux.",
    deliverables: [
      "Reportage jour & nuit (450+ photos HD)",
      "Sélection presse & réseaux sociaux",
      "Captation concerts & performances live",
      "Étalonnage colorimétrique signature",
    ],
    recommendedOffer: "Pack Couverture Événementielle",
    ctaLabel: "Confier mon événement à KDS",
    gallery: [
      {
        src: "/images/studios/wt-festival-zangbeto.jpg",
        caption: "Ronde spectaculaire des gardiens Zangbeto au cœur de l’arène",
      },
      {
        src: "/images/studios/wt-festival-danse-masques.jpg",
        caption: "Synchronisation et mouvement des masques traditionnels",
      },
      {
        src: "/images/studios/wt-festival-show-live.jpg",
        caption: "Captation scénique basse lumière du grand concert nocturne",
      },
      {
        src: "/images/studios/wt-festival-corteges-masques.jpg",
        caption: "Richesse des parures et étoffes royales en cortège",
      },
      {
        src: "/images/studios/wt-festival-jeunes-danseurs.jpg",
        caption: "Émotion et relève culturelle saisies au téléobjectif",
      },
      {
        src: "/images/studios/wt-festival-masques-scene.jpg",
        caption: "Identité visuelle officielle sur la grande scène de Porto-Novo",
      },
    ],
  },
  {
    id: "projet-drone-territoire",
    num: "05",
    title: "Valorisation Aérienne par Drone — Patrimoine, Routes & Territoires",
    client: "Missions Aériennes DJI · Tourisme, Foncier & Infrastructures",
    sector: "Drone, Immobilier & Territoire",
    year: "2026",
    location: "Nord & Sud Bénin",
    summary:
      "Campagne de prises de vues aériennes haute résolution mettant en valeur l’architecture traditionnelle Tata Somba, les axes routiers, les domaines fonciers et les reliefs.",
    challenge:
      "Offrir des perspectives inédites permettant de visualiser l’implantation réelle d’un site, d’un bien immobilier ou d’une infrastructure avec une netteté irréprochable.",
    solution:
      "Intervention d’un télépilote professionnel certifié (drone stabilisé DJI & FPV), repérage solaire optimal et cadrages architecturaux multi-altitudes.",
    result:
      "Des visuels aériens spectaculaires qui augmentent immédiatement l’attractivité des projets immobiliers, touristiques et institutionnels.",
    deliverables: [
      "Photographies aériennes très haute définition",
      "Plans larges d’implantation foncière & routière",
      "Vues architecturales obliques & zénithales",
      "Fichiers optimisés web, brochure & affichage grand format",
    ],
    recommendedOffer: "Pack Drone & Immobilier",
    ctaLabel: "Réserver une mission Drone",
    gallery: [
      {
        src: "/images/studios/wt-drone-tata-somba.jpg",
        caption: "Architecture traditionnelle fortifiée Tata Somba vue du ciel",
      },
      {
        src: "/images/studios/wt-drone-route-savane.jpg",
        caption: "Perspective aérienne sur axe routier et grands espaces",
      },
      {
        src: "/images/studios/wt-drone-collines-atacora.jpg",
        caption: "Reliefs, collines et implantation villageoise en haute altitude",
      },
      {
        src: "/images/studios/wt-drone-panorama-village.jpg",
        caption: "Cartographie visuelle panoramique par drone stabilisé",
      },
    ],
  },
  {
    id: "projet-culinaire-restaurant",
    num: "06",
    title: "Campagne Publicitaire & Stylisme Culinaire pour Restaurant",
    client: "Restauration & Hôtellerie",
    sector: "Marques, Pub & Restauration",
    year: "2026",
    location: "Bénin",
    summary:
      "Shooting commercial sur site et sur fond studio mobile destiné à renouveler la carte, les visuels publicitaires et les réseaux sociaux d’un établissement gastronomique.",
    challenge:
      "Donner immédiatement envie de commander en sublimant les textures, la fraîcheur des ingrédients et le cadre chaleureux du restaurant.",
    solution:
      "Éclairage directionnel de studio transporté sur place, mise en scène en mouvement (service en salle) et stylisme soigné des assiettes et boissons.",
    result:
      "Une banque d’images publicitaires appétissantes et premium qui élève instantanément le positionnement perçu de l’établissement et stimule les réservations.",
    deliverables: [
      "Pack photos plats signatures détourés & mis en scène",
      "Visuels d’ambiance salle & expérience client",
      "Formats verticaux et carrés prêts pour campagnes sponsorisées",
      "Retouche colorimétrique gastronomique",
    ],
    recommendedOffer: "Pack Visibilité Entreprise",
    ctaLabel: "Sublimer mes produits / mon restaurant",
    gallery: [
      {
        src: "/images/studios/wt-culinaire-dressage-chef.jpg",
        caption: "Mise en scène publicitaire minimaliste sur fond ocre chaud",
      },
      {
        src: "/images/studios/wt-culinaire-table-restaurant.jpg",
        caption: "Valorisation de l’art de la table et du cadre du restaurant",
      },
      {
        src: "/images/studios/wt-culinaire-plateau-grill.jpg",
        caption: "Cadrage vivant en situation de service mettant l’eau à la bouche",
      },
    ],
  },
  {
    id: "projet-beninbee-institutionnel",
    num: "07",
    title: "Reportage Institutionnel — Finale Nationale BeninBee",
    client: "BeninBee (Benin National Spelling Bee)",
    sector: "Entreprises, Institutions & ONG",
    year: "2026",
    location: "Bénin",
    summary:
      "Couverture photographique officielle du concours national d’épellation BeninBee : candidats au pupitre, concentration du jury, public et remise de distinctions.",
    challenge:
      "Documenter un événement éducatif officiel sans perturber la concentration des jeunes candidats tout en captant la tension positive et le sérieux de l’organisation.",
    solution:
      "Prises de vues silencieuses longue focale, couverture équilibrée des partenaires/bannières officielles, des délibérations du jury et des portraits d’enfants.",
    result:
      "Un dossier visuel institutionnel complet utilisé pour les rapports partenaires, la communication presse et la promotion de l’édition suivante.",
    deliverables: [
      "Couverture protocolaire & visibilité des bannières partenaires",
      "Portraits en action des candidats et membres du jury",
      "Photos d’ensemble de l’audience et des temps forts",
      "Galerie livrée triée et prête pour communiqués officiels",
    ],
    recommendedOffer: "KDS Medias — Communication Institutionnelle",
    ctaLabel: "Couvrir notre événement institutionnel",
    gallery: [
      {
        src: "/images/studios/wt-beninbee-finale.jpg",
        caption: "Candidate finaliste devant la bannière officielle BeninBee",
      },
      {
        src: "/images/studios/wt-beninbee-jury.jpg",
        caption: "Concentration et rigueur à la table officielle du jury",
      },
    ],
  },
  {
    id: "projet-portraits-studio-corporate",
    num: "08",
    title: "Portraits de Dirigeants, Mode & Prestige au Studio KDS",
    client: "Cadres, Entrepreneurs, Artistes & Particuliers",
    sector: "Studio, Corporate & Portraits",
    year: "2025 – 2026",
    location: "Studio KDS · Houinvié, Porto-Novo",
    summary:
      "Séances personnalisées en studio pour renforcer la crédibilité professionnelle des dirigeants (LinkedIn, presse, site web) et sublimer les créations mode & tenues d’apparat.",
    challenge:
      "Mettre à l’aise chaque profil devant l’objectif pour obtenir une posture naturelle, charismatique et alignée sur l’image qu’il souhaite projeter.",
    solution:
      "Coaching de pose dirigé par les photographes KDS, schémas d’éclairage multi-sources sur fonds peints et retouche haute définition respectant le grain de peau naturel.",
    result:
      "Des portraits signatures puissants qui inspirent immédiatement confiance aux clients, recruteurs, partenaires et audiences.",
    deliverables: [
      "Séance guidée en studio climatisé avec changements de tenues",
      "Sélection retouchée haute définition (grain & colorimétrie pro)",
      "Déclinaisons recadrées pour LinkedIn, CV, affiches & presse",
      "Livraison numérique sécurisée haute résolution",
    ],
    recommendedOffer: "Pack Image Professionnelle",
    ctaLabel: "Réserver ma séance Studio / Corporate",
    gallery: [
      {
        src: "/images/studios/wt-studio-dirigeant-corporate.jpg",
        caption: "Portrait corporate de dirigeant — assurance et professionnalisme",
      },
      {
        src: "/images/studios/wt-studio-elegance-royale.jpg",
        caption: "Portrait studio haute couture aux couleurs vibrantes",
      },
      {
        src: "/images/studios/wt-studio-couple-indigo.jpg",
        caption: "Portrait duo royal en dentelle bleu cobalt",
      },
      {
        src: "/images/studios/wt-studio-beaute-lumiere.jpg",
        caption: "Éclairage beauté doré pour book mannequin & marque",
      },
      {
        src: "/images/studios/wt-studio-mode-silhouette.jpg",
        caption: "Direction artistique mode & silhouette contemporaine",
      },
      {
        src: "/images/studios/wt-studio-tradition-moderne.jpg",
        caption: "Portrait masculin alliant charisme et patrimoine vestimentaire",
      },
    ],
  },
  {
    id: "projet-mariages-et-dot",
    num: "09",
    title: "Reportages Mariages de Prestige & Cérémonies de Dot",
    client: "Couples & Familles",
    sector: "Mariages & Cérémonies",
    year: "2024 – 2025",
    location: "Porto-Novo & Cotonou",
    summary:
      "Accompagnement visuel intégral des plus beaux engagements : cortège nocturne des offrandes de la dot, tenues royales traditionnelles, préparatifs, cérémonie civile/religieuse et réception.",
    challenge:
      "Ne manquer aucune émotion éphémère, du détail des alliances jusqu’à l’effervescence des familles, de jour comme de nuit.",
    solution:
      "Équipe dédiée KDS Studios assurant à la fois la photographie créative des détails (macro alliances, accessoires), les portraits posés cinématographiques et le reportage sur le vif.",
    result:
      "Un patrimoine familial intemporel livré avec une esthétique haut de gamme qui traverse les générations.",
    deliverables: [
      "Couverture complète Dot traditionnelle + Mariage civil & religieux",
      "Séance couple créative & photos des détails / alliances",
      "Galerie privée haute définition retouchée",
      "Option film de mariage & prise de vue drone",
    ],
    recommendedOffer: "Pack Couverture Événementielle",
    ctaLabel: "Vérifier nos disponibilités Mariage & Dot",
    gallery: [
      {
        src: "/images/studios/wt-mariage-complicite.jpg",
        caption: "Joie spontanée des mariés entourés du cortège d’honneur",
      },
      {
        src: "/images/studios/wt-dot-couple-royal.jpg",
        caption: "Élégance royale des fiancés lors de la cérémonie de dot",
      },
      {
        src: "/images/studios/wt-dot-cortege-offrandes.jpg",
        caption: "Entrée nocturne du cortège d’offrandes de la dot",
      },
      {
        src: "/images/studios/wt-mariage-alliances-art.jpg",
        caption: "Création macro artistique autour des alliances",
      },
      {
        src: "/images/studios/wt-mariage-portrait-couple.jpg",
        caption: "Portrait intime tout en douceur et émotion",
      },
    ],
  },
  {
    id: "projet-concert-elifaz",
    num: "10",
    title: "Captation Scénique — Concert Live « Fofo Logozo » (ELIFAZ)",
    client: "ELIFAZ · Production Musicale & Spectacle",
    sector: "Grands Événements & Concerts",
    year: "2025",
    location: "Bénin",
    summary:
      "Couverture live intégrale du spectacle organisé par ELIFAZ : performances d’artistes sur scène, musiciens, réactions du public et coulisses.",
    challenge:
      "Restituer la puissance d’un spectacle nocturne malgré les variations rapides d’éclairage LED et de fumée scénique.",
    solution:
      "Optiques à grande ouverture, cadrages dynamiques au pied de scène et sélection orientée communication post-événement.",
    result:
      "Des visuels vibrants permettant aux organisateurs et aux artistes de capitaliser sur le succès du concert auprès de leurs sponsors et fans.",
    deliverables: [
      "Photos live haute intensité des artistes sur scène",
      "Clichés d’ambiance public & ferveur de la salle",
      "Sélection rapide pour communication à chaud sur les réseaux",
    ],
    recommendedOffer: "Pack Couverture Événementielle",
    ctaLabel: "Faire couvrir mon concert / spectacle",
    gallery: [
      {
        src: "/images/studios/wt-concert-fofo-logozo.jpg",
        caption: "Duo scénique en pleine performance au concert Fofo Logozo",
      },
      {
        src: "/images/studios/wt-festival-show-live.jpg",
        caption: "Maîtrise des projecteurs et ambiances live nocturnes",
      },
    ],
  },
  {
    id: "projet-conference-gnsd",
    num: "11",
    title: "Couverture Corporate — Masterclass E-Commerce & Applications SaaS",
    client: "GNSD & Écosystème Digital · Porto-Novo",
    sector: "Entreprises, Institutions & ONG",
    year: "2025",
    location: "Campus & Studio KDS, Porto-Novo",
    summary:
      "Reportage corporate et portraits officiels lors d’une conférence dédiée à l’entrepreneuriat numérique, aux sites e-commerce et aux solutions SaaS.",
    challenge:
      "Valoriser l’expertise de l’oratrice, l’engagement de l’auditoire et fournir des portraits officiels exploitables immédiatement sur LinkedIn et les supports corporate.",
    solution:
      "Combinaison d’un reportage discret en salle de conférence et d’une séance photo officielle sous fonds studio KDS à l’issue de l’intervention.",
    result:
      "Un kit média complet (discours en action, interactions public, portraits officiels) renforçant l’autorité des intervenants et organisateurs.",
    deliverables: [
      "Reportage conférence & démonstrations produits",
      "Portraits éditoriaux de l’intervenante en action",
      "Photos de groupe officielles sous éclairage studio",
    ],
    recommendedOffer: "Pack Image Professionnelle",
    ctaLabel: "Couvrir mon séminaire / ma conférence",
    gallery: [
      {
        src: "/images/studios/gnsd-vue-ensemble-salle.jpg",
        caption: "Vue d’ensemble de la conférence digitale en salle comble",
      },
      {
        src: "/images/studios/gnsd-portrait-intervenante.jpg",
        caption: "Portrait éditorial de la conférencière en pleine intervention",
      },
      {
        src: "/images/studios/gnsd-demo-mobile.jpg",
        caption: "Illustration concrète des outils mobiles et digitaux",
      },
      {
        src: "/images/studios/gnsd-photo-famille-studio.jpg",
        caption: "Photo officielle de clôture sous fonds déroulants du studio KDS",
      },
      {
        src: "/images/studios/gnsd-pdg-et-invitee.jpg",
        caption: "Portrait officiel avec le fondateur Koudousse Moustapha",
      },
    ],
  },
  {
    id: "projet-octobre-rose-ong",
    num: "12",
    title: "Campagne d’Impact Social — Sensibilisation Santé Octobre Rose",
    client: "Initiative Santé Féminine & Communauté KDS",
    sector: "Entreprises, Institutions & ONG",
    year: "2025",
    location: "Porto-Novo, Bénin",
    summary:
      "Documentation visuelle sensible et engagée d’une journée de sensibilisation au dépistage et à la santé des femmes dans le cadre d’Octobre Rose.",
    challenge:
      "Saisir avec respect l’écoute des participantes, la clarté des supports médicaux projetés et la dimension humaine de la mobilisation.",
    solution:
      "Équilibre d’exposition maîtrisé entre l’écran didactique et l’intervenante, complété par une série de portraits lumineux du public engagé.",
    result:
      "Des images authentiques et porteuses de sens, idéales pour les rapports d’impact d’ONG, campagnes de sensibilisation et bilans RSE.",
    deliverables: [
      "Reportage de sensibilisation & pédagogie visuelle",
      "Portraits humains des intervenants et bénéficiaires",
      "Photo officielle de mobilisation collective",
    ],
    recommendedOffer: "KDS Medias — Communication Institutionnelle",
    ctaLabel: "Valoriser notre projet ONG / RSE",
    gallery: [
      {
        src: "/images/studios/octobre-rose-projection.jpg",
        caption: "Pédagogie visuelle et prévention santé lors d’Octobre Rose",
      },
      {
        src: "/images/studios/octobre-rose-message.jpg",
        caption: "Prise de parole engagée de la conférencière",
      },
      {
        src: "/images/studios/octobre-rose-groupe.jpg",
        caption: "Photo commémorative de la mobilisation collective",
      },
    ],
  },
  {
    id: "projet-shooting-exterieur-art",
    num: "13",
    title: "Direction Artistique Extérieure — Série « Clair-Obscur Nature »",
    client: "Shooting Privé & Éditorial Créatif",
    sector: "Studio, Corporate & Portraits",
    year: "2026",
    location: "Extérieur, Bénin",
    summary:
      "Transformation d’un décor naturel boisé en véritable plateau cinématographique grâce aux techniques d’éclairage déporté haute puissance.",
    challenge:
      "Créer un rendu magazine spectaculaire et dramatique en extérieur, loin des clichés plats en lumière ambiante ordinaire.",
    solution:
      "Mise en œuvre d’un contre-jour directionnel au flash déporté (strobist) sculptant la silhouette et magnifiant les motifs du tissu africain.",
    result:
      "Une série photographique à forte signature artistique démontrant la capacité de KDS Studios à créer une ambiance studio n’importe où.",
    deliverables: [
      "Direction artistique & repérage décor extérieur",
      "Éclairage cinématographique multi-flashs sur site",
      "Étalonnage fine-art haute résolution",
    ],
    recommendedOffer: "Pack Image Professionnelle",
    ctaLabel: "Planifier un shooting créatif sur mesure",
    gallery: [
      {
        src: "/images/studios/wt-nature-clair-obscur.jpg",
        caption: "Atmosphère clair-obscur créée au flash déporté en pleine nature",
      },
      {
        src: "/images/studios/wt-studio-beaute-lumiere.jpg",
        caption: "Maîtrise de la lumière créative en intérieur comme en extérieur",
      },
    ],
  },
];
