import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Restored original 3D floating background animation:
 * - 260-particle 3D starfield distributed across scroll depth
 * - 5 large floating 3D wireframe shapes (octahedron, torus, icosahedron) along the scroll path
 * - Scroll-driven camera flight + smooth pointer parallax, adapted cleanly for Light & Dark themes
 */
export default function GlobalCanvas3D({ theme = 'light' }) {
  const containerRef = useRef(null);
  const sceneRefs = useRef(null);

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 10;

    const isDarkInit = theme === 'dark';

    // 3D Starfield across scroll depth
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const applyParticleColors = (isDark) => {
      const cBlue = new THREE.Color(isDark ? 0x60a5fa : 0x1d4ed8);
      const cPurple = new THREE.Color(isDark ? 0xa78bfa : 0x6d28d9);
      const cSilver = new THREE.Color(isDark ? 0xcbd5e1 : 0x475569);

      for (let i = 0; i < particleCount; i++) {
        const pick = i % 3 === 0 ? cBlue : i % 3 === 1 ? cPurple : cSilver;
        colors[i * 3] = pick.r;
        colors[i * 3 + 1] = pick.g;
        colors[i * 3 + 2] = pick.b;
      }
    };

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    applyParticleColors(isDarkInit);

    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const colorAttr = new THREE.BufferAttribute(colors, 3);
    pGeom.setAttribute('color', colorAttr);

    const pMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: isDarkInit ? 0.58 : 0.45,
    });
    const particles = new THREE.Points(pGeom, pMat);
    scene.add(particles);

    // Floating 3D wireframe shapes distributed along scroll path
    const shapeGroup = new THREE.Group();
    scene.add(shapeGroup);

    const shapes = [
      {
        geom: new THREE.OctahedronGeometry(1.15, 0),
        darkColor: 0x3b82f6,
        lightColor: 0x1d4ed8,
        darkOpacity: 0.22,
        lightOpacity: 0.19,
        pos: [-6.4, -3.0, -3.5],
        speed: 0.22,
      },
      {
        geom: new THREE.TorusGeometry(1.3, 0.03, 12, 64),
        darkColor: 0xa78bfa,
        lightColor: 0x6d28d9,
        darkOpacity: 0.22,
        lightOpacity: 0.19,
        pos: [6.5, 1.5, -3.6],
        speed: -0.2,
      },
      {
        geom: new THREE.IcosahedronGeometry(1.35, 0),
        darkColor: 0x8b5cf6,
        lightColor: 0x5b21b6,
        darkOpacity: 0.2,
        lightOpacity: 0.18,
        pos: [6.8, -8.5, -4.0],
        speed: -0.18,
      },
      {
        geom: new THREE.TorusGeometry(1.4, 0.03, 12, 64),
        darkColor: 0x60a5fa,
        lightColor: 0x1e40af,
        darkOpacity: 0.22,
        lightOpacity: 0.19,
        pos: [-6.6, -14.2, -3.2],
        speed: 0.25,
      },
      {
        geom: new THREE.OctahedronGeometry(1.25, 0),
        darkColor: 0xa78bfa,
        lightColor: 0x6d28d9,
        darkOpacity: 0.2,
        lightOpacity: 0.18,
        pos: [6.5, -20.0, -3.8],
        speed: -0.2,
      },
    ];

    const meshes = shapes.map((cfg) => {
      const mat = new THREE.MeshBasicMaterial({
        color: isDarkInit ? cfg.darkColor : cfg.lightColor,
        wireframe: true,
        transparent: true,
        opacity: isDarkInit ? cfg.darkOpacity : cfg.lightOpacity,
      });
      const mesh = new THREE.Mesh(cfg.geom, mat);
      mesh.position.set(...cfg.pos);
      mesh.userData = { baseY: cfg.pos[1], speed: cfg.speed };
      shapeGroup.add(mesh);
      return { mesh, geom: cfg.geom, mat, cfg };
    });

    sceneRefs.current = {
      pMat,
      colorAttr,
      applyParticleColors,
      meshes,
      renderer,
      scene,
      camera,
    };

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
        sceneRefs.current = null;
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        pGeom.dispose();
        pMat.dispose();
        meshes.forEach((m) => {
          m.geom.dispose();
          m.mat.dispose();
        });
        renderer.dispose();
      };
    }

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const targetCamY = -scrollRatio * 18;
      camera.position.y += (targetCamY - camera.position.y) * 0.06;
      camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.04;

      particles.rotation.y = t * 0.015 + pointer.x * 0.04;
      particles.position.y = -scrollRatio * 10;

      meshes.forEach(({ mesh }, idx) => {
        mesh.rotation.x = t * mesh.userData.speed;
        mesh.rotation.y = t * mesh.userData.speed * 1.2;
        mesh.position.y = mesh.userData.baseY + Math.sin(t * 0.7 + idx) * 0.35;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      sceneRefs.current = null;
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      pGeom.dispose();
      pMat.dispose();
      meshes.forEach((m) => {
        m.geom.dispose();
        m.mat.dispose();
      });
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const isDark = theme === 'dark';

    refs.applyParticleColors(isDark);
    refs.colorAttr.needsUpdate = true;
    refs.pMat.opacity = isDark ? 0.58 : 0.45;

    refs.meshes.forEach(({ mat, cfg }) => {
      mat.color.setHex(isDark ? cfg.darkColor : cfg.lightColor);
      mat.opacity = isDark ? cfg.darkOpacity : cfg.lightOpacity;
    });

    refs.renderer.render(refs.scene, refs.camera);
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
