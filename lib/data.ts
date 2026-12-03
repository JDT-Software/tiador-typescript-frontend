import type { Icon } from "@phosphor-icons/react";
import {
  Diamond,
  Drop,
  Gear,
  Leaf,
  MapTrifold,
  Buildings,
  Wrench,
  Anchor,
  Pipe,
} from "@phosphor-icons/react/dist/ssr";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: Icon;
  /** Decorative: the card title says what it is, so it renders with empty alt. */
  image: string;
};

/** The first service is the featured (large) card. */
export const SERVICES: Service[] = [
  {
    slug: "borehole-drilling",
    title: "Water borehole drilling",
    description:
      "Borehole drilling for homes, businesses and farms. Our experienced team delivers reliable water solutions across South Africa.",
    icon: Pipe,
    image: "/images/services/borehole-drilling.jpg",
  },
  {
    slug: "survey",
    title: "Survey services",
    description: "Geological and geophysical divining surveys that show where to drill.",
    icon: MapTrifold,
    image: "/images/services/survey.jpg",
  },
  {
    slug: "maintenance",
    title: "Maintenance and repairs",
    description: "Maintenance and repair for existing boreholes.",
    icon: Wrench,
    image: "/images/services/maintenance.jpg",
  },
  {
    slug: "water-quality",
    title: "Water quality testing",
    description: "Water quality analysis and testing, so you know it's safe to drink.",
    icon: Drop,
    image: "/images/services/water-quality.jpg",
  },
  {
    slug: "mineral-exploration",
    title: "Mineral exploration",
    description: "Reverse circulation and percussion drilling.",
    icon: Diamond,
    image: "/images/services/mineral-exploration.jpg",
  },
  {
    slug: "equipping",
    title: "Borehole equipping",
    description: "Pump, tank and pressure pump installation and maintenance.",
    icon: Gear,
    image: "/images/services/equipping.jpg",
  },
  {
    slug: "equipment-recovery",
    title: "Equipment recovery",
    description: "Fishing out stuck or damaged equipment from boreholes.",
    icon: Anchor,
    image: "/images/services/equipment-recovery.jpg",
  },
  {
    slug: "green-energy",
    title: "Green energy water pumps",
    description: "Design, manufacture and installation of kinetic-energy RAM pump systems.",
    icon: Leaf,
    image: "/images/services/green-energy.jpg",
  },
  {
    slug: "urban-drilling",
    title: "Urban drilling",
    description: "Drilling in built-up areas with minimal disruption, within local regulations.",
    icon: Buildings,
    image: "/images/services/urban-drilling.jpg",
  },
];

/**
 * `value` is what the number counts up to; `display` is what the page shows
 * without JavaScript and when motion is reduced. A stat with no `value`
 * (like "Zero") is shown as-is.
 *
 * TODO: confirm every figure with Kobus before launch. These were copied from
 * the old site and nothing backs them up yet.
 */
export type Stat = { label: string; display: string; value?: number; suffix?: string };

export const STATS: Stat[] = [
  { label: "Success rate", display: "98%", value: 98, suffix: "%" },
  { label: "Deepest borehole", display: "350 m", value: 350, suffix: " m" },
  { label: "First-time strike rate", display: "90%", value: 90, suffix: "%" },
  { label: "Average project time", display: "72 hrs", value: 72, suffix: " hrs" },
  { label: "Average water yield", display: "15 L/min", value: 15, suffix: " L/min" },
  { label: "Environmental incidents", display: "Zero" },
];

export type GalleryImage = { src: string; alt: string; width: number; height: number };

export const GALLERY: GalleryImage[] = [
  { src: "/images/gallery/project-1.jpg", alt: "Tiador borehole drilling project in South Africa", width: 960, height: 1280 },
  { src: "/images/gallery/project-2.jpg", alt: "Water borehole drilling in Limpopo", width: 1200, height: 1600 },
  { src: "/images/gallery/project-3.jpg", alt: "Commercial borehole drilling equipment", width: 1600, height: 900 },
];

/** The order a typical job runs in. Each step maps to a service above. */
export type ProcessStep = { title: string; text: string };

export const PROCESS: ProcessStep[] = [
  { title: "Survey", text: "A geological and geophysical survey shows where the water is before we drill." },
  { title: "Drill", text: "Our rigs drill the borehole, at home, on the farm or in town, with minimal disruption." },
  { title: "Test", text: "We test the water quality and yield, so you know what you have and that it's safe." },
  { title: "Equip", text: "Pump, tank and pressure system installed, then maintained for years after." },
];

