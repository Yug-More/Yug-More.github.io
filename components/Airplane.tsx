"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { WebGLRenderer } from "three";

/**
 * Interactive paper dart for the hero. Drag and release for a short glide.
 * Idle breathing, fold shading, dust, and a soft pad keep it from feeling dead.
 */

type Craft = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  yaw: number;
  pitch: number;
  roll: number;
};

type FlightQuote = { id: number; text: string; direction: "left" | "right" };

const FLIGHT_QUOTES = [
  "Kindness travels far.",
  "One step is enough.",
  "Joy grows when shared.",
  "Keep a little wonder.",
  "Together, we grow.",
  "Curiosity makes code better.",
  "Build technology for people.",
  "Small ideas still matter.",
  "Good tools open doors.",
  "Let's make useful things.",
];

const REST: Craft = {
  x: 0,
  y: 0,
  z: 0,
  vx: 0,
  vy: 0,
  vz: 0,
  yaw: 0.42,
  pitch: 0.06,
  roll: -0.2,
};

export function Airplane() {
  const stageRef = useRef<HTMLDivElement>(null);
  const launchRef = useRef<(power?: number) => void>(() => {});
  const [fallback, setFallback] = useState(false);
  const [flightQuote, setFlightQuote] = useState<FlightQuote | null>(null);
  const quoteIndex = useRef(0);
  const quoteId = useRef(0);
  const announceQuoteRef = useRef<(direction: number) => void>(() => {});

  announceQuoteRef.current = (direction) => {
    const text = FLIGHT_QUOTES[quoteIndex.current % FLIGHT_QUOTES.length];
    quoteIndex.current += 1;
    quoteId.current += 1;
    setFlightQuote({ id: quoteId.current, text, direction: direction < 0 ? "left" : "right" });
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    // Clear any leftover canvases from hot reload so old scenes (stretch line) cannot linger.
    stage.replaceChildren();
    const canvas = document.createElement("canvas");
    canvas.className = "flight-canvas";
    stage.appendChild(canvas);
    let dead = false;
    let dispose = () => {};

    const boot = async () => {
      const THREE = await import("three");
      if (dead) return;
      try {
        dispose = mount(
          THREE,
          canvas,
          stage,
          launchRef,
          () => {
            if (!dead) setFallback(true);
          },
          (direction) => announceQuoteRef.current(direction),
        );
      } catch (error) {
        console.error("Airplane mount failed", error);
        if (!dead) setFallback(true);
      }
    };
    void boot();
    return () => {
      dead = true;
      dispose();
      canvas.remove();
      stage.replaceChildren();
    };
  }, []);

  return (
    <section className="flight" aria-labelledby="flight-title">
      <h2 id="flight-title" className="sr-only">
        Paper airplane
      </h2>
      <div className="flight-glow" aria-hidden="true" />
      <div className="flight-pad" aria-hidden="true" />
      {fallback ? (
        <div className="flight-fallback" aria-hidden="true">
          <PlaneStill />
        </div>
      ) : (
        <div
          ref={stageRef}
          className="flight-stage"
          tabIndex={0}
          aria-label="Paper airplane. Drag and release to fly, or press Enter for a short flight."
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              launchRef.current(1);
            }
          }}
        />
      )}
      {flightQuote && (
        <p
          key={flightQuote.id}
          className="flight-quote"
          data-direction={flightQuote.direction}
          role="status"
          aria-live="polite"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) {
              setFlightQuote((current) => (current?.id === flightQuote.id ? null : current));
            }
          }}
          aria-label={flightQuote.text}
        >
          {flightQuote.text.split(" ").map((word, index) => (
            <span
              className="flight-quote-word"
              key={`${flightQuote.id}-${index}`}
              style={{ "--word-index": index } as CSSProperties}
            >
              {word}
            </span>
          ))}
        </p>
      )}
      <p className="flight-hint">Drag and release to fly.</p>
      <button type="button" className="flight-launch" onClick={() => launchRef.current(1)}>
        Launch
      </button>
    </section>
  );
}

