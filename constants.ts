
import { Project } from './types';

export const PROJECTS: Project[] = [
  { 
    id: '1', 
    title: 'Penthouse Anfa Superior', 
    category: 'RESIDENTIAL', 
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=95&w=1600',
    location: 'Casablanca, Maroc',
    year: '2024',
    surface: '380 m²',
    materials: ['Marbre Marquina Noir', 'Laiton Brossé', 'Chêne Sablé', 'Velours Drapé'],
    description: 'Niché sur les collines emblématiques d’Anfa, ce penthouse incarne un minimalisme architectural sculptural. L’espace a été entièrement restructuré pour amplifier l’écoulement de la lumière naturelle, créant une transition subtile entre l’intérieur noble et les terrasses extérieures suspendues surplombant la côte de Casablanca.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '2', 
    title: 'Villa Méditerranéenne', 
    category: 'RESIDENTIAL', 
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=95&w=1600',
    location: 'Dar Bouazza, Maroc',
    year: '2023',
    surface: '620 m²',
    materials: ['Pierre Sanitaire de Taza', 'Enduit à la Chaux (Tadelakt)', 'Poutres de Cèdre', 'Lin Naturel'],
    description: 'Conçue comme un hommage à la côte atlantique, cette villa balnéaire fusionne des lignes épurées et des matières organiques ancestrales. Les murs enduits de chaux texturée créent des jeux d’ombre poétiques au gré du soleil marocain, tandis que d’immenses baies vitrées cadrent l’océan comme des toiles de maître.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '3', 
    title: 'Hôtel Particulier Paris VII', 
    category: 'RESIDENTIAL', 
    imageUrl: 'https://images.unsplash.com/photo-1600607687940-4e7a6a357d29?auto=format&fit=crop&q=95&w=1600',
    location: 'Paris, France',
    year: '2022',
    surface: '410 m²',
    materials: ['Plâtre Ornemental', 'Point de Hongrie en Chêne', 'Bronze Patiné', 'Marbre Calacatta'],
    description: 'Rapprochement majestueux entre classicisme du XIXe siècle et épurement contemporain. Situé au cœur du faubourg Saint-Germain, ce projet préserve de somptueux ornements d’époque et les confronte délicatement à des pièces de mobilier d’art dessinées sur mesure par l’atelier.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '4', 
    title: 'Le Palais des Sables', 
    category: 'HOSPITALITY', 
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=95&w=1600',
    location: 'Désert d’Agafay, Maroc',
    year: '2023',
    surface: '1400 m²',
    materials: ['Terre de pisé', 'Briques d’Argile de Salé', 'Laine Épaisse de l’Atlas', 'Cuir Tanné'],
    description: 'Une retraite eco-luxueuse qui se fond harmonieusement dans la topographie vallonnée du désert de pierre. L’étude architecturale s’est focalisée sur la climatisation passive par évaporation et la valorisation globale des techniques de construction vernaculaires de la région.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '5', 
    title: 'Restaurant L’Observatoire', 
    category: 'HOSPITALITY', 
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=95&w=1600',
    location: 'Rabat, Maroc',
    year: '2024',
    surface: '520 m²',
    materials: ['Noyer Noir d’Amérique', 'Inox Brossé', 'Granit Leather-finished', 'Verre Cannelé'],
    description: 'Une expérience gastronomique mise en scène. La disposition des espaces s’inspire de la géométrie céleste, alternant de vastes hauteurs sous plafond à des alcôves confidentielles et sombres enveloppées de bois noble et de textures acoustiques raffinées.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '6', 
    title: 'Spa Minéral & Source', 
    category: 'HOSPITALITY', 
    imageUrl: 'https://images.unsplash.com/photo-1544161515-4ae6ce6ca67d?auto=format&fit=crop&q=95&w=1600',
    location: 'Marrakech, Maroc',
    year: '2022',
    surface: '850 m²',
    materials: ['Basalte Noir Vulcain', 'Laiton Satiné', 'Essences d’Eucalyptus', 'Feuilles d’Argent'],
    description: 'Niché dans un écrin de verdure aux abords de la Palmeraie, ce sanctuaire de bien-être exploite l’eau et la pierre noire comme éléments de contemplation élémentaire. Le parcours de lumière est conçu de façon crépusculaire pour favoriser une transition mentale apaisante.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '7', 
    title: 'Siège Social Azur', 
    category: 'COMMERCIAL', 
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=95&w=1600',
    location: 'Casablanca Marina, Maroc',
    year: '2023',
    surface: '1100 m²',
    materials: ['Béton Poli Coulé', 'Profilés d’Aluminium Noir', 'Chêne Blanc', 'Tissus Recyclés Kvadrat'],
    description: 'Une étude sur l’espace de travail collectif de l’après-crise. L’Atelier a favorisé des zones hybrides sans cloisons pleines, utilisant des éléments en bois ajouré et une canopée végétale suspendue pour filtrer et adoucir la lumière crue de l’océan.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '8', 
    title: 'Concept Store Héritage', 
    category: 'COMMERCIAL', 
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=95&w=1600',
    location: 'Marrakech Medina, Maroc',
    year: '2024',
    surface: '280 m²',
    materials: ['Zellij Blanc Mat d’Ourika', 'Fer Forgé Martelé', 'Cactus de Fibres', 'Noyer d’Atlas'],
    description: 'Réhabilitation d’un riad en ruine pour accueillir une galerie de design contemporain. La structure d’origine a été renforcée par des portiques en fer forgé brut, créant un choc esthétique captivant et minimaliste entre le temps passé et les formes futures.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '9', 
    title: 'Clinique de l’Espoir', 
    category: 'HEALTHCARE', 
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=95&w=1600',
    location: 'Bouskoura, Maroc',
    year: '2023',
    surface: '1800 m²',
    materials: ['Sol Vinyle Antibactérien continu', 'Mélaminé acoustique Chêne', 'Panneaux de Corian', 'Lumière LED Circadienne'],
    description: 'Une étude révolutionnaire de l’impact clinique du design d’intérieur. En écartant l’esthétique stérile typique des hôpitaux, nous avons conçu un environnement apaisant inspiré des spas nordiques, favorisant la guérison par le contact visuel constant avec le paysage boisé de Bouskoura.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '10', 
    title: 'Pavillon Bien-Être', 
    category: 'HEALTHCARE', 
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=95&w=1600',
    location: 'Tangier, Maroc',
    year: '2024',
    surface: '340 m²',
    materials: ['Pierre Calcaire Blanche de Fès', 'Paille de Seigle Compressée', 'Chêne Huilé Clair', 'Cuivre Patiné'],
    description: 'Isolé sur les hauteurs du Cap Spartel, ce pavillon à haute valeur environnementale est dédié à la méditation corporelle. Conçu avec des matériaux exclusivement bio-sourcés et locaux, il respire de manière naturelle au gré du vent de Gibraltar.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '11', 
    title: 'Loft Industriel Racine', 
    category: 'RESIDENTIAL', 
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=95&w=1600',
    location: 'Casablanca (Quartier Racine), Maroc',
    year: '2022',
    surface: '240 m²',
    materials: ['Béton Ciré Brut', 'Acier Corten laminé à chaud', 'Canapés de Lin Froissé', 'Briques d’Ombre'],
    description: 'Reconversion d’un ancien atelier de confection textile en un loft résidentiel de caractère d’influence new-yorkaise mais agrémenté d’éléments texturés marocains. Les cloisons en verre structuré délimitent les zones de repos tout en laissant circuler la lumière zénithale continue.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=90&w=1200'
    ]
  },
  { 
    id: '12', 
    title: 'Galerie d’Art Contemporain', 
    category: 'COMMERCIAL', 
    imageUrl: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=95&w=1600',
    location: 'Casablanca, Gauthier, Maroc',
    year: '2024',
    surface: '450 m²',
    materials: ['Plâtre à la queue de renard', 'Béton Coulé Blanc Autolissant', 'Profilés Aluminium Invisible', 'Lumière Museale Erco Ergos'],
    description: 'Une scénographie dépouillée où le contenant s’efface devant l’art. La hauteur monumentale et l’éclairage indirect sans éblouissement de pointe ont été pensés spécifiquement pour accueillir des œuvres bidimensionnelles et sculpturales de très grand format.',
    secondaryImages: [
      'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&q=90&w=1200',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=90&w=1200'
    ]
  }
];
