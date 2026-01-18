import { RANKS, TIERS } from "../../constants/tier";
import { Rank, Tier } from "../../types/tier";

export function isTier(value: string): value is Tier {
  return TIERS.includes(value as Tier);
}

export function isRank(value: string): boolean {
  return RANKS.includes(value as Rank);
}
