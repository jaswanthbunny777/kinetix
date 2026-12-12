import x1Obsidian from '../assets/images/x1-obsidian.jpg';
import x1Silver from '../assets/images/x1-silver.jpg';
import x1Cobalt from '../assets/images/x1-cobalt.jpg';
import x1AeroDetail from '../assets/images/x1-aero-detail.jpg';
import x1Interior from '../assets/images/x1-interior.jpg';

import gtObsidian from '../assets/images/gt-obsidian.jpg';
import gtSilver from '../assets/images/gt-silver.jpg';
import gtSlate from '../assets/images/gt-slate.jpg';

import eonTitanium from '../assets/images/eon-titanium.jpg';
import eonStealth from '../assets/images/eon-stealth.jpg';

import brandIntroImg from '../assets/images/brand-intro.jpg';

export type VehicleSlug = 'x1' | 'gt' | 'eon';

export interface VehicleColorOption {
  id: string;
  name: string;
  finishType: string;
  swatchHex: string;
  image: string;
  alt: string;
}

export interface VehicleGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface VehicleHighlight {
  code: string;
  title: string;
  description: string;
  metric: string;
}

export interface VehicleModel {
  slug: VehicleSlug;
  name: string;
  shortName: string;
  category: string;
  badge: string;
  shortDescription: string;
  heroDescription: string;
  heroImage: string;
  specs: {
    power: string;
    powerNumeric: number;
    acceleration: string;
    accelerationShort: string;
    accelerationNumeric: number;
    topSpeed: string;
    topSpeedNumeric: number;
    range: string;
    rangeNumeric: number;
    drivetrain: string;
    architecture: string;
    chassis: string;
  };
  colors: VehicleColorOption[];
  gallery: VehicleGalleryItem[];
  highlights: VehicleHighlight[];
}

export const BRAND_IMAGES = {
  hero: x1Obsidian,
  brandIntro: brandIntroImg,
  experience: x1AeroDetail,
  cockpit: x1Interior,
};