function PlaneStill() {
  return (
    <svg viewBox="0 0 460 210" width="320" height="146" role="img" aria-label="A folded paper airplane at rest">
      <defs>
        <radialGradient id="plane-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(41,44,41,0.22)" />
          <stop offset="100%" stopColor="rgba(41,44,41,0)" />
        </radialGradient>
        <linearGradient id="plane-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffdf8" />
          <stop offset="45%" stopColor="#f2e8da" />
          <stop offset="100%" stopColor="#d9cbb8" />
        </linearGradient>
      </defs>
      <ellipse cx="232" cy="176" rx="118" ry="14" fill="url(#plane-shadow)" />
      <polygon points="258,108 72,52 168,96 152,154" fill="#d8cbb9" />
      <polygon points="168,96 258,108 388,56 332,136 192,146" fill="url(#plane-wing)" />
      <polygon points="168,96 258,108 214,80" fill="#fffaf2" />
      <polygon points="168,96 152,154 192,146" fill="#c9bba7" />
      <path d="M168 96 L258 108" fill="none" stroke="rgba(74,66,54,0.45)" strokeWidth="1.4" />
      <path d="M258 108 L214 80" fill="none" stroke="rgba(74,66,54,0.3)" strokeWidth="1.1" />
      <path d="M168 96 L192 146" fill="none" stroke="rgba(74,66,54,0.25)" strokeWidth="1" />
    </svg>
  );
}

type ThreeNS = typeof import("three");

