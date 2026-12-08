import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpeciesPageRouter, {
  hasSpeciesPage,
  getSpeciesPageNames,
} from "@/components/species/SpeciesPageRouter";

type PageProps = {
  params: Promise<{ name: string }>;
};

const metadata: Record<string, Metadata> = {
  aarakocra: {
    title: "Aarakocra",
    description:
      "Aarakocra are avian beings with colorful feathers, known for their love of freedom and guardianship of the skies.",
  },
  aasimar: {
    title: "Aasimar",
    description:
      "Aasimar are mortals touched by celestial power, often driven to champion good and uphold justice.",
  },
  aokin: {
    title: "Aokin",
    description:
      "The Aokin are nature-bound beings from Teothe, shaped by ancestral traditions and a deep connection to the cosmos.",
  },
  "astral-elf": {
    title: "Astral Elf",
    description:
      "Astral elves are an elven lineage distinguished by their otherworldly appearance, longevity, and innate magical abilities.",
  },
  autognome: {
    title: "Autognome",
    description:
      "Autognomes are small mechanical beings created in the likeness of gnomes, possessing independent thought, personality, and the ability to maintain themselves.",
  },
  avariel: {
    title: "Avariel",
    description:
      "Avariel are winged elves whose feathered wings give them the ability to fly, setting them apart from other elven peoples.",
  },
  bugbear: {
    title: "Bugbear",
    description:
      "Bugbears are large, brutish creatures, blending surprising stealth with strength, often underestimated by their foes.",
  },
  centaur: {
    title: "Centaur",
    description:
      "Centaurs are equine humanoids with the upper bodies of people and the lower bodies of horses, combining humanoid intelligence with great speed and physical power.",
  },
  changeling: {
    title: "Changeling",
    description:
      "Changelings are shape-shifters, capable of altering their appearance at will, often hiding their true selves beneath a façade.",
  },
  dargonesti: {
    title: "Dargonesti",
    description:
      "Dargonesti are aquatic elves adapted to life beneath the sea, distinguished by their ability to move through underwater environments and their connection to oceanic cultures.",
  },
  dimernesti: {
    title: "Dimernesti",
    description:
      "Dimernesti are aquatic elves associated with coastal and shallow-water environments, possessing distinctive adaptations for life beneath the waves.",
  },
  dragonborn: {
    title: "Dragonborn",
    description:
      "Dragonborn are proud, draconic humanoids, known for their honor and strength, often seeking to prove their worth to their kin.",
  },
  drow: {
    title: "Drow",
    description:
      "Drow are dark elves from the Underdark, known for their cunning, innate magical abilities, and complex societal structures.",
  },
  duergar: {
    title: "Duergar",
    description:
      "Duergar are grey dwarves known for their resilience and innate magical abilities, with a long history of subterranean life and distinctive cultural traditions.",
  },
  duskling: {
    title: "Duskling",
    description:
      "Dusklings are fey beings associated with twilight and the shadowed borders of the natural world, possessing unusual appearances and supernatural traits.",
  },
  dwarf: {
    title: "Dwarf",
    description:
      "Dwarves are stout and hardy, famed for their craftsmanship, resilience, and a deep connection to their mountain homes.",
  },
  eladrin: {
    title: "Eladrin",
    description:
      "Eladrin are fey-touched elves whose magical nature is reflected in their changing appearance and strong connection to emotion and the natural world.",
  },
  elf: {
    title: "Elf",
    description:
      "Elves are graceful and agile beings, with a natural affinity for magic and a deep connection to the forests and the fey.",
  },
  fairy: {
    title: "Fairy",
    description:
      "Fairies are small fey beings with magical abilities and delicate wings, often associated with the natural world and the strange beauty of enchanted places.",
  },
  firbolg: {
    title: "Firbolg",
    description:
      "Firbolgs are gentle giant-kin with a strong connection to nature, known for their considerable physical stature and innate magical abilities.",
  },
  genasi: {
    title: "Genasi",
    description:
      "Genasi are beings infused with elemental power, embodying the traits of air, earth, fire, or water, and often seen as outsiders.",
  },
  giff: {
    title: "Giff",
    description:
      "Giff are powerfully built, hippopotamus-like humanoids known for their imposing physiques, martial traditions, and distinctive cultural identity.",
  },
  githyanki: {
    title: "Githyanki",
    description:
      "Githyanki are martial humanoids with a shared ancestral origin with the githzerai, recognised for their disciplined combat traditions and psionic abilities.",
  },
  githzerai: {
    title: "Githzerai",
    description:
      "Githzerai are disciplined humanoids with a shared ancestral origin with the githyanki, known for their mental discipline, monastic traditions, and psionic abilities.",
  },
  gnome: {
    title: "Gnome",
    description:
      "Gnomes are clever and inventive, known for their curiosity and knack for tinkering with magic and technology.",
  },
  goblin: {
    title: "Goblin",
    description:
      "Goblins are small goblinoid humanoids known for their resourcefulness, adaptability, and ability to survive in challenging environments.",
  },
  goliath: {
    title: "Goliath",
    description:
      "Goliaths are towering and powerful, often found in mountainous regions, they value strength, endurance, and communal living.",
  },
  grung: {
    title: "Grung",
    description:
      "Grung are small, frog-like humanoids whose brightly coloured skin is associated with distinct castes and natural poisonous secretions.",
  },
  hadozee: {
    title: "Hadozee",
    description:
      "Hadozee are simian humanoids with gliding membranes that allow them to move through the air, distinguished by their agility and arboreal adaptations.",
  },
  "half-elf": {
    title: "Half-elf",
    description:
      "Half-elves combine the best traits of humans and elves, often navigating two worlds while seeking to carve out their own identity.",
  },
  "half-orc": {
    title: "Half-orc",
    description:
      "Half-orcs are a blend of human and orc heritage, often struggling with their dual nature while displaying fierce strength and resilience.",
  },
  halfling: {
    title: "Halfling",
    description:
      "Halflings are small and nimble folk, known for their resourcefulness, love for comfort, and ability to go unnoticed.",
  },
  harengon: {
    title: "Harengon",
    description:
      "Harengons are rabbit-like humanoids with powerful legs, keen senses, and exceptional agility, combining quick reflexes with an instinctive awareness of their surroundings.",
  },
  hobgoblin: {
    title: "Hobgoblin",
    description:
      "Hobgoblins are disciplined goblinoid humanoids known for their military organisation, tactical skill, and strong traditions of cooperation and hierarchy.",
  },
  human: {
    title: "Human",
    description:
      "Humans are versatile and ambitious, capable of adapting to any environment and driven by a desire to explore and innovate.",
  },
  kalashtar: {
    title: "Kalashtar",
    description:
      "Kalashtar are humanoids psychically linked to spiritual beings from the realm of dreams, resulting in distinctive mental abilities and unusual spiritual awareness.",
  },
  kender: {
    title: "Kender",
    description:
      "Kender are small humanoids recognised for their curiosity, fearlessness, nimbleness, and distinctive approach to possessions and exploration.",
  },
  kenku: {
    title: "Kenku",
    description:
      "Kenku are avian humanoids, skilled in mimicry and stealth, often struggling with their lost ability to fly and seeking to reclaim their heritage.",
  },
  kobold: {
    title: "Kobold",
    description:
      "Kobolds are small reptilian humanoids with draconic associations, known for their resourcefulness, trap-making skills, and ability to work together.",
  },
  "kuo-toa": {
    title: "Kuo-toa",
    description:
      "Kuo-toa are aquatic, fish-like humanoids with unusual perceptive and religious traditions, adapted to life in underground waterways and submerged settlements.",
  },
  leonin: {
    title: "Leonin",
    description:
      "Leonin are proud, lion-like humanoids who value honor and strength, often living in tribes and defending their territory fiercely.",
  },
  lizardfolk: {
    title: "Lizardfolk",
    description:
      "Lizardfolk are reptilian humanoids adapted to marshes, swamps, and wetlands, possessing natural resilience and physical traits suited to aquatic environments.",
  },
  locathah: {
    title: "Locathah",
    description:
      "Locathah are fish-like aquatic humanoids who live in underwater communities, relying on their physical adaptations and close-knit societies to survive.",
  },
  loxodon: {
    title: "Loxodon",
    description:
      "Loxodons are elephantine humanoids, known for their wisdom, compassion, and strong sense of community.",
  },
  lythari: {
    title: "Lythari",
    description:
      "Lythari are an elven lineage with the supernatural ability to assume wolf form, combining elven characteristics with an affinity for the wild.",
  },
  merfolk: {
    title: "Merfolk",
    description:
      "Merfolk are aquatic humanoids with the upper bodies of people and the lower bodies of fish, adapted to life in oceans and other underwater environments.",
  },
  minotaur: {
    title: "Minotaur",
    description:
      "Minotaurs are imposing, horned humanoids with powerful physiques, known for their physical strength, resilience, and distinctive labyrinthine heritage.",
  },
  orc: {
    title: "Orc",
    description:
      "Orcs are physically powerful humanoids with a strong survival instinct, distinctive cultural traditions, and a reputation for endurance and martial prowess.",
  },
  owlin: {
    title: "Owlin",
    description:
      "Owlin are owl-like humanoids with feathered bodies, keen senses, and the ability to fly silently on their wings.",
  },
  plasmoid: {
    title: "Plasmoid",
    description:
      "Plasmoids are amorphous beings composed of a flexible, gelatinous substance, able to alter their shape and move through spaces that rigid-bodied creatures cannot enter.",
  },
  satyr: {
    title: "Satyr",
    description:
      "Satyrs are fey humanoids with goat-like legs, horns, and a natural affinity for music, celebration, and the untamed aspects of nature.",
  },
  "shadar-kai": {
    title: "Shadar-kai",
    description:
      "Shadar-kai are an elven lineage touched by shadow, recognised for their unusual appearance, supernatural resilience, and innate magical abilities.",
  },
  shifter: {
    title: "Shifter",
    description:
      "Shifters are descendants of humans and lycanthropes, capable of taking on bestial traits and embodying primal instincts.",
  },
  "simic-hybrid": {
    title: "Simic Hybrid",
    description:
      "Simic hybrids are humanoids whose bodies have been magically altered with animal characteristics, giving them specialised physical adaptations.",
  },
  svirfneblin: {
    title: "Svirfneblin",
    description:
      "Svirfneblin, or deep gnomes, are a subrace of gnomes dwelling in the Underdark, known for their stealth, magic, and elusive nature.",
  },
  tabaxi: {
    title: "Tabaxi",
    description:
      "Tabaxi are feline humanoids with cat-like features, natural agility, and a strong sense of curiosity that often draws them towards discovery and exploration.",
  },
  "thri-kreen": {
    title: "Thri-kreen",
    description:
      "Thri-kreen are insectoid humanoids with chitinous exoskeletons, multiple limbs, and distinctive biological adaptations suited to harsh environments.",
  },
  tiefling: {
    title: "Tiefling",
    description:
      "Tieflings bear the legacy of infernal heritage, marked by their unusual appearance and often grappling with societal prejudices.",
  },
  tortle: {
    title: "Tortle",
    description:
      "Tortles are turtle-like humanoids with a slow and steady demeanor, known for their deep connection to the sea and nature.",
  },
  triton: {
    title: "Triton",
    description:
      "Tritons are aquatic humanoids with the ability to breathe underwater, adapted to oceanic environments and possessing innate magical abilities.",
  },
  vedalken: {
    title: "Vedalken",
    description:
      "Vedalken are blue-skinned humanoids recognised for their analytical minds, disciplined approach to learning, and pursuit of knowledge and perfection.",
  },
  verdan: {
    title: "Verdan",
    description:
      "Verdan are unusual goblinoid humanoids transformed by chaotic magic, distinguished by their changing physical characteristics and empathic abilities.",
  },
  warforged: {
    title: "Warforged",
    description:
      "Warforged are living constructs, created for battle but seeking purpose and identity beyond their original design.",
  },
  "wood-elf": {
    title: "Wood Elf",
    description:
      "Wood elves are an elven lineage associated with forests and natural environments, known for their agility, keen senses, and ability to move through woodland terrain.",
  },
  "yuan-ti": {
    title: "Yuan-ti",
    description:
      "Yuan-ti are serpent-associated humanoids whose physical forms range from largely human-like to distinctly serpentine, often possessing innate magical abilities and resistance to poison.",
  },
};

export default async function SpeciesPage({ params }: PageProps) {
  const { name } = await params;

  if (!hasSpeciesPage(name)) {
    notFound();
  }

  return <SpeciesPageRouter id={name} />;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { name } = await params;

  const key = decodeURIComponent(name)
    .trim()
    .toLowerCase()
    .replace(/[ _]+/g, "-");

  if (metadata[key]) {
    return metadata[key];
  }

  const title = key
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  return {
    title,
    description: `Species lore and reference for ${title}.`,
  };
}

export async function generateStaticParams() {
  return getSpeciesPageNames().map((name: string) => ({
    name,
  }));
}