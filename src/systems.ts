export const SYSTEM_KEYS = {
  LAMBERT_NT: "lambertNT",
  KASBAH: "kasbah",
  ORIGINE_UNIQUE: "origineUnique",
  IGN: "ign",
} as const;

export type SystemKey = keyof typeof SYSTEM_KEYS;

export const systems: any = {
  [SYSTEM_KEYS.LAMBERT_NT]: {
    key: SYSTEM_KEYS.LAMBERT_NT,
    name: "Lambert Nord Tunisie (Lambert NT)",
    proj4def:
      "+proj=lcc +lat_1=36.8666666667 +lat_2=37.2 +lat_0=36.8666666667 +lon_0=10.4 +x_0=500000 +y_0=300000 +ellps=clrk80 +units=m +no_defs",
  },

  [SYSTEM_KEYS.KASBAH]: {
    key: SYSTEM_KEYS.KASBAH,
    name: "Kasbah",
    offsetX: -4200.0,
    offsetY: -6200.0,
  },

  [SYSTEM_KEYS.ORIGINE_UNIQUE]: {
    key: SYSTEM_KEYS.ORIGINE_UNIQUE,
    name: "Origine Unique",
    offsetX: 0,
    offsetY: 0,
  },

  [SYSTEM_KEYS.IGN]: {
    key: SYSTEM_KEYS.IGN,
    name: "IGN",
    offsetX: 560000.0,
    offsetY: 340000.0,
  },
};
