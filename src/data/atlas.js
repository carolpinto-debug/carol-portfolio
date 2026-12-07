import { tiers } from "./profile";

// Every project is a chapter in the atlas. The accent follows what the project does.
export const chapter = {
  groundzero: ["01", "Place"],
  docuproof: ["02", "Evidence"],
  hospital: ["03", "Resilience"],
  silentsos: ["04", "Safety"],
  sampark: ["05", "Connection"],
  batterbox: ["06", "Commerce"],
  mgnrega: ["07", "Insight"],
  pds: ["08", "Data craft"],
  visitor: ["09", "Records"],
};

export const accent = {
  groundzero: "#2E8B7F",
  docuproof: "#E65F3E",
  hospital: "#4059B8",
  silentsos: "#C2483A",
  sampark: "#6C7A3A",
  batterbox: "#9A5B2E",
  mgnrega: "#4059B8",
  pds: "#4059B8",
  visitor: "#6B6E70",
};

export const awardFor = (id) => {
  for (const t of tiers) {
    const hit = t.items.find((x) => x.project === id);
    if (hit) return `${t.tier}, ${hit.event}`;
  }
  return null;
};

export const short = { hospital: "Hospital IoT", mgnrega: "MGNREGA Dashboard", pds: "PDS Feature Craft", visitor: "Visitor Log" };
