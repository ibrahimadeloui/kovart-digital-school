export const site = {
  name: "Kovart Digital School",
  short: "KDS",
  slogan: "Quand l’avenir vous ouvre ses portes.",
  phoneDisplay: "01 50 43 72 15",
  phoneTel: "+2290150437215",
  whatsapp:
    "https://wa.me/2290150437215?text=" +
    encodeURIComponent(
      "Bonjour KDS, je souhaite des informations sur les formations.",
    ),
  maps: "https://www.google.com/maps/search/?api=1&query=EPP+Houinvi%C3%A9-Djassin+Porto-Novo+B%C3%A9nin",
  address: [
    "Porto-Novo, Quartier Houinvié",
    "Maison R+1 peinte en gris et blanc",
    "En face de l’EPP Houinvié-Djassin",
  ],
};

export function whatsappFor(topic: string) {
  return (
    "https://wa.me/2290150437215?text=" +
    encodeURIComponent(
      `Bonjour KDS, je souhaite des informations sur la formation « ${topic} ».`,
    )
  );
}

export const filieres = [
  {
    num: "01",
    title: "Photographie",
    text: "Apprendre à regarder, cadrer et produire des images qui tiennent, du brief à la photo finale.",
  },
  {
    num: "02",
    title: "Cadrage et montage vidéo",
    text: "Tourner, couper, rythmer. Le métier de l’image en mouvement, de la prise de vue au montage.",
  },
  {
    num: "03",
    title: "Graphisme",
    text: "Couleur, composition et identité visuelle pour des affiches, des logos et des visuels de marque.",
  },
  {
    num: "04",
    title: "Développement web",
    text: "Créer des sites et comprendre le métier du web, avec une pratique guidée en salle.",
  },
  {
    num: "05",
    title: "Community management",
    text: "Animer une communauté, écrire pour une marque et tenir une présence en ligne.",
  },
  {
    num: "06",
    title: "Création de contenu",
    text: "Produire des formats photo et vidéo pensés pour les réseaux et les commandes.",
  },
  {
    num: "07",
    title: "Pilotage de drone",
    text: "Filmer depuis les airs : prise en main, cadrage aérien et usages professionnels de la vue du ciel.",
  },
] as const;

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
    caption: "La salle de cours",
  },
  {
    src: "/images/etudiant.jpg",
    alt: "Apprenant de dos, en polo KDS, concentré pendant une séance.",
    caption: "En séance",
    position: "object-[center_22%]",
  },
  {
    src: "/images/formateur.jpg",
    alt: "Formateur de Kovart Digital School pendant un cours, marqueur à la main.",
    caption: "Le cours",
    position: "object-[center_18%]",
  },
  {
    src: "/images/atelier.jpg",
    alt: "Atelier photographie à KDS : réglage d’un téléobjectif en salle.",
    caption: "Atelier photographie",
  },
  {
    src: "/images/evenement.jpg",
    alt: "Équipe et intervenants devant la bannière Kovart Digital School.",
    caption: "Un temps fort",
  },
  {
    src: "/images/promotion.jpg",
    alt: "Promotion de Kovart Digital School posant devant la bannière de l’école.",
    caption: "Une promotion",
  },
  {
    src: "/images/campagne.jpg",
    alt: "Apprenants KDS avec ordinateur, appareil photo et caméra.",
    caption: "Photo, vidéo, création",
    contain: true,
  },
  {
    src: "/images/filieres.jpg",
    alt: "Affiche KDS présentant les filières : image, graphisme, community management, web et drone.",
    caption: "Les filières",
    contain: true,
  },
  {
    src: "/images/logo.jpg",
    alt: "Logo officiel de Kovart Digital School.",
    caption: "Kovart Digital School",
    contain: true,
  },
];
