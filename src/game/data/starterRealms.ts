import type { RealmArchetype } from "../types";

export const starterRealms: RealmArchetype[] = [
  {
    id: "iron-holdfast",
    name: "Iron Holdfast",
    motto: "Stone walls, patient armies, endless stores.",
    era: "founding",
    bonuses: ["Fortification", "Ore production", "Siege resistance"],
  },
  {
    id: "sunmere-court",
    name: "Sunmere Court",
    motto: "Trade routes bind what armies cannot hold.",
    era: "reconstruction",
    bonuses: ["Commerce", "Diplomacy", "Population growth"],
  },
  {
    id: "stormfen-clans",
    name: "Stormfen Clans",
    motto: "Fast riders, wild scouts, storms at our backs.",
    era: "war",
    bonuses: ["Raiding", "Reconnaissance", "Cavalry speed"],
  },
];
