import wadiAlSail from '../assets/project-wadi-al-sail-original.jpg';
import alLawzi from '../assets/project-al-lawzi-original.jpeg';
import marassiPark from '../assets/enhanced/project-marassi-park.webp';
import marassiShore from '../assets/enhanced/project-marassi-shore-night-pool.webp';
import danaMall from '../assets/enhanced/project-dana-mall.webp';
import iraqEmbassy from '../assets/enhanced/project-iraq-embassy.webp';
import kingdomMall from '../assets/enhanced/project-kingdom-mall-water-feature.webp';
import bahrainKuwait from '../assets/enhanced/project-bahrain-kuwait-embassy-profile.webp';
import riffaViews from '../assets/enhanced/project-riffa-views-pool-work.webp';
import youthSports from '../assets/enhanced/project-youth-sports-muharraq.webp';
import protoAmwaj from '../assets/enhanced/project-proto-amwaj-page4-last.webp';
import seefTerrasse from '../assets/enhanced/project-seef-terrasse.webp';
import oneOnlyResort from '../assets/enhanced/project-one-only-resort.webp';
import duratAlBahrain from '../assets/enhanced/project-durat-al-bahrain-mona-almoayyed.webp';
import beaconPrivateSchool from '../assets/enhanced/project-beacon-private-school.webp';
import marassiShoreFeatured from '../assets/project-marassi-shore-featured-enhanced.webp';
import oneOnlyFeatured from '../assets/project-one-only-featured-enhanced-v2.webp';
import seefTerrasseFeatured from '../assets/project-seef-terrasse-featured-enhanced.webp';

export const featuredProjectSlugs = [
  'one-only-resort',
  'marassi-shore',
  'seef-terrasse',
];

export const projects = [
  {
    slug: 'al-lawzi-rainwater-harvesting',
    originalWidth: 942,
    name: 'Al Lawzi Rainwater Harvesting System',
    type: 'Design, construction and operation',
    description: 'Design, construction and operation of the rainwater harvesting system in Al Lawzi. Client: Ministry of Municipalities Affairs and Agriculture. Main contractor: Saraya Contractors W.L.L. Astral Pools and Plumbing W.L.L. is the subcontractor.',
    image: alLawzi,
    alt: 'Project sign for the Al Lawzi rainwater harvesting system, listing Astral Pools and Plumbing as subcontractor',
    banner: true,
  },
  {
    slug: 'wadi-al-sail-rainwater-harvesting',
    originalWidth: 738,
    name: 'Wadi Al Sail Rainwater Harvesting System',
    type: 'Design, construction and operation',
    description: 'Design, construction and operation of the rainwater harvesting system in Wadi Al Sail. Client: Ministry of Municipalities Affairs and Agriculture. Main contractor: Saraya Contractors W.L.L. Astral Pools and Plumbing W.L.L. is the subcontractor.',
    image: wadiAlSail,
    alt: 'Project sign for the Wadi Al Sail rainwater harvesting system, listing Astral Pools and Plumbing as subcontractor',
    banner: true,
  },
  {
    slug: 'marassi-park',
    originalWidth: 1171,
    name: 'Marassi Park',
    type: 'Heat cool units',
    image: marassiPark,
    alt: 'Pool heating and cooling installation at Marassi Park',
  },
  {
    slug: 'marassi-shore',
    originalWidth: 547,
    name: 'Marassi Shore',
    type: 'Swimming pool / plant room',
    image: marassiShore,
    alt: 'Illuminated swimming pool and plant room works at Marassi Shore',
    featuredImage: marassiShoreFeatured,
    featuredWidth: 1672,
    featuredHeight: 941,
  },
  {
    slug: 'proto-amwaj',
    originalWidth: 535,
    name: 'Proto Amwaj',
    type: 'Swimming pool project',
    image: protoAmwaj,
    alt: 'Completed swimming pool project at Proto Amwaj',
  },
  {
    slug: 'seef-terrasse',
    originalWidth: 360,
    name: 'Seef Terrasse',
    type: 'Infinity pool',
    image: seefTerrasse,
    alt: 'Swimming pool under construction at Seef Terrasse',
    featuredImage: seefTerrasseFeatured,
    featuredWidth: 1672,
    featuredHeight: 941,
  },
  {
    slug: 'one-only-resort',
    originalWidth: 550,
    name: 'One & Only Resort',
    type: 'Swimming pool works',
    image: oneOnlyResort,
    alt: 'Tiled swimming pool works during construction at One & Only Resort',
    featuredImage: oneOnlyFeatured,
    featuredWidth: 1672,
    featuredHeight: 941,
  },
  {
    slug: 'durat-al-bahrain',
    originalWidth: 726,
    name: 'Durat Al Bahrain',
    type: 'Residential villa pool',
    image: duratAlBahrain,
    alt: 'Residential villa swimming pool at Durat Al Bahrain',
  },
  {
    slug: 'iraq-embassy-residence',
    originalWidth: 1387,
    name: 'Iraq Embassy Residence',
    type: 'Swimming pool',
    image: iraqEmbassy,
    alt: 'Swimming pool at the Iraq Embassy Residence',
  },
  {
    slug: 'dana-mall-manama',
    originalWidth: 1200,
    name: 'Dana Mall at Manama',
    type: 'Water supply, drainage and CDP',
    image: danaMall,
    alt: 'Water supply drainage and CDP works at Dana Mall in Manama',
  },
  {
    slug: 'kingdom-mall',
    originalWidth: 872,
    name: 'Kingdom Mall',
    type: 'Water feature works',
    image: kingdomMall,
    alt: 'Architectural water feature works at Kingdom Mall',
  },
  {
    slug: 'bahrain-kuwait-embassy',
    originalWidth: 1400,
    name: 'Bahrain Kuwait Embassy',
    type: 'Swimming pool',
    image: bahrainKuwait,
    alt: 'Swimming pool project at the Bahrain Kuwait Embassy',
  },
  {
    slug: 'park-3-riffa-views',
    originalWidth: 384,
    name: 'Park 3, Riffa Views',
    type: 'Swimming pool works',
    image: riffaViews,
    alt: 'Swimming pool works at Park 3 in Riffa Views',
  },
  {
    slug: 'youth-sports-muharraq',
    originalWidth: 695,
    name: 'Youth & Sports Muharraq',
    type: 'Fountain / water feature',
    image: youthSports,
    alt: 'Fountain and water feature at Youth and Sports Muharraq',
  },
  {
    slug: 'beacon-private-school',
    originalWidth: 410,
    name: 'Beacon Private School',
    type: 'External lighting and MEP works',
    image: beaconPrivateSchool,
    alt: 'External lighting and MEP works at Beacon Private School',
  },
];
