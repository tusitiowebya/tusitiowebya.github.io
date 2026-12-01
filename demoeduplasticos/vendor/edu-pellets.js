/* Eduplásticos · pellets 3D de fondo del hero (three.js, solo desktop con GPU).
   ~220 pellets instanciados que caen lento y giran; el mouse inclina la cámara.
   Renderiza a resolución reducida, solo mientras el hero está a la vista, y se
   apaga solo si los FPS no dan (queda el degradé CSS). */
import * as THREE from "./three.module.js";

const root = document.documentElement;
const canvas = document.getElementById("pellets");
if (canvas && !root.classList.contains("lite") && !root.classList.contains("rm") && !root.classList.contains("qa")) start();

function off() {
  try { sessionStorage.setItem("edu-lite", "1"); } catch (e) {}
  canvas.remove();
}

function start() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  } catch (e) { off(); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5) * 0.75);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b0c0f, 9, 26);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  camera.position.set(0, 0, 14);

  scene.add(new THREE.HemisphereLight(0xdfe3ff, 0x2a1a10, 1.15));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(5, 8, 10); scene.add(key);
  const rim = new THREE.DirectionalLight(0xe07a3a, 1.2); rim.position.set(-8, -4, -2); scene.add(rim);

  // pellet = cilindro corto con bordes suaves
  const geo = new THREE.CylinderGeometry(0.22, 0.22, 0.3, 14, 1);
  const N = 220;
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.0 });
  const mesh = new THREE.InstancedMesh(geo, mat, N);
  const palette = [0xf1f0ea, 0xf1f0ea, 0xf1f0ea, 0xdcdfe6, 0x4c5bff, 0x7b86ff, 0xe07a3a, 0xf4ad7b];
  const P = [];
  const col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const p = {
      x: -4 + Math.random() * 16, y: -8 + Math.random() * 16, z: -10 + Math.random() * 12,
      vy: 0.25 + Math.random() * 0.55, rx: Math.random() * 6, ry: Math.random() * 6,
      sx: (Math.random() - 0.5) * 1.4, sy: (Math.random() - 0.5) * 1.4, s: 0.7 + Math.random() * 0.8,
    };
    P.push(p);
    col.setHex(palette[(Math.random() * palette.length) | 0]);
    mesh.setColorAt(i, col);
  }
  scene.add(mesh);
  const dummy = new THREE.Object3D();

  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  size();
  addEventListener("resize", size);

  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener("mousemove", (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });

  let visible = true, running = true;
  new IntersectionObserver((en) => {
    visible = en[0].isIntersecting;
    if (visible && running) { last = performance.now(); requestAnimationFrame(loop); }
  }).observe(canvas);
  document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running && visible) { last = performance.now(); winStart = last; frames = 0; requestAnimationFrame(loop); } });

  let last = performance.now(), frames = 0, winStart = last, checks = 0, alive = true;
  function loop(now) {
    if (!alive || !visible || !running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    camera.position.x = mx * 2.2; camera.position.y = -my * 1.4; camera.lookAt(2, 0, 0);
    for (let i = 0; i < N; i++) {
      const p = P[i];
      p.y -= p.vy * dt; p.rx += p.sx * dt; p.ry += p.sy * dt;
      if (p.y < -8.5) { p.y = 8.5; p.x = -4 + Math.random() * 16; }
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, 0);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
    // vigilante de FPS: 2 ventanas seguidas entre 8 y 24 fps = sin GPU real -> se apaga
    frames++;
    if (now - winStart > 1500) {
      const fps = frames * 1000 / (now - winStart);
      frames = 0; winStart = now; checks++;
      if (fps < 24 && checks >= 2) { alive = false; renderer.dispose(); off(); return; }
    }
    requestAnimationFrame(loop);
  }
  canvas.classList.add("on");
  requestAnimationFrame(loop);
}
