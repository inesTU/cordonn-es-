import proj4 from "proj4";
import { systems, SYSTEM_KEYS } from "./systems";

proj4.defs("LAMBERT_NT", systems[SYSTEM_KEYS.LAMBERT_NT].proj4def);

export function convertToWGS84(systemKey: string, xRaw: any, yRaw: any) {
  let x = parseFloat(String(xRaw).replace(",", "."));
  let y = parseFloat(String(yRaw).replace(",", "."));

  if (isNaN(x) || isNaN(y)) {
    throw new Error("Coordonnées X/Y invalides");
  }

  const system = systems[systemKey];
  if (!system) throw new Error("Système non défini");

  if (system.offsetX !== undefined && system.offsetY !== undefined) {
    x = x + system.offsetX;
    y = y + system.offsetY;
  }

  const [lon, lat] = proj4("LAMBERT_NT", proj4.WGS84, [x, y]);

  return { lat, lon };
}