function mount(
  THREE: ThreeNS,
  canvas: HTMLCanvasElement,
  stage: HTMLDivElement,
  launchRef: { current: (power?: number) => void },
  onFail: () => void,
  onFlight: (direction: number) => void,
) {
  let renderer: WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    onFail();
    return () => {};
  }
  if (!renderer.getContext()) {
    onFail();
    return () => {};
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shell = stage.closest(".flight") as HTMLElement | null;
  const setFlightState = (value: string) => {
    if (shell) {
      if (value) shell.dataset.flying = value;
      else delete shell.dataset.flying;
    }
  };

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 40);
  const camHome = new THREE.Vector3(0.5, 1.9, 2.85);
  camera.position.copy(camHome);
  camera.lookAt(0, 0.04, 0);

  scene.add(new THREE.HemisphereLight(0xfff7ec, 0xb7ab9a, 0.95));

  const fill = new THREE.DirectionalLight(0xffe7cc, 0.55);
  fill.position.set(2.8, 0.8, -2.2);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xfff0dc, 0.85);
  rim.position.set(-0.4, 0.55, 3.2);
  scene.add(rim);

  const sun = new THREE.DirectionalLight(0xfffaf3, 3.05);
  sun.position.set(-2.8, 3.6, 1.35);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.4;
  sun.shadow.camera.far = 14;
  sun.shadow.camera.left = -3.2;
  sun.shadow.camera.right = 3.2;
  sun.shadow.camera.top = 2.4;
  sun.shadow.camera.bottom = -2.4;
  sun.shadow.bias = -0.0002;
  sun.shadow.normalBias = 0.01;
  sun.shadow.radius = 2.5;
  scene.add(sun);
  sun.target.position.set(0, 0, 0);
  scene.add(sun.target);

  const floor = makeFloor(THREE);
  scene.add(floor.mesh);

  const paper = makePaper(THREE);
  const craftMesh = buildCraft(THREE, paper);
  craftMesh.group.scale.setScalar(0.34);
  scene.add(craftMesh.group);

  const shadow = makeContactShadow(THREE);
  scene.add(shadow.mesh);

  const dust = makeDust(THREE);
  scene.add(dust.points);

  const craft: Craft = { ...REST, y: reduce ? 0 : 0.18 };
  let mode: "settle" | "rest" | "hold" | "fly" = reduce ? "rest" : "settle";
  let settle = 0;
  let time = 0;
  let idlePhase = Math.random() * Math.PI * 2;
  const limits = { x: 1.85, z: 0.72 };
  const home = { x: 0, z: 0 };
  const trail: { x: number; y: number; z: number; life: number }[] = [];

  const apply = () => {
    const bob =
      mode === "rest" && !reduce
        ? Math.sin(time * 1.25 + idlePhase) * 0.018 + Math.sin(time * 0.55 + idlePhase) * 0.008
        : 0;
    const sway = mode === "rest" && !reduce ? Math.sin(time * 0.7 + idlePhase * 0.6) * 0.028 : 0;
    const tip = mode === "rest" && !reduce ? Math.sin(time * 0.95 + idlePhase) * 0.04 : 0;

    craftMesh.group.position.set(craft.x, craft.y + bob, craft.z);
    craftMesh.group.rotation.order = "YXZ";
    craftMesh.group.rotation.set(craft.pitch + tip * 0.4, craft.yaw + sway, craft.roll + tip);

    const height = Math.max(0, craft.y + bob);
    shadow.mesh.position.set(craft.x + 0.1, 0.002, craft.z - 0.05);
    const soft = 0.55 + height * 1.25;
    shadow.mesh.scale.set(soft, soft * 0.5, 1);
    (shadow.mesh.material as import("three").MeshBasicMaterial).opacity = clamp(0.28 - height * 0.34, 0.04, 0.28);

    sun.target.position.set(craft.x, 0, craft.z);
    sun.target.updateMatrixWorld();

    if (!reduce && mode !== "hold") {
      camera.position.x = camHome.x + Math.sin(time * 0.2) * 0.05 + craft.x * 0.08;
      camera.position.y = camHome.y + Math.sin(time * 0.15) * 0.025 + craft.y * 0.12;
      camera.position.z = camHome.z + craft.z * 0.06;
      camera.lookAt(craft.x * 0.22, 0.1 + craft.y * 0.2, craft.z * 0.12);
    }
  };

  const resize = () => {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (width < 2 || height < 2) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.85);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const span = visibleHalfWidth(THREE, camera);
    limits.x = Math.min(2.0, Math.max(1.35, span * 0.48));
    limits.z = Math.min(0.55, Math.max(0.34, span * 0.14));
  };

  let raf = 0;
  let last = performance.now();
  let running = false;

  const spawnDust = (burst: number) => {
    for (let i = 0; i < burst; i += 1) {
      trail.push({
        x: craft.x + (Math.random() - 0.5) * 0.16,
        y: craft.y + 0.05 + Math.random() * 0.06,
        z: craft.z + (Math.random() - 0.5) * 0.12,
        life: 0.6 + Math.random() * 0.5,
      });
    }
    while (trail.length > 40) trail.shift();
  };

  const updateDust = (dt: number) => {
    for (let i = trail.length - 1; i >= 0; i -= 1) {
      const p = trail[i];
      p.life -= dt;
      p.y += 0.06 * dt;
      p.x += Math.sin(time * 2 + i) * 0.04 * dt;
      if (p.life <= 0) trail.splice(i, 1);
    }
    dust.writeTrail(trail);
    (dust.points.material as import("three").PointsMaterial).opacity = mode === "fly" ? 0.58 : 0.3;
  };

  const frame = (now: number) => {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    time += dt;

    if (mode === "settle") {
      settle += dt;
      const t = Math.min(1, settle / 1.1);
      const eased = 1 - Math.pow(1 - t, 3);
      craft.y = 0.2 * (1 - eased);
      craft.pitch = 0.2 + (REST.pitch - 0.2) * eased;
      craft.roll = -0.42 + (REST.roll + 0.42) * eased;
      if (t >= 1) mode = "rest";
    } else if (mode === "hold") {
      craft.x += (hold.x - craft.x) * 0.45;
      craft.z += (hold.z - craft.z) * 0.45;
      craft.y = 0.22 + Math.min(0.14, Math.hypot(hold.x - home.x, hold.z - home.z) * 0.1);
      craft.yaw = dampAngle(craft.yaw, hold.yaw, 0.4);
      craft.pitch = 0.14;
      craft.roll = hold.roll;
    } else if (mode === "fly") {
      const still = integrate(craft, dt, time, limits, !reduce);
      if (Math.hypot(craft.vx, craft.vy, craft.vz) > 0.4 && Math.random() < 0.55) spawnDust(1);
      if (!still) {
        mode = "rest";
        idlePhase = time;
        setFlightState("");
      }
    } else {
      craft.yaw = dampAngle(craft.yaw, REST.yaw + Math.sin(time * 0.38) * 0.05, 0.025);
      craft.pitch += (REST.pitch - craft.pitch) * 0.05;
      craft.roll += (REST.roll - craft.roll) * 0.05;
    }

    dust.drift(time, reduce);
    updateDust(dt);
    apply();
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  resize();
  apply();
  renderer.render(scene, camera);
  start();

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.22);
  const hitPoint = new THREE.Vector3();
  const samples: { t: number; x: number; z: number }[] = [];
  const hold = { x: craft.x, z: craft.z, yaw: craft.yaw, roll: 0.1 };
  let holding = false;
  let pointerId = -1;

  const readPointer = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  };

  const onDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    readPointer(event);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObject(craftMesh.group, true);
    if (!hits.length) return;
    holding = true;
    pointerId = event.pointerId;
    mode = "hold";
    craft.vx = craft.vy = craft.vz = 0;
    craft.y = 0.22;
    home.x = craft.x;
    home.z = craft.z;
    hold.x = craft.x;
    hold.z = craft.z;
    hold.yaw = craft.yaw;
    hold.roll = craft.roll;
    samples.length = 0;
    raycaster.ray.intersectPlane(dragPlane, hitPoint);
    samples.push({ t: performance.now(), x: hitPoint.x, z: hitPoint.z });
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      /* Synthetic events still drag. */
    }
    canvas.style.cursor = "grabbing";
    setFlightState("pull");
  };

  const onMove = (event: PointerEvent) => {
    if (!holding || event.pointerId !== pointerId) return;
    event.preventDefault();
    readPointer(event);
    raycaster.setFromCamera(pointer, camera);
    if (!raycaster.ray.intersectPlane(dragPlane, hitPoint)) return;
    const x = clamp(hitPoint.x, -limits.x, limits.x);
    const z = clamp(hitPoint.z, -limits.z, limits.z);
    hold.x = x;
    hold.z = z;
    hold.yaw = Math.atan2(x - home.x, Math.max(0.08, z - home.z + 0.4));
    hold.roll = clamp(-(x - home.x) * 0.9, -0.55, 0.55);
    samples.push({ t: performance.now(), x, z });
    while (samples.length > 10) samples.shift();
  };

  const release = (event: PointerEvent) => {
    if (!holding || event.pointerId !== pointerId) return;
    holding = false;
    pointerId = -1;
    canvas.style.cursor = "grab";
    const thrown = throwFrom(samples, craft, home);
    mode = thrown ? "fly" : "rest";
    setFlightState(thrown ? "yes" : "");
    if (!thrown) {
      craft.y = 0;
      craft.pitch = REST.pitch;
      craft.roll = REST.roll;
    } else {
      onFlight(Math.sign(craft.vx) || 1);
      spawnDust(8);
    }
  };

  launchRef.current = (power = 1) => {
    if (holding) return;
    const yaw = 0.18 + Math.random() * 0.2;
    const speed = 1.8 + power * 0.75;
    craft.vx = Math.sin(yaw) * speed;
    craft.vz = Math.cos(yaw) * speed;
    craft.vy = 0.48;
    craft.yaw = yaw;
    craft.pitch = 0.2;
    craft.y = Math.max(craft.y, 0.14);
    mode = "fly";
    setFlightState("yes");
    onFlight(Math.sign(craft.vx) || 1);
    spawnDust(10);
  };

  canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove, { passive: false });
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  const observer = new ResizeObserver(() => resize());
  observer.observe(stage);

  let visible = true;
  const visibility = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    if (!visible && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
      running = false;
    } else if (visible) start();
  });
  visibility.observe(stage);

  return () => {
    if (raf) cancelAnimationFrame(raf);
    observer.disconnect();
    visibility.disconnect();
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", release);
    window.removeEventListener("pointercancel", release);
    craftMesh.dispose();
    paper.dispose();
    if (paper.map) paper.map.dispose();
    if (paper.roughnessMap) paper.roughnessMap.dispose();
    floor.dispose();
    shadow.dispose();
    dust.dispose();
    renderer.dispose();
  };
}

