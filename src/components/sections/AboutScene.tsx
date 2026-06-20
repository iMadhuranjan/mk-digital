"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// Put files at:
//   /public/models/earth.glb          ← your topographic model
//   /public/textures/earth-day.jpg    ← color map (from solarsystemscope.com)
//   /public/textures/earth-clouds.jpg ← cloud layer (optional)
const MODEL      = "/models/earth.glb";
const TEX_COLOR  = "/textures/earth-day.jpg";
const TEX_CLOUDS = "/textures/earth-clouds.jpg";

export function AboutScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cleanup: (() => void) | null = null;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        cleanup = init(el);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => { io.disconnect(); cleanup?.(); };
  }, []);

  return <div ref={ref} style={{ width: "100%", height: "100%", cursor: "grab" }} />;
}

function init(el: HTMLDivElement): () => void {
  const W = el.clientWidth  || 480;
  const H = el.clientHeight || 600;

  /* ── Renderer ─────────────────────────────────────────── */
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H);
  renderer.outputColorSpace   = THREE.SRGBColorSpace;
  renderer.toneMapping        = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled  = true;
  renderer.shadowMap.type     = THREE.PCFSoftShadowMap;
  el.innerHTML = "";
  el.appendChild(renderer.domElement);

  /* ── Scene / Camera ───────────────────────────────────── */
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 500);
  camera.position.z = 3.8;

  /* ── Stars ────────────────────────────────────────────── */
  const starPos = new Float32Array(3000 * 3);
  for (let i = 0; i < starPos.length; i++) starPos[i] = (Math.random() - 0.5) * 200;
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0xffffff, size: 0.12, transparent: true, opacity: 0.5, sizeAttenuation: true,
  })));

  // No atmosphere sphere — the orange/blue point lights create the edge glow naturally

  /* ── Lights ───────────────────────────────────────────── */
  const sun = new THREE.DirectionalLight(0xfff8e8, 2.5);
  sun.position.set(5, 3, 4);
  sun.castShadow = true;
  scene.add(sun);

  scene.add(new THREE.AmbientLight(0x334466, 0.85));

  const orangeRim = new THREE.PointLight(0xf97316, 2.0, 20);
  orangeRim.position.set(-6, 0.5, 1.5);
  scene.add(orangeRim);

  const blueFill = new THREE.PointLight(0x3355ff, 0.7, 14);
  blueFill.position.set(1, -5, -3);
  scene.add(blueFill);

  /* ── Pre-load textures ────────────────────────────────── */
  const tl = new THREE.TextureLoader();
  const colorTex = tl.load(TEX_COLOR);
  colorTex.colorSpace = THREE.SRGBColorSpace;

  /* ── Drag / mouse / scroll ────────────────────────────── */
  const mouse   = { x: 0, y: 0, tx: 0, ty: 0 };
  let isDragging  = false;
  let lastDragX   = 0;
  let lastDragY   = 0;
  let momentumY   = 0;   // horizontal drag → Y axis spin
  let momentumX   = 0;   // vertical drag   → X axis tilt
  let scrollRot   = 0;
  let targetScrollRot = 0;

  const canvas = renderer.domElement;

  const onPointerDown = (e: PointerEvent) => {
    isDragging = true;
    lastDragX = e.clientX; lastDragY = e.clientY;
    momentumX = 0; momentumY = 0;
    canvas.setPointerCapture(e.pointerId);
    el.style.cursor = "grabbing";
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - lastDragX;
    const dy = e.clientY - lastDragY;
    lastDragX = e.clientX; lastDragY = e.clientY;
    momentumY = dx * 0.009;   // left/right → spin
    momentumX = dy * 0.009;   // up/down    → tilt
  };
  const onPointerUp = () => { isDragging = false; el.style.cursor = "grab"; };

  canvas.addEventListener("pointerdown",  onPointerDown);
  canvas.addEventListener("pointermove",  onPointerMove);
  canvas.addEventListener("pointerup",    onPointerUp);
  canvas.addEventListener("pointerleave", onPointerUp);

  const onMouse = (e: MouseEvent) => {
    const r = el.getBoundingClientRect();
    mouse.tx = ((e.clientX - r.left) / r.width  - 0.5) * 0.4;
    mouse.ty = -((e.clientY - r.top)  / r.height - 0.5) * 0.4;
  };
  window.addEventListener("mousemove", onMouse);

  const onScroll = () => {
    const r = el.getBoundingClientRect();
    const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
    targetScrollRot = Math.max(0, Math.min(1, p)) * Math.PI * 0.9;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── Load GLB ─────────────────────────────────────────── */
  let earth: THREE.Group | null = null;
  let clouds: THREE.Mesh | null = null;

  new GLTFLoader().load(
    MODEL,
    (gltf) => {
      earth = gltf.scene;

      const box    = new THREE.Box3().setFromObject(earth);
      const size   = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const s      = 1.7 / maxDim;
      earth.scale.setScalar(s);
      earth.position.sub(box.getCenter(new THREE.Vector3()).multiplyScalar(s));

      /* Apply color texture on top of the model's geometry.
         Extract the original normal map so topographic ridges stay visible. */
      earth.traverse((c) => {
        const mesh = c as THREE.Mesh;
        if (!mesh.isMesh) return;

        const orig = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as THREE.MeshStandardMaterial;

        mesh.material = new THREE.MeshStandardMaterial({
          map:         colorTex,              // Earth color (blue oceans / continents)
          normalMap:   orig.normalMap ?? null, // keeps topographic bump detail
          normalScale: new THREE.Vector2(2, 2),
          roughness:   0.82,
          metalness:   0.0,
        });
        orig.dispose();
        mesh.castShadow    = true;
        mesh.receiveShadow = true;
      });

      // Start facing Asia/India region
      earth.rotation.y = Math.PI * 0.75;

      scene.add(earth);

      /* Cloud layer — only added if the texture file actually exists */
      tl.load(
        TEX_CLOUDS,
        (cloudTex) => {
          cloudTex.colorSpace = THREE.SRGBColorSpace;
          clouds = new THREE.Mesh(
            new THREE.SphereGeometry((1.7 / 2) * 1.018, 32, 32),
            new THREE.MeshStandardMaterial({
              map: cloudTex, transparent: true, opacity: 0.35, depthWrite: false,
              roughness: 1, metalness: 0,
            })
          );
          scene.add(clouds);
        },
        undefined,
        () => { /* texture missing — skip cloud layer silently */ }
      );

      if (gltf.animations.length) {
        const mixer = new THREE.AnimationMixer(earth);
        mixer.clipAction(gltf.animations[0]).play();
        (earth as THREE.Group & { _mix?: THREE.AnimationMixer })._mix = mixer;
      }
    },
    undefined,
    (e) => console.warn("earth.glb →", e)
  );

  /* ── Tick ─────────────────────────────────────────────── */
  let raf: number;
  const clock = new THREE.Clock();

  const tick = () => {
    raf = requestAnimationFrame(tick);
    const dt = clock.getDelta();
    const t  = clock.elapsedTime;

    mouse.x   += (mouse.tx - mouse.x) * 0.04;
    mouse.y   += (mouse.ty - mouse.y) * 0.04;
    scrollRot += (targetScrollRot - scrollRot) * 0.055;

    if (earth) {
      if (isDragging) {
        earth.rotation.y += momentumY;
        earth.rotation.x += momentumX;
      } else {
        momentumY        *= 0.93;
        momentumX        *= 0.90;
        earth.rotation.y += momentumY + 0.004;
        // blend drag momentum with scroll + mouse X influence
        earth.rotation.x += momentumX;
        earth.rotation.x  = earth.rotation.x * 0.97 +
          (scrollRot * 0.22 + mouse.y * 0.28) * 0.03;
      }
      // Clamp X so the Earth never flips fully upside down
      earth.rotation.x = Math.max(-Math.PI * 0.55, Math.min(Math.PI * 0.55, earth.rotation.x));
      earth.position.y = Math.sin(t * 0.5) * 0.04;
      (earth as THREE.Group & { _mix?: THREE.AnimationMixer })._mix?.update(dt);
    }
    if (clouds) {
      clouds.rotation.y = (earth?.rotation.y ?? 0) + t * 0.002;
      clouds.rotation.x =  earth?.rotation.x ?? 0;
    }

    orangeRim.intensity = 1.8 + Math.sin(t * 0.9) * 0.45;
    renderer.render(scene, camera);
  };
  tick();

  /* ── Resize ───────────────────────────────────────────── */
  const ro = new ResizeObserver(() => {
    const w = el.clientWidth, h = el.clientHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  ro.observe(el);

  return () => {
    cancelAnimationFrame(raf);
    canvas.removeEventListener("pointerdown",  onPointerDown);
    canvas.removeEventListener("pointermove",  onPointerMove);
    canvas.removeEventListener("pointerup",    onPointerUp);
    canvas.removeEventListener("pointerleave", onPointerUp);
    window.removeEventListener("mousemove", onMouse);
    window.removeEventListener("scroll",    onScroll);
    ro.disconnect();
    renderer.dispose();
    starGeo.dispose();
    if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
  };
}
