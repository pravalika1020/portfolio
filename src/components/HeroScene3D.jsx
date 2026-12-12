import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * Simple, attractive, studio-lit architectural 3D glass & titanium centerpiece
 * crafted for a modern Web Developer portfolio.
 * Features three layered translucent glass stack planes with polished metallic rims,
 * a central faceted crystal core, and smooth orbital satellite pearls.
 */
export default function HeroScene3D({ theme = 'light' }) {
  const mountRef = useRef(null);
  const themeRefs = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 520;
    const height = container.clientHeight || 440;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 1.45, 7.6);
    camera.lookAt(0, 0.05, 0);

    // Balanced studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4.5, 6.5, 5.5);
    const blueFill = new THREE.DirectionalLight(0x3b82f6, 1.35);
    blueFill.position.set(-5.0, 2.5, 3.5);
    const violetRim = new THREE.DirectionalLight(0x8b5cf6, 1.15);
    violetRim.position.set(2.5, -3.5, -4.5);
    scene.add(ambient, keyLight, blueFill, violetRim);

    const isDarkInit = theme === 'dark';

    const mainGroup = new THREE.Group();
    mainGroup.rotation.set(0.28, -0.58, 0.08);
    scene.add(mainGroup);

    // Materials
    const silverRimMat = new THREE.MeshStandardMaterial({
      color: isDarkInit ? 0xcbd5e1 : 0x64748b,
      metalness: 0.9,
      roughness: 0.16,
    });

    const layerColors = isDarkInit
      ? [0x1e3a8a, 0x2563eb, 0x7c3aed]
      : [0x1e3a8a, 0x3b82f6, 0x6d28d9];

    const layerMats = layerColors.map(
      (hex, i) =>
        new THREE.MeshPhysicalMaterial({
          color: hex,
          metalness: 0.1,
          roughness: 0.12,
          transparent: true,
          opacity: isDarkInit ? 0.36 + i * 0.06 : 0.28 + i * 0.06,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
          ior: 1.45,
        })
    );

    const accentBarMat = new THREE.MeshStandardMaterial({
      color: isDarkInit ? 0x93c5fd : 0xffffff,
      emissive: isDarkInit ? 0x3b82f6 : 0x60a5fa,
      emissiveIntensity: isDarkInit ? 0.9 : 0.5,
      roughness: 0.2,
    });

    const disposableGeoms = [];

    // 1. Three Precision Isometric Frosted-Glass Stack Planes (Frontend / API / Data tiers)
    const layers = [];
    const slabGeom = new RoundedBoxGeometry(2.35, 0.1, 2.35, 5, 0.04);
    const edgeWireGeom = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.36, 0.11, 2.36));
    const barGeomLong = new RoundedBoxGeometry(1.15, 0.035, 0.09, 2, 0.015);
    const barGeomShort = new RoundedBoxGeometry(0.65, 0.035, 0.09, 2, 0.015);
    disposableGeoms.push(slabGeom, edgeWireGeom, barGeomLong, barGeomShort);

    const wireMat = new THREE.LineBasicMaterial({
      color: isDarkInit ? 0x93c5fd : 0x1e40af,
      transparent: true,
      opacity: isDarkInit ? 0.45 : 0.32,
    });

    [-0.58, 0, 0.58].forEach((yPos, idx) => {
      const layerGroup = new THREE.Group();
      layerGroup.position.y = yPos;

      const slab = new THREE.Mesh(slabGeom, layerMats[idx]);
      const rim = new THREE.LineSegments(edgeWireGeom, wireMat);
      layerGroup.add(slab, rim);

      // Minimal architectural UI/layer trace bars on each glass tier
      const bar1 = new THREE.Mesh(barGeomLong, accentBarMat);
      bar1.position.set(-0.35, 0.065, -0.55);
      const bar2 = new THREE.Mesh(barGeomShort, silverRimMat);
      bar2.position.set(0.55, 0.065, 0.55);
      layerGroup.add(bar1, bar2);

      mainGroup.add(layerGroup);
      layers.push({ group: layerGroup, baseY: yPos, phase: idx * 1.1 });
    });

    // 2. Central Polished Metallic + Crystal Core Node rising cleanly through center
    const coreGeom = new THREE.OctahedronGeometry(0.42, 0);
    const coreWireGeom = new THREE.IcosahedronGeometry(0.58, 1);
    disposableGeoms.push(coreGeom, coreWireGeom);

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      metalness: 0.25,
      roughness: 0.06,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.92,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    coreMesh.position.y = 0.02;

    const cageMat = new THREE.MeshBasicMaterial({
      color: isDarkInit ? 0xa78bfa : 0x1e3a8a,
      wireframe: true,
      transparent: true,
      opacity: isDarkInit ? 0.26 : 0.16,
    });
    const coreCage = new THREE.Mesh(coreWireGeom, cageMat);
    mainGroup.add(coreMesh, coreCage);

    // 3. Two Sleek Precision Titanium Orbital Rings + 3 Luminous Accent Pearls
    const ringGeom1 = new THREE.TorusGeometry(2.05, 0.016, 16, 100);
    const ringGeom2 = new THREE.TorusGeometry(1.82, 0.014, 16, 100);
    const pearlGeom = new THREE.SphereGeometry(0.075, 20, 20);
    disposableGeoms.push(ringGeom1, ringGeom2, pearlGeom);

    const orbitRing1 = new THREE.Mesh(ringGeom1, silverRimMat);
    orbitRing1.rotation.set(Math.PI / 2.2, 0.28, 0);
    mainGroup.add(orbitRing1);

    const orbitRing2 = new THREE.Mesh(ringGeom2, silverRimMat);
    orbitRing2.rotation.set(-Math.PI / 2.6, -0.35, 0.4);
    mainGroup.add(orbitRing2);

    const pearlMatBlue = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x2563eb,
      emissiveIntensity: 1.6,
      roughness: 0.1,
    });
    const pearlMatPurple = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x7c3aed,
      emissiveIntensity: 1.6,
      roughness: 0.1,
    });

    const pearl1 = new THREE.Mesh(pearlGeom, pearlMatBlue);
    const pearl2 = new THREE.Mesh(pearlGeom, pearlMatPurple);
    const pearl3 = new THREE.Mesh(pearlGeom, pearlMatBlue);
    mainGroup.add(pearl1, pearl2, pearl3);

    // 4. Subtle Ground Halo Disc
    const haloGeom = new THREE.RingGeometry(1.5, 1.54, 72);
    disposableGeoms.push(haloGeom);
    const haloMat = new THREE.MeshBasicMaterial({
      color: isDarkInit ? 0x60a5fa : 0x1e3a8a,
      transparent: true,
      opacity: isDarkInit ? 0.28 : 0.18,
      side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(haloGeom, haloMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -1.32;
    scene.add(halo);

    themeRefs.current = {
      silverRimMat,
      layerMats,
      wireMat,
      accentBarMat,
      cageMat,
      haloMat,
      renderer,
      scene,
      camera,
    };

    // Smooth cursor parallax + optional drag spin
    const pointer = { x: 0, y: 0, dragging: false, lastX: 0, dragOffset: 0 };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1));
      pointer.y = Math.max(-1, Math.min(1, -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1)));
      if (pointer.dragging) {
        pointer.dragOffset += (e.clientX - pointer.lastX) * 0.008;
        pointer.lastX = e.clientX;
      }
    };
    const onPointerDown = (e) => {
      pointer.dragging = true;
      pointer.lastX = e.clientX;
    };
    const onPointerUp = () => {
      pointer.dragging = false;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Position orbital pearls cleanly initially
    pearl1.position.set(2.05, 0, 0);
    pearl2.position.set(-1.5, 0.7, 0.8);
    pearl3.position.set(0.4, -0.75, 1.75);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        themeRefs.current = null;
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('resize', onResize);
        disposableGeoms.forEach((g) => g.dispose());
        envRT.dispose();
        pmrem.dispose();
        renderer.dispose();
      };
    }

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle layer hover breathing
      layers.forEach(({ group, baseY, phase }) => {
        group.position.y = baseY + Math.sin(t * 1.05 + phase) * 0.045;
      });

      // Crystal core gentle rotation
      coreMesh.rotation.y = t * 0.45;
      coreMesh.rotation.x = Math.sin(t * 0.5) * 0.2;
      coreCage.rotation.y = -t * 0.2;

      // Orbiting pearls along 3D ring planes
      const a1 = t * 0.65;
      pearl1.position.set(Math.cos(a1) * 2.05, Math.sin(a1) * 0.35, Math.sin(a1) * 2.05);
      const a2 = t * 0.52 + 2.1;
      pearl2.position.set(Math.cos(a2) * 1.82, -Math.sin(a2) * 0.65, Math.sin(a2) * 1.7);
      const a3 = t * 0.45 + 4.2;
      pearl3.position.set(Math.sin(a3) * 1.95, Math.cos(a3) * 0.48, Math.cos(a3) * 1.95);

      // Smooth cursor-reactive architectural tilt
      if (!pointer.dragging) {
        pointer.dragOffset *= 0.96;
      }
      const targetRotY = -0.58 + Math.sin(t * 0.32) * 0.14 + pointer.x * 0.25 + pointer.dragOffset;
      const targetRotX = 0.28 + pointer.y * -0.1;
      mainGroup.rotation.y += (targetRotY - mainGroup.rotation.y) * 0.05;
      mainGroup.rotation.x += (targetRotX - mainGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      themeRefs.current = null;
      cancelAnimationFrame(animId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      disposableGeoms.forEach((g) => g.dispose());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const refs = themeRefs.current;
    if (!refs) return;
    const isDark = theme === 'dark';

    refs.silverRimMat.color.setHex(isDark ? 0xcbd5e1 : 0x64748b);
    refs.wireMat.color.setHex(isDark ? 0x93c5fd : 0x1e40af);
    refs.wireMat.opacity = isDark ? 0.45 : 0.32;
    refs.cageMat.color.setHex(isDark ? 0xa78bfa : 0x1e3a8a);
    refs.cageMat.opacity = isDark ? 0.26 : 0.16;
    refs.haloMat.color.setHex(isDark ? 0x60a5fa : 0x1e3a8a);
    refs.haloMat.opacity = isDark ? 0.28 : 0.18;
    refs.accentBarMat.color.setHex(isDark ? 0x93c5fd : 0xffffff);
    refs.accentBarMat.emissive.setHex(isDark ? 0x3b82f6 : 0x60a5fa);

    refs.layerMats.forEach((mat, i) => {
      mat.opacity = isDark ? 0.36 + i * 0.06 : 0.28 + i * 0.06;
    });

    refs.renderer.render(refs.scene, refs.camera);
  }, [theme]);

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Interactive 3D architectural glass stack centerpiece"
      className="h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[420px] lg:h-[450px]"
    />
  );
}
