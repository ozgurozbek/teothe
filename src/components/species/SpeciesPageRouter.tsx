import type { ComponentType } from "react";
import AarakocraContent from "@/components/species/subpages/aarakocra";
import AasimarContent from "@/components/species/subpages/aasimar";
import AokinContent from "@/components/species/subpages/aokin";
import AstralElfContent from "@/components/species/subpages/astral-elf";
import AutognomeContent from "@/components/species/subpages/autognome";
import AvarielContent from "@/components/species/subpages/avariel";
import BugbearContent from "@/components/species/subpages/bugbear";
import CentaurContent from "@/components/species/subpages/centaur";
import ChangelingContent from "@/components/species/subpages/changeling";
import DargonestiContent from "@/components/species/subpages/dargonesti";
import DimernestiContent from "@/components/species/subpages/dimernesti";
import DragonbornContent from "@/components/species/subpages/dragonborn";
import DrowContent from "@/components/species/subpages/drow";
import DuergarContent from "@/components/species/subpages/duergar";
import DusklingContent from "@/components/species/subpages/duskling";
import DwarfContent from "@/components/species/subpages/dwarf";
import EladrinContent from "@/components/species/subpages/eladrin";
import ElfContent from "@/components/species/subpages/elf";
import FairyContent from "@/components/species/subpages/fairy";
import FirbolgContent from "@/components/species/subpages/firbolg";
import GenasiContent from "@/components/species/subpages/genasi";
import GiffContent from "@/components/species/subpages/giff";
import GithyankiContent from "@/components/species/subpages/githyanki";
import GithzeraiContent from "@/components/species/subpages/githzerai";
import GnomeContent from "@/components/species/subpages/gnome";
import GoblinContent from "@/components/species/subpages/goblin";
import GoliathContent from "@/components/species/subpages/goliath";
import GrungContent from "@/components/species/subpages/grung";
import HadozeeContent from "@/components/species/subpages/hadozee";
import HalfElfContent from "@/components/species/subpages/half-elf";
import HalfOrcContent from "@/components/species/subpages/half-orc";
import HalflingContent from "@/components/species/subpages/halfling";
import HarengonContent from "@/components/species/subpages/harengon";
import HobgoblinContent from "@/components/species/subpages/hobgoblin";
import HumanContent from "@/components/species/subpages/human";
import KalashtarContent from "@/components/species/subpages/kalashtar";
import KenderContent from "@/components/species/subpages/kender";
import KenkuContent from "@/components/species/subpages/kenku";
import KoboldContent from "@/components/species/subpages/kobold";
import KuotoaContent from "@/components/species/subpages/kuo-toa";
import LeoninContent from "@/components/species/subpages/leonin";
import LizardfolkContent from "@/components/species/subpages/lizardfolk";
import LocathahContent from "@/components/species/subpages/locathah";
import LoxodonContent from "@/components/species/subpages/loxodon";
import LythariContent from "@/components/species/subpages/lythari";
import MerfolkContent from "@/components/species/subpages/merfolk";
import MinotaurContent from "@/components/species/subpages/minotaur";
import OrcContent from "@/components/species/subpages/orc";
import OwlinContent from "@/components/species/subpages/owlin";
import PlasmoidContent from "@/components/species/subpages/plasmoid";
import SatyrContent from "@/components/species/subpages/satyr";
import ShadarkaiContent from "@/components/species/subpages/shadar-kai";
import ShifterContent from "@/components/species/subpages/shifter";
import SimicHybridContent from "@/components/species/subpages/simic-hybrid";
import SvirfneblinContent from "@/components/species/subpages/svirfneblin";
import TabaxiContent from "@/components/species/subpages/tabaxi";
import ThrikreenContent from "@/components/species/subpages/thri-kreen";
import TieflingContent from "@/components/species/subpages/tiefling";
import TortleContent from "@/components/species/subpages/tortle";
import TritonContent from "@/components/species/subpages/triton";
import VedalkenContent from "@/components/species/subpages/vedalken";
import VerdanContent from "@/components/species/subpages/verdan";
import WarforgedContent from "@/components/species/subpages/warforged";
import WoodElfContent from "@/components/species/subpages/wood-elf";
import YuantiContent from "@/components/species/subpages/yuan-ti";

const speciesPages: Record<string, ComponentType> = {
  "aarakocra": AarakocraContent,
  "aasimar": AasimarContent,
  "aokin": AokinContent,
  "astral-elf": AstralElfContent,
  "autognome": AutognomeContent,
  "avariel": AvarielContent,
  "bugbear": BugbearContent,
  "centaur": CentaurContent,
  "changeling": ChangelingContent,
  "dargonesti": DargonestiContent,
  "dimernesti": DimernestiContent,
  "dragonborn": DragonbornContent,
  "drow": DrowContent,
  "duergar": DuergarContent,
  "duskling": DusklingContent,
  "dwarf": DwarfContent,
  "eladrin": EladrinContent,
  "elf": ElfContent,
  "fairy": FairyContent,
  "firbolg": FirbolgContent,
  "genasi": GenasiContent,
  "giff": GiffContent,
  "githyanki": GithyankiContent,
  "githzerai": GithzeraiContent,
  "gnome": GnomeContent,
  "goblin": GoblinContent,
  "goliath": GoliathContent,
  "grung": GrungContent,
  "hadozee": HadozeeContent,
  "half-elf": HalfElfContent,
  "half-orc": HalfOrcContent,
  "halfling": HalflingContent,
  "harengon": HarengonContent,
  "hobgoblin": HobgoblinContent,
  "human": HumanContent,
  "kalashtar": KalashtarContent,
  "kender": KenderContent,
  "kenku": KenkuContent,
  "kobold": KoboldContent,
  "kuo-toa": KuotoaContent,
  "leonin": LeoninContent,
  "lizardfolk": LizardfolkContent,
  "locathah": LocathahContent,
  "loxodon": LoxodonContent,
  "lythari": LythariContent,
  "merfolk": MerfolkContent,
  "minotaur": MinotaurContent,
  "orc": OrcContent,
  "owlin": OwlinContent,
  "plasmoid": PlasmoidContent,
  "satyr": SatyrContent,
  "shadar-kai": ShadarkaiContent,
  "shifter": ShifterContent,
  "simic-hybrid": SimicHybridContent,
  "svirfneblin": SvirfneblinContent,
  "tabaxi": TabaxiContent,
  "thri-kreen": ThrikreenContent,
  "tiefling": TieflingContent,
  "tortle": TortleContent,
  "triton": TritonContent,
  "vedalken": VedalkenContent,
  "verdan": VerdanContent,
  "warforged": WarforgedContent,
  "wood-elf": WoodElfContent,
  "yuan-ti": YuantiContent,
};

function normaliseSpeciesId(id: string): string {
  return decodeURIComponent(id)
    .trim()
    .toLowerCase()
    .replace(/[ _]+/g, "-");
}

export function hasSpeciesPage(id: string): boolean {
  return Boolean(speciesPages[normaliseSpeciesId(id)]);
}

export function getSpeciesPageNames(): string[] {
  return Object.keys(speciesPages);
}

export default function SpeciesPageRouter({ id }: { id: string }) {
  const key = normaliseSpeciesId(id);
  const SpeciesPage = speciesPages[key];
  return SpeciesPage ? <SpeciesPage /> : null;
}