function throwFrom(
  samples: { t: number; x: number; z: number }[],
  craft: Craft,
  home: { x: number; z: number },
) {
  if (samples.length < 2) return false;
  const first = samples[Math.max(0, samples.length - 6)];
  const last = samples[samples.length - 1];
  const dt = (last.t - first.t) / 1000;
  const dx = last.x - first.x;
  const dz = last.z - first.z;
  const pull = Math.hypot(last.x - home.x, last.z - home.z);
  const dist = Math.hypot(dx, dz);
  if (dt < 0.014 || (dist < 0.05 && pull < 0.12)) return false;
  const flick = dist / Math.max(dt, 0.016);
  const speed = clamp(Math.max(flick * 0.8, pull * 1.65), 0.9, 3.3);
  const dirX = dist > 0.02 ? dx / dist : Math.sin(0.3);
  const dirZ = dist > 0.02 ? dz / dist : Math.cos(0.3);
  craft.vx = dirX * speed;
  craft.vz = dirZ * speed * 0.64;
  craft.vy = clamp(speed * 0.22 + pull * 0.14, 0.18, 0.78);
  craft.yaw = Math.atan2(craft.vx, craft.vz);
  craft.y = Math.max(craft.y, 0.2);
  return true;
}

function integrate(craft: Craft, dt: number, time: number, limits: { x: number; z: number }, wind: boolean) {
  const steps = Math.min(5, Math.max(1, Math.ceil(dt / (1 / 120))));
  const h = dt / steps;
  let flying = true;
  for (let i = 0; i < steps; i += 1) flying = substep(craft, h, time, limits, wind) && flying;
  return flying;
}

