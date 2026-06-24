export type RealmEra = "founding" | "war" | "reconstruction";

export type RealmArchetype = {
  id: string;
  name: string;
  motto: string;
  era: RealmEra;
  bonuses: string[];
};

export type CommanderPreview = {
  rulerName: string;
  realmId: string;
  rememberSession: boolean;
};
