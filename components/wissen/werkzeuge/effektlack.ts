// Effektlack auf einem gewölbten Blech, das sich vom Betrachter wegdreht (WebGL). Links der Originallack, rechts die
// Reparatur. Von vorn gleichen sich beide, flach betrachtet trennt sich der Ton, der nur nach Farbcode gemischt ist.
const ECKEN = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
const FLAECHE = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 gr; uniform float winkel, gemessen, breite;
float zufall(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float roehre(float y, float m, float b){ return smoothstep(b, b * .72, abs(y - m)); }
// Werkstatthalle: dunkler Boden, helle Wand, Leuchtroehren an der Decke.
vec3 umgebung(vec3 r){
  float h = r.y;
  vec3 c = mix(vec3(.02,.03,.045), vec3(.34,.42,.56), smoothstep(-.28, .5, h));
  float w = smoothstep(1.35, .15, abs(r.x + .05));
  return c + vec3(1., 1.02, 1.06) * w * (roehre(h, .47, .028) * 17. + roehre(h, .66, .034) * 19. + roehre(h, .86, .03) * 15.);
}
// Gedrehtes Raster, sonst zeigen sich die Pixelspalten.
float korn(vec2 q, float s){ return zufall(floor(mat2(.848, .53, -.53, .848) * q * s)); }
void main(){
  vec2 s = (gl_FragCoord.xy - .5 * gr) / gr.y;
  float t = winkel * 1.12;
  vec3 N = vec3(sin(t), 0., cos(t)), T = vec3(cos(t), 0., -sin(t));
  vec3 kam = vec3(sin(t) * breite * -.16, .015, 3.1 + sin(t) * breite * .92), blick = normalize(vec3(s, -3.02));
  float weg = -dot(kam, N) / dot(blick, N);
  vec3 P = kam + blick * weg;
  vec2 q = vec2(dot(P, T), P.y);

  // Umriss: Kotfluegel mit Radlauf, daneben die Tuer.
  vec2 d = abs(q) - vec2(breite, .455) + .05;
  float rand = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - .05;
  vec2 rad = q - vec2(-breite * .60, -.60);
  rand = max(rand, .43 - length(rad * vec2(.92, 1.)));
  float kante = fwidth(rand);
  float deckung = 1. - smoothstep(-kante, kante, rand);
  if (deckung <= 0. || weg < 0.) { gl_FragColor = vec4(0.); return; }

  float fuge = q.x + q.y * .13 - .03;
  float sicke = q.y - .13 - q.x * .03;
  float oben = smoothstep(-.02, .02, sicke);
  float lippe = exp(-pow((length(rad * vec2(.92, 1.)) - .455) / .02, 2.));
  float neigung = mix((q.y + .16) * .92 + .04, (q.y - .13) * 1.25 + .30, oben) - .22 * exp(-pow((sicke + .012) / .014, 2.));
  float seite = q.x * .1 + sign(fuge) * -.55 * exp(-abs(fuge) / .009);
  vec2 zumRad = normalize(rad);
  vec3 n = normalize(N + vec3(0., 1., 0.) * (neigung + zumRad.y * lippe * .8) + T * (seite + zumRad.x * lippe * .8));
  vec3 v = -blick;
  float an = clamp(dot(n, v), 0., 1.);
  float flach = 1. - clamp(dot(N, v), 0., 1.);

  vec3 hell = vec3(.075, .235, .78), dunkel = vec3(.006, .018, .10), fremd = vec3(.115, .15, .27);
  float zug = smoothstep(.0, .62, flach);
  vec3 alt = mix(hell, dunkel, pow(zug, .62));
  vec3 neu = mix(hell * vec3(1.04, .99, .985), fremd, pow(zug, .62));
  float rechts = smoothstep(-.001, .001, fuge);
  vec3 lack = mix(alt, neu, rechts * (1. - gemessen));

  vec3 licht = normalize(vec3(-.2, .8, .7));
  float px = 1. / gr.y;
  float fern = smoothstep(.35, 1.2, fwidth(q.x) / px);
  lack *= .5 + .85 * pow(max(dot(n, licht), 0.), 1.7);
  float fein = korn(q, .62 / px) - .5, grob = korn(q + 5.1, .34 / px) - .5;
  float glitzer = pow(korn(q + 9.3, .46 / px), 42.) * pow(max(dot(n, normalize(licht + v)), 0.), 6.);
  float staerke = (1. - .75 * flach) * (1. - .4 * fern);
  lack *= 1. + (fein * .42 + grob * .3) * staerke;
  lack += vec3(.45, .6, .95) * glitzer * .85 * staerke;

  float F = .042 + .958 * pow(1. - an, 5.);
  vec3 c = lack + umgebung(reflect(-v, n)) * F;
  float spalt = 1. - smoothstep(.0035, .0035 + fwidth(fuge) * 1.4, abs(fuge));
  c = mix(c, vec3(.003, .005, .009), spalt);
  c = c / (1. + c * .22);
  gl_FragColor = vec4(pow(c, vec3(.74)) * deckung, deckung);
}`;

export interface Lackbild { male: (winkel: number, gemessen: number) => void; frei: () => void }

/** Richtet die Zeichenfläche ein. Ohne WebGL gibt es `null`, dann bleibt der ruhige Verlauf dahinter stehen. */
export const effektlack = (el: HTMLCanvasElement): Lackbild | null => {
  const gl = el.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const teil = (art: number, text: string) => {
    const s = gl.createShader(art)!;
    gl.shaderSource(s, text); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(`Effektlack: ${gl.getShaderInfoLog(s)}`);
    return s;
  };
  const richteEin = () => {
    if (!gl.getExtension('OES_standard_derivatives')) return null;
    const programm = gl.createProgram()!;
    gl.attachShader(programm, teil(gl.VERTEX_SHADER, ECKEN)); gl.attachShader(programm, teil(gl.FRAGMENT_SHADER, FLAECHE));
    gl.linkProgram(programm);
    if (!gl.getProgramParameter(programm, gl.LINK_STATUS)) return null;
    gl.useProgram(programm);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(programm, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(programm, 'p'), 2, gl.FLOAT, false, 0, 0);
    const ort = (n: string) => gl.getUniformLocation(programm, n);
    return { gr: ort('gr'), winkel: ort('winkel'), gemessen: ort('gemessen'), breite: ort('breite') };
  };
  let orte = richteEin();
  if (!orte) return null;
  // Schwache Geräte: Das erste Bild wird gemessen, danach rechnet die Fläche in Bewegung nur so fein, wie es flüssig geht. Steht das Blech still, folgt ein scharfes Bild.
  let feinheit = 0;
  const zeichnen = (winkel: number, gemessen: number) => {
    if (!orte) return false; // Der Browser hat die Grafik gerade entzogen, siehe unten.
    const mass = Math.min(2, window.devicePixelRatio || 1) * (feinheit || 1);
    const b = Math.round(el.clientWidth * mass), h = Math.round(el.clientHeight * mass);
    if (!b || !h) return false;
    if (el.width !== b || el.height !== h) { el.width = b; el.height = h; }
    gl.viewport(0, 0, b, h);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(orte.gr, b, h); gl.uniform1f(orte.winkel, winkel); gl.uniform1f(orte.gemessen, gemessen); gl.uniform1f(orte.breite, (b / h) * 0.49);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  };
  let uhr = 0;
  const spaeterScharf = (winkel: number, gemessen: number) => {
    if (feinheit === 1) return;
    window.clearTimeout(uhr);
    uhr = window.setTimeout(() => { const f = feinheit; feinheit = 1; zeichnen(winkel, gemessen); feinheit = f; }, 220);
  };
  let zuletzt: [number, number] = [0, 0];
  const male = (winkel: number, gemessen: number) => {
    zuletzt = [winkel, gemessen];
    if (feinheit) { zeichnen(winkel, gemessen); spaeterScharf(winkel, gemessen); return; }
    if (!zeichnen(winkel, gemessen)) return;
    const bild = new Uint8Array(4);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, bild);
    const start = performance.now();
    zeichnen(winkel, gemessen);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, bild);
    const dauer = performance.now() - start;
    feinheit = dauer > 9 ? Math.max(0.3, Math.sqrt(9 / dauer)) : 1;
  };
  // Handys nehmen einer Seite im Hintergrund die Grafik weg. Ohne `preventDefault` käme sie nie zurück und die Fläche bliebe leer.
  const entzogen = (e: Event) => { e.preventDefault(); window.clearTimeout(uhr); orte = null; };
  const zurueck = () => { orte = richteEin(); male(...zuletzt); };
  el.addEventListener('webglcontextlost', entzogen);
  el.addEventListener('webglcontextrestored', zurueck);
  return {
    male,
    frei: () => {
      window.clearTimeout(uhr);
      el.removeEventListener('webglcontextlost', entzogen);
      el.removeEventListener('webglcontextrestored', zurueck);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
};