function substep(craft: Craft, dt: number, time: number, limits: { x: number; z: number }, wind: boolean) {
  let { vx, vy, vz } = craft;
  const horiz = Math.hypot(vx, vz);
  const speed = Math.hypot(horiz, vy);
  const lift = 0.78 * horiz * speed;
  const drag = 0.13 * speed + 0.025;
  vx += -drag * vx * dt;
  vz += -drag * vz * dt;
  vy += (-drag * vy + lift - 1.08) * dt;
  if (wind) {
    vx += Math.sin(time * 0.45 + craft.z * 2) * 0.26 * dt;
    vz += Math.cos(time * 0.35 + craft.x) * 0.16 * dt;
  }
  if (Math.abs(craft.x) > limits.x * 0.55) {
    const pull = (Math.abs(craft.x) - limits.x * 0.55) / limits.x;
    vx -= Math.sign(craft.x) * (0.6 + pull * 9) * dt;
  }
  if (craft.z < limits.z * 0.02) vz += (limits.z * 0.02 - craft.z) * 3.8 * dt;
  else if (craft.z > limits.z * 0.55) {
    const pull = (craft.z - limits.z * 0.55) / limits.z;
    vz -= (0.75 + pull * 10) * dt;
  }
  if (craft.y > 0.48) vy -= (craft.y - 0.48) * 4.5 * dt;
  const capped = Math.hypot(vx, vy, vz);
  if (capped > 6.6) {
    const scale = 6.6 / capped;
    vx *= scale;
    vy *= scale;
    vz *= scale;
  }
  craft.x = clamp(craft.x + vx * dt, -limits.x, limits.x);
  craft.y = Math.max(0, craft.y + vy * dt);
  craft.z = clamp(craft.z + vz * dt, -limits.z, limits.z);
  craft.vx = vx;
  craft.vy = vy;
  craft.vz = vz;

  const moved = Math.hypot(vx, vz);
  if (moved > 0.14) {
    const targetYaw = Math.atan2(vx, vz);
    const dyaw = wrap(targetYaw - craft.yaw);
    craft.yaw += dyaw * Math.min(1, 3 * dt);
    const bank = clamp(-dyaw * 2 - vx * 0.14, -0.78, 0.78);
    craft.roll += (bank - craft.roll) * Math.min(1, 5.8 * dt);
  }
  const targetPitch = clamp(Math.atan2(vy, moved + 0.16) * 0.98 + 0.02, -0.55, 0.65);
  craft.pitch += (targetPitch - craft.pitch) * Math.min(1, 3.8 * dt);

  if (craft.y > 0.002) return true;
  craft.y = 0;
  if (craft.vy < 0) craft.vy *= -0.14;
  const friction = Math.exp(-3.4 * dt);
  craft.vx *= friction;
  craft.vz *= friction;
  craft.roll += (REST.roll - craft.roll) * Math.min(1, 3.6 * dt);
  craft.pitch += (REST.pitch - craft.pitch) * Math.min(1, 3.6 * dt);
  return Math.hypot(craft.vx, craft.vz) > 0.055;
}

