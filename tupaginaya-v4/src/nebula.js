/* TuPaginaYa v4 · fondo vivo
   Nebulosa violeta en un shader de pantalla completa + polvo de estrellas.
   El color se corre con el scroll y respira con el mouse. Se renderiza a
   media resolución; si los FPS no dan, se apaga y queda el degradé CSS. */
import * as THREE from "../vendor/three.module.js";

const root = document.documentElement;
const canvas = document.getElementById("nebula");

if (canvas && !root.classList.contains("lite") && !root.classList.contains("qa")) start();

function off() {
  root.classList.add("lite-bg");
  try { sessionStorage.setItem("tpy4-lite", "1"); } catch (e) {}
  canvas.remove();
}

function start() {
  const reduce = root.classList.contains("rm");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  } catch (e) { off(); return; }
  const MOBILE = matchMedia("(max-width: 760px)").matches || matchMedia("(pointer: coarse)").matches;
  const DPR = MOBILE ? 0.35 : Math.min(devicePixelRatio || 1, 1.5) * 0.5;
  renderer.setPixelRatio(DPR);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    uTime: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uScroll: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: `
      precision highp float;
      #define OCT ${MOBILE ? 3 : 5}
      varying vec2 vUv;
      uniform float uTime, uScroll;
      uniform vec2 uRes, uMouse;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
      float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<OCT;i++){ v += a*noise(p); p = p*2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
      void main(){
        vec2 uv = vUv; float asp = uRes.x / uRes.y;
        vec2 p = vec2((uv.x - 0.5) * asp, uv.y - 0.5);
        float t = uTime * 0.035;
        vec2 m = (uMouse - 0.5) * vec2(asp, 1.0);
        vec2 q = vec2(fbm(p * 1.6 + vec2(t, -t * 0.6) + uScroll * 0.25), fbm(p * 1.6 + vec2(-t * 0.7, t) + 4.0));
        float n = fbm(p * 2.2 + q * 1.8 + m * 0.25 - vec2(0.0, uScroll * 0.4));
        vec3 bg = vec3(0.024, 0.016, 0.102);
        vec3 violet = vec3(0.486, 0.361, 1.0);
        vec3 mag = vec3(0.757, 0.231, 0.541);
        vec3 blue = vec3(0.239, 0.427, 1.0);
        float hue = 0.5 + 0.5 * sin(uScroll * 1.3 + q.x * 3.0);
        vec3 tint = mix(mix(violet, mag, hue), blue, smoothstep(0.55, 1.0, q.y));
        float glow = smoothstep(0.42, 0.95, n) * 0.55;
        float spot = exp(-3.2 * length(p - m * 0.5)) * 0.10;
        vec3 col = bg + tint * (glow + spot);
        col += vec3(1.0, 0.75, 0.95) * pow(max(0.0, n - 0.72), 3.0) * 1.6;
        col *= 1.0 - 0.55 * length(p * vec2(0.8, 1.1));
        gl_FragColor = vec4(col, 1.0);
      }`,
    depthTest: false,
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

  /* estrellas */
  const STARS = innerWidth < 760 ? 260 : 600;
  const pos = new Float32Array(STARS * 3), seed = new Float32Array(STARS);
  for (let i = 0; i < STARS; i++) {
    pos[i * 3] = Math.random() * 2 - 1;
    pos[i * 3 + 1] = Math.random() * 2 - 1;
    pos[i * 3 + 2] = Math.random();
    seed[i] = Math.random() * 6.28;
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  sg.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
  const smat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float seed; uniform float uTime, uScroll; varying float vA;
      void main(){
        vec3 p = position;
        p.y = mod(p.y + 1.0 + uScroll * (0.15 + p.z * 0.5), 2.0) - 1.0;
        vA = (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (0.6 + p.z) + seed))) * (0.3 + p.z * 0.7);
        gl_PointSize = (1.0 + p.z * 2.6);
        gl_Position = vec4(p.xy, 0.0, 1.0);
      }`,
    fragmentShader: `
      varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(vec3(1.0, 0.92, 1.0), vA * (1.0 - d * 2.0)); }`,
  });
  scene.add(new THREE.Points(sg, smat));

  function size() {
    renderer.setSize(innerWidth, innerHeight, false);
    uniforms.uRes.value.set(innerWidth, innerHeight);
  }
  size();
  addEventListener("resize", size);
  const mouse = { x: 0.5, y: 0.5 };
  addEventListener("pointermove", (e) => { mouse.x = e.clientX / innerWidth; mouse.y = 1 - e.clientY / innerHeight; }, { passive: true });

  /* bucle + vigilante de FPS (12-24 fps sostenidos = sin GPU real) */
  let last = performance.now(), frames = 0, windowStart = last, checks = 0, running = true;
  document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) { last = performance.now(); windowStart = last; frames = 0; requestAnimationFrame(loop); } });
  let skip = false;
  function loop(now) {
    if (!running || !canvas.isConnected) return;
    if (MOBILE && (skip = !skip)) { requestAnimationFrame(loop); return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!reduce) uniforms.uTime.value += dt;
    uniforms.uMouse.value.x += (mouse.x - uniforms.uMouse.value.x) * 0.04;
    uniforms.uMouse.value.y += (mouse.y - uniforms.uMouse.value.y) * 0.04;
    const target = scrollY / Math.max(1, innerHeight);
    uniforms.uScroll.value += (target * 0.35 - uniforms.uScroll.value) * 0.08;
    renderer.render(scene, camera);
    frames++;
    if (now - windowStart > 2000 && !/[?&]full/.test(location.search)) {
      const fps = frames * 1000 / (now - windowStart);
      frames = 0; windowStart = now; checks++;
      if (fps >= 12 && fps < 24 && checks >= 2) { off(); return; }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