export const VEHICLES: VehicleModel[] = [
  {
    slug: 'x1',
    name: 'KINETIX X1',
    shortName: 'X1',
    category: 'Flagship Electric Hypercar',
    badge: 'Flagship',
    shortDescription:
      'An uncompromising electric hypercar engineered to redefine acceleration, control, and aerodynamic precision.',
    heroDescription:
      'Sculpted in carbon fiber and propelled by four independent electric motors, the Kinetix X1 delivers instantaneous torque vectoring with zero visual excess.',
    heroImage: x1Obsidian,
    specs: {
      power: '1,200 HP',
      powerNumeric: 1200,
      acceleration: '2.1 seconds',
      accelerationShort: '2.1 s',
      accelerationNumeric: 2.1,
      topSpeed: '350 km/h',
      topSpeedNumeric: 350,
      range: '650 km',
      rangeNumeric: 650,
      drivetrain: 'Quad-Motor Torque-Vectored AWD',
      architecture: '900V Solid-State Concept Pack',
      chassis: 'Autoclaved Carbon Monocoque',
    },
    colors: [
      {
        id: 'x1-obsidian',
        name: 'Obsidian Carbon',
        finishType: 'Deep Metallic Gloss',
        swatchHex: '#121418',
        image: x1Obsidian,
        alt: 'Kinetix X1 finished in Obsidian Carbon metallic gloss',
      },
      {
        id: 'x1-silver',
        name: 'Liquid Titanium Silver',
        finishType: 'Satin Metallic',
        swatchHex: '#C4C9D2',
        image: x1Silver,
        alt: 'Kinetix X1 finished in Liquid Titanium Silver',
      },
      {
        id: 'x1-cobalt',
        name: 'Midnight Cobalt Slate',
        finishType: 'Deep Metallic Pearl',
        swatchHex: '#25344B',
        image: x1Cobalt,
        alt: 'Kinetix X1 finished in Midnight Cobalt Slate',
      },
    ],
    gallery: [
      {
        id: 'x1-g1',
        src: x1Obsidian,
        alt: 'Kinetix X1 front three-quarter studio profile in Obsidian Carbon',
        caption: 'Front Aero Stance — Obsidian Carbon',
      },
      {
        id: 'x1-g2',
        src: x1AeroDetail,
        alt: 'Kinetix X1 rear forged carbon diffuser and electric blue light bar',
        caption: 'Active Carbon Venturi Diffuser & Blade Light',
      },
      {
        id: 'x1-g3',
        src: x1Interior,
        alt: 'Kinetix X1 forged carbon yoke and minimalist digital cockpit',
        caption: 'Driver-Focused Carbon Cockpit',
      },
      {
        id: 'x1-g4',
        src: x1Silver,
        alt: 'Kinetix X1 studio view in Liquid Titanium Silver',
        caption: 'Liquid Titanium Silver Studio Specification',
      },
      {
        id: 'x1-g5',
        src: x1Cobalt,
        alt: 'Kinetix X1 studio view in Midnight Cobalt Slate',
        caption: 'Midnight Cobalt Slate Aero Profile',
      },
    ],
    highlights: [
      {
        code: '01',
        title: 'Active Venturi Aero',
        description:
          'Underbody channels and adaptive rear diffuser vanes continuously balance drag reduction and cornering downforce.',
        metric: 'Adaptive Ground Effect',
      },
      {
        code: '02',
        title: 'Quad-Motor Precision',
        description:
          'Independent wheel-level torque modulation reacts in milliseconds for surgical stability under full 1,200 HP launch.',
        metric: '1,200 HP Concept Output',
      },
      {
        code: '03',
        title: 'Monolithic Carbon Cockpit',
        description:
          'Forged carbon yoke geometry and low-glare telemetry keep every control aligned with the driver’s sightline.',
        metric: 'Driver-Centric Architecture',
      },
    ],
  },
  {
    slug: 'gt',
    name: 'KINETIX GT',
    shortName: 'GT',
    category: 'Luxury Electric Grand Tourer',
    badge: 'Grand Tourer',
    shortDescription:
      'Long-distance electric poise pairing sculpted fastback proportions with effortless continental range.',
    heroDescription:
      'Designed to cross continents in near-silence, the Kinetix GT harmonises grand touring comfort with instantaneous electric acceleration and 800 km concept endurance.',
    heroImage: gtObsidian,
    specs: {
      power: '850 HP',
      powerNumeric: 850,
      acceleration: '2.8 seconds',
      accelerationShort: '2.8 s',
      accelerationNumeric: 2.8,
      topSpeed: '300 km/h',
      topSpeedNumeric: 300,
      range: '800 km',
      rangeNumeric: 800,
      drivetrain: 'Dual-Motor Long-Range AWD',
      architecture: '800V High-Density Grand Tourer Pack',
      chassis: 'Carbon-Aluminium Hybrid Spaceframe',
    },
    colors: [
      {
        id: 'gt-obsidian',
        name: 'Obsidian Metallic',
        finishType: 'Deep Gloss',
        swatchHex: '#13161B',
        image: gtObsidian,
        alt: 'Kinetix GT finished in Obsidian Metallic',
      },
      {
        id: 'gt-silver',
        name: 'Brushed Platinum Silver',
        finishType: 'Satin Metallic',
        swatchHex: '#BCC2CC',
        image: gtSilver,
        alt: 'Kinetix GT finished in Brushed Platinum Silver',
      },
      {
        id: 'gt-slate',
        name: 'Midnight Slate Graphite',
        finishType: 'Metallic Satin',
        swatchHex: '#3A4656',
        image: gtSlate,
        alt: 'Kinetix GT finished in Midnight Slate Graphite',
      },
    ],
    gallery: [
      {
        id: 'gt-g1',
        src: gtObsidian,
        alt: 'Kinetix GT front three-quarter profile in Obsidian Metallic',
        caption: 'Long-Wheelbase Fastback Silhouette',
      },
      {
        id: 'gt-g2',
        src: gtSilver,
        alt: 'Kinetix GT in Brushed Platinum Silver inside dark studio',
        caption: 'Brushed Platinum Silver — Studio Profile',
      },
      {
        id: 'gt-g3',
        src: gtSlate,
        alt: 'Kinetix GT in Midnight Slate Graphite showing turbine aero wheels',
        caption: 'Midnight Slate Graphite & Turbine Aero Wheels',
      },
      {
        id: 'gt-g4',
        src: x1Interior,
        alt: 'Kinetix minimalist electric cabin and digital instrument architecture',
        caption: 'Acoustic Cabin & Minimalist Telemetry',
      },
    ],
    highlights: [
      {
        code: '01',
        title: 'Continental Endurance',
        description:
          'Low-drag fastback surfacing and thermal-optimised battery management deliver an estimated 800 km concept range.',
        metric: '800 km Concept Range',
      },
      {
        code: '02',
        title: 'Adaptive Air Kinematics',
        description:
          'Predictive suspension calibration reads road geometry ahead to maintain composure across mountain passes and motorways.',
        metric: 'Dual-Valve Active Dampers',
      },
      {
        code: '03',
        title: 'Whisper-Quiet Luxury',
        description:
          'Laminated acoustic glass and seamless flush bodywork isolate the cabin from wind turbulence at high speed.',
        metric: 'Acoustic Sanctuary',
      },
    ],
  },
  {
    slug: 'eon',
    name: 'KINETIX EON',
    shortName: 'EON',
    category: 'Electric Concept Hypercar',
    badge: 'Concept',
    shortDescription:
      'A forward-looking electric concept hypercar exploring canopy aerodynamics and next-generation energy density.',
    heroDescription:
      'Born as Kinetix Motors’ experimental design manifesto, the EON fuses a seamless wraparound glass canopy with sculpted hollow-channel airflow.',
    heroImage: eonTitanium,
    specs: {
      power: '1,000 HP',
      powerNumeric: 1000,
      acceleration: '2.4 seconds',
      accelerationShort: '2.4 s',
      accelerationNumeric: 2.4,
      topSpeed: '330 km/h',
      topSpeedNumeric: 330,
      range: '700 km',
      rangeNumeric: 700,
      drivetrain: 'Tri-Motor Axial-Flux Concept',
      architecture: 'Next-Gen Structural Cell Pack',
      chassis: 'Monolithic Carbon Canopy Shell',
    },
    colors: [
      {
        id: 'eon-titanium',
        name: 'Gunmetal Titanium',
        finishType: 'Liquid Satin',
        swatchHex: '#7A828E',
        image: eonTitanium,
        alt: 'Kinetix EON finished in Gunmetal Titanium',
      },
      {
        id: 'eon-stealth',
        name: 'Stealth Matte Carbon',
        finishType: 'Exposed Weave Matte',
        swatchHex: '#1D2026',
        image: eonStealth,
        alt: 'Kinetix EON finished in Stealth Matte Carbon',
      },
    ],
    gallery: [
      {
        id: 'eon-g1',
        src: eonTitanium,
        alt: 'Kinetix EON in Gunmetal Titanium inside dark void studio',
        caption: 'Gunmetal Titanium — Concept Canopy Form',
      },
      {
        id: 'eon-g2',
        src: eonStealth,
        alt: 'Kinetix EON in Stealth Matte Carbon profile view',
        caption: 'Stealth Matte Carbon Side Channel',
      },
      {
        id: 'eon-g3',
        src: x1AeroDetail,
        alt: 'Sculpted carbon diffuser and horizontal electric blue blade lighting',
        caption: 'Rear Venturi & Laser Light Architecture',
      },
      {
        id: 'eon-g4',
        src: brandIntroImg,
        alt: 'Silhouette rim lighting highlighting Kinetix aerodynamic roofline',
        caption: 'Aerodynamic Silhouette Study',
      },
    ],
    highlights: [
      {
        code: '01',
        title: 'Canopy Flow Architecture',
        description:
          'A continuous glass canopy tapers into twin rear buttresses, guiding clean airflow directly over the rear deck.',
        metric: 'Seamless Glass Canopy',
      },
      {
        code: '02',
        title: 'Axial-Flux Density',
        description:
          'Compact axial-flux concept drive units shed unsprung weight while delivering 1,000 HP of linear electric surge.',
        metric: '1,000 HP Tri-Motor',
      },
      {
        code: '03',
        title: 'Laser Blade Optics',
        description:
          'Ultra-thin electric-blue micro-optics replace traditional headlamp housings to preserve pure aerodynamic surfacing.',
        metric: 'Micro-Optic Signature',
      },
    ],
  },
];

export function getVehicleBySlug(slug?: string): VehicleModel | undefined {
  return VEHICLES.find((v) => v.slug === slug);
}