function visibleHalfWidth(THREE: ThreeNS, camera: import("three").PerspectiveCamera) {
  const origin = camera.position.clone();
  const corner = new THREE.Vector3(1, 0, 0.5).unproject(camera);
  const dir = corner.sub(camera.position).normalize();
  if (dir.y >= -0.05) return 2.2;
  const t = -origin.y / dir.y;
  return Math.abs(origin.x + dir.x * t);
}

function buildCraft(THREE: ThreeNS, paper: import("three").MeshStandardMaterial) {
  const group = new THREE.Group();
  const mat = paper.clone();
  mat.color = new THREE.Color(0xfff3e4);
  mat.roughness = 0.76;
  mat.side = THREE.DoubleSide;
  mat.shadowSide = THREE.DoubleSide;

  const dart = new THREE.Mesh(buildDart(THREE), mat);
  dart.castShadow = true;
  dart.receiveShadow = true;
  group.add(dart);

  const hit = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.5, 1.7),
    new THREE.MeshBasicMaterial({ visible: false, depthWrite: false }),
  );
  hit.position.set(0, 0.12, 0.02);
  group.add(hit);

  return {
    group,
    dispose: () => {
      dart.geometry.dispose();
      mat.dispose();
      hit.geometry.dispose();
      (hit.material as { dispose: () => void }).dispose();
    },
  };
}

function buildDart(THREE: ThreeNS) {
  // Classic folded dart: left wing, right wing, and a vertical belly keel.
  const positions: number[] = [];
  const colors: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const tri = (
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    cx: number,
    cy: number,
    cz: number,
    a: number,
    b: number,
    c: number,
  ) => {
    const base = positions.length / 3;
    positions.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    pushTone(colors, a);
    pushTone(colors, b);
    pushTone(colors, c);
    // Planar UV from top-down so the paper grain reads across the wings.
    uvs.push((ax + 1) * 0.5, (az + 1) * 0.5, (bx + 1) * 0.5, (bz + 1) * 0.5, (cx + 1) * 0.5, (cz + 1) * 0.5);
    indices.push(base, base + 1, base + 2);
  };

  // Nose → wing tip → spine mid (left / right). Bright tips, cooler spine.
  tri(0, 0.04, 1.0, -0.78, 0.18, -0.02, 0, 0.05, 0.12, 1, 0.9, 0.78);
  tri(0, 0.04, 1.0, 0, 0.05, 0.12, 0.78, 0.18, -0.02, 1, 0.78, 0.9);

  // Mid wing panels.
  tri(0, 0.05, 0.12, -0.78, 0.18, -0.02, -0.16, 0.05, -0.62, 0.78, 0.9, 0.84);
  tri(0, 0.05, 0.12, 0.16, 0.05, -0.62, 0.78, 0.18, -0.02, 0.78, 0.84, 0.9);

  // Tail panels — slightly duskier, like a used sheet.
  tri(0, 0.05, 0.12, -0.16, 0.05, -0.62, 0, 0.03, -0.58, 0.78, 0.84, 0.74);
  tri(0, 0.05, 0.12, 0, 0.03, -0.58, 0.16, 0.05, -0.62, 0.78, 0.74, 0.84);

  // Short belly fold — keep it paper-like, never a long stick silhouette while dragging.
  tri(0, 0.04, 0.55, 0, 0.03, -0.2, 0, -0.1, 0.12, 0.82, 0.76, 0.7);
  tri(0, 0.04, 0.55, 0, -0.1, 0.12, 0, -0.02, 0.38, 0.82, 0.7, 0.78);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  if (box) geometry.translate(0, -box.min.y, 0);
  return geometry;
}

