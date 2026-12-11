import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function GlobalCanvas3D({ theme = 'light' }) {
  const containerRef = useRef(null);
  const sceneObjectsRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.6, 12);
    camera.lookAt(0, 0, 0);

    // Calm 3D perspective dot-matrix wave plane (realistic subtle depth, zero cartoonish shapes)
    const cols = 34;
    const rows = 22;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const baseXZ = [];

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * 0.85;
        const z = (iz - rows / 2) * 0.85;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = -2.2;
        positions[idx * 3 + 2] = z;
        baseXZ.push({ x, z });
        idx++;
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0x1e3a8a,
      size: 0.055,
      transparent: true,
      opacity: 0.28,
    });

    const points = new THREE.Points(geom, mat);
    scene.add(points);

    sceneObjectsRef.current = { mat, renderer, scene, camera };

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let scrollRatio = 0;
    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRatio = window.scrollY / maxScroll;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        sceneObjectsRef.current = null;
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        geom.dispose();
        mat.dispose();
        renderer.dispose();
      };
    }

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const posAttr = geom.getAttribute('position');
      for (let i = 0; i < count; i++) {
        const { x, z } = baseXZ[i];
        const wave = Math.sin(x * 0.35 + t * 0.75) * 0.25 + Math.cos(z * 0.35 + t * 0.6) * 0.22;
        posAttr.setY(i, -2.2 + wave);
      }
      posAttr.needsUpdate = true;

      camera.position.x += (pointer.x * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (2.6 - scrollRatio * 1.4 + pointer.y * 0.25 - camera.position.y) * 0.04;
      camera.lookAt(0, -0.5, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      sceneObjectsRef.current = null;
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geom.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const objs = sceneObjectsRef.current;
    if (!objs) return;
    const isDark = theme === 'dark';
    objs.mat.color.setHex(isDark ? 0x60a5fa : 0x1e3a8a);
    objs.mat.opacity = isDark ? 0.32 : 0.22;
    objs.renderer.render(objs.scene, objs.camera);
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
