"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { State } from "@/content/projects";
import { CAMERA_Z, CORE, FOV, RING, RING_TILT, SHELL } from "./shape";

type Colours = Record<State | "muted" | "text", string>;

const STATES: State[] = ["verified", "uncertain", "human", "record"];
const CYCLE_MS = 3200;

function readColours(): Colours {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string) => css.getPropertyValue(`--${name}`).trim();
  return {
    verified: v("verified"),
    uncertain: v("uncertain"),
    human: v("human"),
    record: v("muted"),
    muted: v("muted"),
    text: v("text"),
  };
}

const damp = THREE.MathUtils.damp;

function Reviewer({
  state,
  colours,
  pointer,
}: {
  state: RefObject<State>;
  colours: RefObject<Colours>;
  pointer: RefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const coreMat = useRef<THREE.MeshStandardMaterial>(null);
  const shell = useRef<THREE.LineSegments>(null);
  const shellMat = useRef<THREE.LineBasicMaterial>(null);
  const ring = useRef<THREE.Group>(null);
  const closed = useRef<THREE.Mesh>(null);
  const open = useRef<THREE.Mesh>(null);
  const lensMat = useRef<THREE.MeshStandardMaterial>(null);
  const target = useMemo(() => new THREE.Color(), []);
  const ringMat = useMemo(() => new THREE.MeshBasicMaterial(), []);
  const started = useRef(false);

  const shellEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(SHELL, 0)), []);

  useFrame(({ clock }, dt) => {
    const s = state.current;
    const c = colours.current;
    const t = clock.elapsedTime;
    // The first frame takes the colours as they are, later frames blend toward them.
    const k = started.current ? 1 - Math.exp(-dt * 6) : 1;
    started.current = true;
    if (!group.current || !core.current || !shell.current || !ring.current) return;

    target.set(c[s]);
    coreMat.current?.color.lerp(target, k);
    target.set(c.muted);
    shellMat.current?.color.lerp(target, k);
    ringMat.color.lerp(target, k);
    target.set(c.text);
    lensMat.current?.color.lerp(target, k);

    // The whole object turns toward the pointer. While it waits for a person it faces the viewer.
    const p = pointer.current;
    const waiting = s === "human";
    group.current.rotation.y = damp(group.current.rotation.y, waiting ? 0 : p.x * 0.7, 4, dt);
    group.current.rotation.x = damp(group.current.rotation.x, waiting ? 0 : -p.y * 0.45, 4, dt);

    // Verified spins steadily, uncertain wavers, human holds still, record advances in steps.
    if (s === "human") {
      core.current.rotation.y = damp(core.current.rotation.y, Math.round(core.current.rotation.y / 1.2566) * 1.2566, 3, dt);
    } else if (s === "record") {
      core.current.rotation.y = damp(core.current.rotation.y, Math.floor(t / 0.8) * 0.6283, 10, dt);
    } else {
      core.current.rotation.y += dt * 0.4;
    }
    core.current.rotation.z = damp(core.current.rotation.z, s === "uncertain" ? Math.sin(t * 7) * 0.12 : 0, 8, dt);

    const pulse = s === "uncertain" ? 1 + Math.sin(t * 3.2) * 0.05 : 1;
    shell.current.scale.setScalar(damp(shell.current.scale.x, pulse, 6, dt));
    shell.current.rotation.y -= dt * 0.12;
    shell.current.rotation.x += dt * 0.05;

    if (closed.current && open.current) {
      closed.current.visible = !waiting;
      open.current.visible = waiting;
    }
    ring.current.rotation.z += waiting ? 0 : dt * (s === "record" ? 0 : 0.3);
    if (s === "record") ring.current.rotation.z = damp(ring.current.rotation.z, Math.floor(t / 0.8) * 0.5236, 10, dt);
  });

  return (
    <group ref={group}>
      <mesh ref={core} rotation={[0.42, 0.5, 0]}>
        <icosahedronGeometry args={[CORE, 0]} />
        <meshStandardMaterial ref={coreMat} flatShading roughness={0.55} metalness={0.05} />
      </mesh>
      <lineSegments ref={shell} geometry={shellEdges}>
        <lineBasicMaterial ref={shellMat} transparent opacity={0.55} />
      </lineSegments>
      <mesh position={[0, 0, CORE + 0.12]}>
        <octahedronGeometry args={[0.1, 0]} />
        <meshStandardMaterial ref={lensMat} flatShading />
      </mesh>
      <group rotation={[RING_TILT, 0, -0.21]}>
        <group ref={ring}>
          <mesh ref={closed} material={ringMat}>
            <torusGeometry args={[RING, 0.014, 6, 120]} />
          </mesh>
          <mesh ref={open} material={ringMat} visible={false} rotation={[0, 0, 0.6]}>
            <torusGeometry args={[RING, 0.014, 6, 120, Math.PI * 1.65]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

// One WebGL canvas for the whole page. It moves into whichever guide slot is on screen
// and stops rendering when none is.
export default function GuideScene() {
  const [host] = useState(() => {
    const el = document.createElement("div");
    el.className = "guide-canvas absolute inset-0";
    return el;
  });
  const [visible, setVisible] = useState(false);
  const slot = useRef<HTMLElement | null>(null);
  const state = useRef<State>("verified");
  const colours = useRef<Colours>(readColours());
  const pointer = useRef({ x: 0, y: 0 });

  // Move the canvas to the slot that is most on screen.
  useEffect(() => {
    const slots = Array.from(document.querySelectorAll<HTMLElement>("[data-guide-slot]"));
    const ratio = new Map<Element, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) ratio.set(e.target, e.isIntersecting ? e.intersectionRatio : 0);
        let next: HTMLElement | null = null;
        let best = 0;
        for (const s of slots) {
          const r = ratio.get(s) ?? 0;
          if (r > best) {
            best = r;
            next = s;
          }
        }
        if (next && next !== slot.current) {
          if (slot.current) delete slot.current.dataset.live;
          next.appendChild(host);
          next.dataset.live = "true";
          slot.current = next;
          // In About the object only watches the pointer.
          if (next.dataset.guideSlot === "about") state.current = "verified";
        }
        setVisible(next !== null);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    slots.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      if (slot.current) delete slot.current.dataset.live;
      host.remove();
    };
  }, [host]);

  // Follow the theme.
  useEffect(() => {
    const mo = new MutationObserver(() => {
      colours.current = readColours();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  // Pointer position relative to the slot, from -1 to 1 across the viewport.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = slot.current?.getBoundingClientRect();
      if (!r) return;
      const x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const y = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      pointer.current = { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Next to the hero legend and in "How I build", the object takes the state of the rule under the
  // pointer or focus, and steps through the four rules when nobody is pointing at one.
  useEffect(() => {
    const lists = Array.from(document.querySelectorAll<HTMLElement>("[data-principles]"));
    if (!lists.length) return;
    const items = lists.flatMap((l) => Array.from(l.querySelectorAll<HTMLElement>("[data-state]")));
    let held = false;
    let i = 0;

    const show = (s: State) => {
      state.current = s;
      items.forEach((el) => (el.dataset.active = String(el.dataset.state === s)));
    };
    const pick = (e: Event) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-state]");
      if (!el) return;
      held = true;
      i = STATES.indexOf(el.dataset.state as State);
      show(el.dataset.state as State);
    };
    const release = () => {
      held = false;
    };

    for (const list of lists) {
      list.addEventListener("pointerover", pick);
      list.addEventListener("focusin", pick);
      list.addEventListener("pointerleave", release);
      list.addEventListener("focusout", release);
    }
    const timer = window.setInterval(() => {
      const where = slot.current?.dataset.guideSlot;
      if (held || (where !== "hero" && where !== "how")) return;
      i = (i + 1) % STATES.length;
      show(STATES[i]);
    }, CYCLE_MS);
    show(STATES[0]);

    return () => {
      window.clearInterval(timer);
      for (const list of lists) {
        list.removeEventListener("pointerover", pick);
        list.removeEventListener("focusin", pick);
        list.removeEventListener("pointerleave", release);
        list.removeEventListener("focusout", release);
      }
      items.forEach((el) => delete el.dataset.active);
    };
  }, []);

  return createPortal(
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ position: [0, 0, CAMERA_Z], fov: FOV }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[2.5, 3.5, 5]} intensity={2.4} />
      <directionalLight position={[-4, -2, 2]} intensity={0.5} />
      <Reviewer state={state} colours={colours} pointer={pointer} />
    </Canvas>,
    host,
  );
}