function pushTone(colors: number[], tone: number) {
  colors.push(tone, tone * 0.985, tone * 0.935);
}

function makePaper(THREE: ThreeNS) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) {
    return new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.86, metalness: 0, vertexColors: true });
  }

  const wash = context.createLinearGradient(0, 0, size, size);
  wash.addColorStop(0, "#fffdf8");
  wash.addColorStop(0.4, "#f4ebdd");
  wash.addColorStop(1, "#e5d7c4");
  context.fillStyle = wash;
  context.fillRect(0, 0, size, size);

  const image = context.getImageData(0, 0, size, size);
  for (let i = 0; i < image.data.length; i += 4) {
    const n = hash(i);
    const grain = (n - 0.5) * 18;
    const fiber = (hash(i * 3 + 17) - 0.5) * 10;
    image.data[i] = clampByte(image.data[i] + grain + fiber);
    image.data[i + 1] = clampByte(image.data[i + 1] + grain * 0.92 + fiber * 0.75);
    image.data[i + 2] = clampByte(image.data[i + 2] + grain * 0.74 + fiber * 0.5);
  }
  context.putImageData(image, 0, 0);

  context.strokeStyle = "rgba(150, 136, 116, 0.16)";
  context.lineWidth = 1;
  for (let i = 0; i < 40; i += 1) {
    const y = (i * 49) % size;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(130, y + 6, 300, y - 8, size, y + 2);
    context.stroke();
  }

  for (let i = 0; i < 22; i += 1) {
    const x = hash(i * 91) * size;
    const y = hash(i * 47 + 3) * size;
    context.fillStyle = `rgba(110, 96, 78, ${0.035 + hash(i * 13) * 0.06})`;
    context.beginPath();
    context.ellipse(x, y, 10 + hash(i) * 22, 2 + hash(i + 2) * 5, hash(i + 5) * Math.PI, 0, Math.PI * 2);
    context.fill();
  }

  // Soft pencil mark near a corner — handmade paper feel.
  context.strokeStyle = "rgba(90, 78, 64, 0.18)";
  context.lineWidth = 1.4;
  context.beginPath();
  context.moveTo(380, 420);
  context.quadraticCurveTo(410, 400, 430, 430);
  context.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;

  const rough = document.createElement("canvas");
  rough.width = 256;
  rough.height = 256;
  const rc = rough.getContext("2d");
  if (rc) {
    const data = rc.createImageData(256, 256);
    for (let i = 0; i < data.data.length; i += 4) {
      const v = 145 + hash(i + 99) * 85;
      data.data[i] = data.data[i + 1] = data.data[i + 2] = v;
      data.data[i + 3] = 255;
    }
    rc.putImageData(data, 0, 0);
  }
  const roughMap = new THREE.CanvasTexture(rough);
  roughMap.wrapS = THREE.RepeatWrapping;
  roughMap.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    map: texture,
    roughnessMap: roughMap,
    color: 0xfff8ef,
    roughness: 0.84,
    metalness: 0,
    vertexColors: true,
  });
}

function makeFloor(THREE: ThreeNS) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(256, 256, 16, 256, 256, 248);
    g.addColorStop(0, "rgba(214, 202, 184, 0.72)");
    g.addColorStop(0.35, "rgba(214, 202, 184, 0.28)");
    g.addColorStop(1, "rgba(214, 202, 184, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 1, depthWrite: false });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(2.4, 64), mat);
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = 0;

  const shadowCatch = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.ShadowMaterial({ opacity: 0.22 }),
  );
  shadowCatch.rotation.x = -Math.PI / 2;
  shadowCatch.position.y = 0.0006;
  shadowCatch.receiveShadow = true;

  const root = new THREE.Group();
  root.add(disc, shadowCatch);
  return {
    mesh: root,
    dispose: () => {
      disc.geometry.dispose();
      mat.dispose();
      map.dispose();
      shadowCatch.geometry.dispose();
      (shadowCatch.material as { dispose: () => void }).dispose();
    },
  };
}

