import type { OngekiNoteLamp } from "rg-stats/js/algorithms/ongeki-rating";

export const COMBO_LAMPS = ["none", "fc", "ab", "abp"] as const;
export type ComboLamps = (typeof COMBO_LAMPS)[number];

export const LAMP_MAP: Record<ComboLamps, OngekiNoteLamp> = {
    none: "CLEAR",
    fc: "FULL COMBO",
    ab: "ALL BREAK",
    abp: "ALL BREAK+",
};

export const RANK_THRESHOLDS = [
    ["MAX", 1010000],
    ["SSS+", 1007500],
    ["SSS", 1000000],
    ["SS", 990000],
    ["S", 970000],
    ["AAA", 940000],
    ["AA", 900000],
    ["A", 850000],
    ["BBB", 800000],
    ["BB", 750000],
    ["B", 700000],
    ["C", 500000],
    ["D", 0],
] as const;
