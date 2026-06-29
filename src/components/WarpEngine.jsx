"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import * as THREE from "three";

const WarpEngine = forwardRef(function WarpEngine(_props, ref) {
  const canvasRef = useRef(null);
  const busy = useRef(false);

  useImperativeHandle(ref, () => ({
    warp(ox, oy, onComplete) {
      if (busy.current) return;
      busy.current = true;

      const wc = canvasRef.current;
      const W = window.innerWidth, H = window.innerHeight;
      wc.width = W; wc.height = H;
      wc.classList.add('active');

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const DURATION = reduce ? 650 : 2000;
      const FLASH_AT = 0.80;
      const COUNT = reduce ? 0 : 700;
      const FOCAL = Math.max(W, H);

      // Focal point in Three.js world space (Y-up, origin at screen center)
      const fxW = ox - W / 2;
      const fyW = H / 2 - oy;

      // ── Three.js renderer ─────────────────────────────────────────
      const renderer = new THREE.WebGLRenderer({ canvas: wc, alpha: true, antialias: false });
      renderer.setSize(W, H, false);          // false = don't touch canvas style
      renderer.setClearColor(0x000000, 0);   // transparent clear

      const scene = new THREE.Scene();
      // Orthographic camera: world units = pixels, centered at screen middle
      const cam = new THREE.OrthographicCamera(-W/2, W/2, H/2, -H/2, -1, 1);

      // ── Vignette plane (darkens toward the star as tunnel accelerates) ──
      const vigGeo = new THREE.PlaneGeometry(W, H);
      const vigMat = new THREE.MeshBasicMaterial({
        color: 0x070510, transparent: true, opacity: 0, depthWrite: false,
        renderOrder: 0,
      });
      const vigMesh = new THREE.Mesh(vigGeo, vigMat);
      vigMesh.renderOrder = 0;
      scene.add(vigMesh);

      // ── Streak line segments ──────────────────────────────────────
      // Each particle = one LineSegment (2 vertices).
      // Tail vertex: color = [0,0,0]  → invisible with AdditiveBlending
      // Head vertex: color = [r*α,g*α,b*α] → bright with AdditiveBlending
      // This gives a free gradient from transparent (tail) to bright (head).
      const posArr = new Float32Array(COUNT * 6); // 2 vertices × 3 floats
      const colArr = new Float32Array(COUNT * 6); // 2 vertices × 3 floats (RGB)

      // Warm candlelit palette (linear 0-1 range)
      const PAL = [
        [1.00, 0.950, 0.851],  // #fff2da — warm cream
        [1.00, 0.878, 0.722],  // #ffe0b8 — amber
        [0.953, 0.773, 0.514], // #f3c583 — candle gold
        [0.890, 0.639, 0.651], // #e3a3a6 — dusty rose
        [0.847, 0.769, 1.000], // #d8c4ff — soft violet
      ];

      function spawnP(initial) {
        const angle = Math.random() * Math.PI * 2;
        const mag = Math.pow(Math.random(), 0.5) * 1.2 + 0.015;
        return {
          nx: Math.cos(angle) * mag,
          ny: Math.sin(angle) * mag,
          z:  initial ? Math.random() * 4.2 + 0.6 : Math.random() * 1.5 + 4.0,
          pz: 0,
          c:  PAL[Math.floor(Math.random() * PAL.length)],
          w:  Math.random() * 1.6 + 0.4,
        };
      }
      const particles = Array.from({ length: COUNT }, () => spawnP(true));

      const segGeo = new THREE.BufferGeometry();
      segGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      segGeo.setAttribute('color',    new THREE.BufferAttribute(colArr, 3));
      const segMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      });
      const lines = new THREE.LineSegments(segGeo, segMat);
      lines.renderOrder = 1;
      scene.add(lines);

      // ── Shockwave ring (expands from focal point on launch) ───────
      const ringPts = [];
      for (let i = 0; i <= 96; i++) {
        ringPts.push(new THREE.Vector3(
          Math.cos(i / 96 * Math.PI * 2),
          Math.sin(i / 96 * Math.PI * 2),
          0
        ));
      }
      const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
      const ringMat = new THREE.LineBasicMaterial({
        color: 0xf3c583, blending: THREE.AdditiveBlending,
        transparent: true, opacity: 0, depthWrite: false,
      });
      const ring = new THREE.LineLoop(ringGeo, ringMat);
      ring.position.set(fxW, fyW, 0);
      ring.renderOrder = 2;
      scene.add(ring);

      // ── Bloom sprite at focal point ───────────────────────────────
      const bCvs = document.createElement('canvas');
      bCvs.width = bCvs.height = 256;
      const bCtx = bCvs.getContext('2d');
      const bGrd = bCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
      bGrd.addColorStop(0,    'rgba(255,247,222,1)');
      bGrd.addColorStop(0.22, 'rgba(243,197,131,0.85)');
      bGrd.addColorStop(0.55, 'rgba(227,163,166,0.38)');
      bGrd.addColorStop(1,    'rgba(197,128,141,0)');
      bCtx.fillStyle = bGrd;
      bCtx.fillRect(0, 0, 256, 256);
      const bloomTex = new THREE.CanvasTexture(bCvs);
      const bloomMat = new THREE.SpriteMaterial({
        map: bloomTex, blending: THREE.AdditiveBlending,
        transparent: true, opacity: 0, depthWrite: false,
      });
      const bloom = new THREE.Sprite(bloomMat);
      bloom.position.set(fxW, fyW, 0);
      bloom.scale.set(30, 30, 1);
      bloom.renderOrder = 3;
      scene.add(bloom);

      // ── Flash plane (warm white — dissolves into the memory page) ──
      const flashGeo = new THREE.PlaneGeometry(W, H);
      const flashMat = new THREE.MeshBasicMaterial({
        color: 0xfff4e2, transparent: true, opacity: 0, depthWrite: false,
      });
      const flashMesh = new THREE.Mesh(flashGeo, flashMat);
      flashMesh.renderOrder = 10;
      scene.add(flashMesh);

      // ── Animation loop ────────────────────────────────────────────
      let startTs = null, raf, finished = false, safety;

      function finish() {
        if (finished) return;
        finished = true;
        cancelAnimationFrame(raf);
        clearTimeout(safety);
        busy.current = false;
        onComplete && onComplete();
        setTimeout(() => {
          wc.classList.remove('active');
          renderer.dispose();
          bloomTex.dispose();
          scene.clear();
        }, 80);
      }

      function frame(ts) {
        if (!startTs) startTs = ts;
        const t    = Math.min((ts - startTs) / DURATION, 1);
        const ease = Math.pow(t, 2.2);
        const accel = 0.06 + ease * 2.0;

        // Vignette deepens as the tunnel accelerates
        vigMat.opacity = Math.min(ease * 1.08, 0.95);

        // Shockwave ring: expands quickly and fades in the first 40%
        if (t < 0.40) {
          const rp = t / 0.40;
          ring.scale.setScalar(rp * Math.max(W, H) * 0.58);
          ringMat.opacity = (1 - rp) * 0.62;
        } else {
          ringMat.opacity = 0;
        }

        // Bloom: fades in from 6%, then out as flash takes over
        if (t > 0.06) {
          const ga = Math.min((t - 0.06) / 0.26, 1);
          const bFade = t > FLASH_AT ? 1 - (t - FLASH_AT) / (1 - FLASH_AT) : 1;
          bloomMat.opacity = ga * bFade * 0.95;
          bloom.scale.setScalar(ease * 210 + 32);
        }

        // Flash: ramps up in the final 20%
        if (t > FLASH_AT) {
          flashMat.opacity = Math.min(((t - FLASH_AT) / (1 - FLASH_AT)) * 2.8, 1);
        }

        // Update streak particles
        for (let i = 0; i < COUNT; i++) {
          const s = particles[i];
          s.pz = s.z;
          s.z -= accel * (0.5 + (5 - s.z) * 0.16);
          if (s.z <= 0.10) Object.assign(s, spawnP(false));

          const k0 = FOCAL / Math.max(s.pz, 0.01);
          const k1 = FOCAL / Math.max(s.z,  0.01);

          // World space (Y-up, centered)
          const x0 = fxW + s.nx * k0,  y0 = fyW + s.ny * k0;
          const x1 = fxW + s.nx * k1,  y1 = fyW + s.ny * k1;

          const near    = Math.min(1, (5 - s.z) / 5);
          const fadeIn  = Math.min(t * 5, 1);
          const fadeOut = t > FLASH_AT ? 1 - (t - FLASH_AT) / (1 - FLASH_AT) : 1;
          const a       = fadeIn * fadeOut * (0.25 + near * 0.75);

          const [r, g, b] = s.c;
          const base = i * 6;

          // Tail vertex — black = transparent with AdditiveBlending
          posArr[base]     = x0;  posArr[base + 1] = y0;  posArr[base + 2] = 0;
          colArr[base]     = 0;   colArr[base + 1] = 0;   colArr[base + 2] = 0;

          // Head vertex — color × alpha (brighter when close)
          posArr[base + 3] = x1;  posArr[base + 4] = y1;  posArr[base + 5] = 0;
          colArr[base + 3] = r * a;
          colArr[base + 4] = g * a;
          colArr[base + 5] = b * a;
        }

        segGeo.attributes.position.needsUpdate = true;
        segGeo.attributes.color.needsUpdate    = true;

        renderer.render(scene, cam);

        if (t < 1) raf = requestAnimationFrame(frame);
        else finish();
      }

      // Start immediately — no pause
      raf    = requestAnimationFrame(frame);
      safety = setTimeout(finish, DURATION + 450);
    },
  }));

  return <canvas ref={canvasRef} className="warpCanvas" />;
});

export default WarpEngine;
