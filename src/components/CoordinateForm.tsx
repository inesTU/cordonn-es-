// src/components/CoordinateForm.tsx
import { useState } from "react";
import { systems, SYSTEM_KEYS } from "../systems";
import { convertToWGS84 } from "../converter";

export default function CoordinateForm() {
  const [systemKey, setSystemKey] = useState<string>(SYSTEM_KEYS.LAMBERT_NT);
  const [x, setX] = useState<string>("");
  const [y, setY] = useState<string>("");
  const [result, setResult] = useState<{ lat: number; lon: number } | null>(null);
  const [error, setError] = useState<string>("");

  const handleConvert = () => {
    setError("");
    try {
      const r = convertToWGS84(systemKey, x, y);
      setResult(r);
    } catch (err: any) {
      setError(err.message || "Erreur de conversion");
      setResult(null);
    }
  };

  const openGoogleMaps = () => {
    if (!result) return;
    window.open(`https://www.google.com/maps?q=${result.lat},${result.lon}`, "_blank");
  };

  const openGoogleEarth = () => {
    if (!result) return;
    window.open(
      `https://earth.google.com/web/@${result.lat},${result.lon},1000a,35y,0h,0t,0r`,
      "_blank"
    );
  };

  return (
    <div style={{ maxWidth: 720, margin: "20px auto", fontFamily: "Arial" }}>
      <h2>Convertisseur de coordonnées → GPS (WGS84)</h2>

      <label>Système :</label>
      <select value={systemKey} onChange={(e) => setSystemKey(e.target.value)}>
        {Object.values(systems).map((s) => (
          <option key={s.key} value={s.key}>
            {s.name}
          </option>
        ))}
      </select>

      <div style={{ marginTop: 10 }}>
        <label>X (m) :</label>
        <input value={x} onChange={(e) => setX(e.target.value)} />
      </div>

      <div style={{ marginTop: 10 }}>
        <label>Y (m) :</label>
        <input value={y} onChange={(e) => setY(e.target.value)} />
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={handleConvert}>Convertir</button>
      </div>

      {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}

      {result && (
        <div style={{ marginTop: 12 }}>
          <div>Latitude : {result.lat.toFixed(8)}</div>
          <div>Longitude : {result.lon.toFixed(8)}</div>

          <div style={{ marginTop: 8 }}>
            <button onClick={openGoogleMaps}>Ouvrir dans Google Maps</button>{" "}
            <button onClick={openGoogleEarth}>Ouvrir dans Google Earth</button>
          </div>
        </div>
      )}
    </div>
  );
}
