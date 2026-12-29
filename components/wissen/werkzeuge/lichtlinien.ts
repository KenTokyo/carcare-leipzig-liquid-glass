// Zeichnet, was der Dellendrücker sieht: die Streifen der Lichtleiste auf dem Blech. Eine Delle verbiegt sie, beim Drücken
// werden sie wieder gerade. Reine Zeichenfunktion, gemalt wird nur bei einer Änderung.
export interface Blech { tiefe: number; radius: number; kante: number; riss: number }

export const zeichneBlech = (c: CanvasRenderingContext2D, b: number, h: number, w: Blech) => {
  const grund = c.createLinearGradient(0, 0, b * 0.5, h);
  grund.addColorStop(0, '#3a4756'); grund.addColorStop(0.45, '#1b232d'); grund.addColorStop(1, '#0b0f15');
  c.fillStyle = grund;
  c.fillRect(0, 0, b, h);

  const mx = b * 0.52, my = h * 0.5, s = Math.min(b, h) * w.radius;
  // Sicke: eine Kante im Blech, an der die Streifen springen.
  const kanteY = (x: number) => h * 0.56 - (x / b - 0.5) * h * 0.1;
  const versatz = (x: number, y: number) => {
    const dx = (x - mx) / s, dy = (y - my) / s;
    const delle = -w.tiefe * s * 1.18 * dy * Math.exp(-(dx * dx * 0.8 + dy * dy) * 1.05);
    const k = (y - kanteY(x)) / (h * 0.035);
    return delle + w.kante * h * 0.045 * Math.tanh(k);
  };
  const streifen = 13;
  const abstand = h / (streifen - 1.4);
  c.lineCap = 'round';
  for (let i = 0; i < streifen; i += 1) {
    const y0 = (i - 0.2) * abstand;
    const linie = new Path2D();
    for (let x = -10; x <= b + 10; x += 5) {
      const y = y0 + Math.sin((x / b) * Math.PI) * h * -0.028;
      linie[x === -10 ? 'moveTo' : 'lineTo'](x, y + versatz(x, y));
    }
    const licht = c.createLinearGradient(0, 0, b, 0);
    const kraft = 0.5 + 0.5 * Math.sin((i / (streifen - 1)) * Math.PI);
    licht.addColorStop(0, `rgba(190,215,255,${0.1 * kraft})`); licht.addColorStop(0.3, `rgba(226,238,255,${0.95 * kraft})`); licht.addColorStop(0.72, `rgba(226,238,255,${0.9 * kraft})`); licht.addColorStop(1, `rgba(170,200,250,${0.12 * kraft})`);
    c.strokeStyle = licht;
    c.globalAlpha = 0.16; c.lineWidth = abstand * 0.52; c.stroke(linie);
    c.globalAlpha = 0.3; c.lineWidth = abstand * 0.3; c.stroke(linie);
    c.globalAlpha = 1; c.lineWidth = abstand * 0.12; c.stroke(linie);
  }
  if (w.kante > 0.01) {
    c.globalAlpha = w.kante;
    for (const [dy, farbe, breite] of [[0, 'rgba(5,8,12,.75)', h * 0.02], [h * 0.012, 'rgba(255,255,255,.35)', 1.4]] as [number, string, number][]) {
      c.beginPath(); c.moveTo(0, kanteY(0) + dy); c.lineTo(b, kanteY(b) + dy); c.strokeStyle = farbe; c.lineWidth = breite; c.stroke();
    }
  }
  if (w.riss > 0.01) {
    c.globalAlpha = w.riss;
    const r = s * 0.62;
    const form = [[-1, 0.1], [-0.72, -0.22], [-0.4, -0.02], [-0.2, -0.4], [0.05, -0.12], [0.26, -0.5], [0.5, -0.1], [0.92, -0.3], [0.62, 0.12], [0.86, 0.46], [0.34, 0.26], [0.1, 0.6], [-0.14, 0.22], [-0.56, 0.5], [-0.5, 0.16]];
    c.beginPath();
    form.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](mx + x * r * 0.62, my + y * r * 0.62));
    c.closePath();
    c.fillStyle = '#aeb8c4'; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.6; c.lineJoin = 'round'; c.stroke();
  }
  c.globalAlpha = 1;
};