function makeContactShadow(THREE: ThreeNS) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 118);
    g.addColorStop(0, "rgba(41, 44, 41, 0.62)");
    g.addColorStop(0.35, "rgba(41, 44, 41, 0.22)");
    g.addColorStop(1, "rgba(41, 44, 41, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  const map = new THREE.CanvasTexture(canvas);
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0.3, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.48), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.0018;
  return {
    mesh,
    dispose: () => {
      mesh.geometry.dispose();
      mat.dispose();
      map.dispose();
    },
  };
}

function makeDust(THREE: ThreeNS) {
  const ambientCount = 32;
  const trailCount = 36;
  const capacity = ambientCount + trailCount;
  const positions = new Float32Array(capacity * 3);
  const ambient = new Float32Array(ambientCount * 3);
  for (let i = 0; i < ambientCount; i += 1) {
    ambient[i * 3] = (Math.random() - 0.5) * 2.8;
    ambient[i * 3 + 1] = 0.1 + Math.random() * 0.75;
    ambient[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
    positions[i * 3] = ambient[i * 3];
    positions[i * 3 + 1] = ambient[i * 3 + 1];
    positions[i * 3 + 2] = ambient[i * 3 + 2];
  }
  for (let i = ambientCount; i < capacity; i += 1) positions[i * 3 + 1] = -12;

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const sprite = document.createElement("canvas");
  sprite.width = 64;
  sprite.height = 64;
  const sc = sprite.getContext("2d");
  if (sc) {
    const g = sc.createRadialGradient(32, 32, 2, 32, 32, 28);
    g.addColorStop(0, "rgba(255, 248, 236, 1)");
    g.addColorStop(0.35, "rgba(224, 210, 190, 0.4)");
    g.addColorStop(1, "rgba(224, 210, 190, 0)");
    sc.fillStyle = g;
    sc.fillRect(0, 0, 64, 64);
  }
  const map = new THREE.CanvasTexture(sprite);
  const material = new THREE.PointsMaterial({
    map,
    size: 0.075,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(geometry, material);

  return {
    points,
    drift: (t: number, reduceMotion: boolean) => {
      if (reduceMotion) return;
      for (let i = 0; i < ambientCount; i += 1) {
        const ix = i * 3;
        positions[ix] = ambient[ix] + Math.sin(t * 0.28 + i) * 0.09;
        positions[ix + 1] = ambient[ix + 1] + Math.sin(t * 0.42 + i * 0.7) * 0.05;
        positions[ix + 2] = ambient[ix + 2] + Math.cos(t * 0.24 + i) * 0.07;
      }
      geometry.attributes.position.needsUpdate = true;
    },
    writeTrail: (trail: { x: number; y: number; z: number; life: number }[]) => {
      for (let i = 0; i < trailCount; i += 1) {
        const ix = (ambientCount + i) * 3;
        const p = trail[i];
        if (p) {
          positions[ix] = p.x;
          positions[ix + 1] = p.y;
          positions[ix + 2] = p.z;
        } else positions[ix + 1] = -12;
      }
      geometry.attributes.position.needsUpdate = true;
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
      map.dispose();
    },
  };
}

function hash(index: number) {
  let n = (index * 374761393) >>> 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function clampByte(value: number) {
  return value < 0 ? 0 : value > 255 ? 255 : value;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function wrap(angle: number) {
  let value = angle;
  while (value > Math.PI) value -= Math.PI * 2;
  while (value < -Math.PI) value += Math.PI * 2;
  return value;
}

function dampAngle(current: number, target: number, amount: number) {
  return current + wrap(target - current) * amount;
}
