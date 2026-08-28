import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 1. Golden Star Dust Particles
    const particleCount = 280;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const goldPalette = [
      new THREE.Color('#e8862c'), // marigold
      new THREE.Color('#d4a441'), // gold
      new THREE.Color('#f0d896'), // light gold
      new THREE.Color('#b7223a'), // crimson thread
      new THREE.Color('#ffdf79'), // warm glow
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      const col = goldPalette[Math.floor(Math.random() * goldPalette.length)];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      scales[i] = Math.random() * 2.5 + 0.8;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle texture (soft circular glow)
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.3, 'rgba(255, 220, 120, 0.8)');
      grad.addColorStop(0.7, 'rgba(232, 134, 44, 0.3)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 1.6,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 2. Floating 3D Sacred Geometry Mandala Rings
    const mandalaGroup = new THREE.Group();
    const ringGeo1 = new THREE.TorusGeometry(8, 0.05, 16, 100);
    const ringGeo2 = new THREE.TorusGeometry(12, 0.04, 16, 100);
    const ringGeo3 = new THREE.TorusGeometry(16, 0.03, 16, 100);

    const goldMat = new THREE.MeshBasicMaterial({
      color: 0xd4a441,
      transparent: true,
      opacity: 0.22,
      wireframe: true,
    });

    const ring1 = new THREE.Mesh(ringGeo1, goldMat);
    const ring2 = new THREE.Mesh(ringGeo2, goldMat);
    const ring3 = new THREE.Mesh(ringGeo3, goldMat);

    mandalaGroup.add(ring1);
    mandalaGroup.add(ring2);
    mandalaGroup.add(ring3);
    mandalaGroup.position.set(0, 0, -10);
    scene.add(mandalaGroup);

    // 3. Floating 3D Flower Petals
    const petalCount = 45;
    const petalGroup = new THREE.Group();
    const petalGeo = new THREE.PlaneGeometry(0.8, 1.2);
    
    // Curve the petal slightly
    const petalMatPink = new THREE.MeshBasicMaterial({
      color: 0xe84a5f,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });
    const petalMatGold = new THREE.MeshBasicMaterial({
      color: 0xf5b942,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });

    const petalObjects: {
      mesh: THREE.Mesh;
      speedY: number;
      rotSpeedX: number;
      rotSpeedY: number;
      swayFreq: number;
      initX: number;
    }[] = [];

    for (let i = 0; i < petalCount; i++) {
      const isGold = Math.random() > 0.5;
      const mesh = new THREE.Mesh(petalGeo, isGold ? petalMatGold : petalMatPink);
      const initX = (Math.random() - 0.5) * 60;
      mesh.position.set(
        initX,
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 30
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      petalGroup.add(mesh);
      petalObjects.push({
        mesh,
        speedY: 0.03 + Math.random() * 0.05,
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.02,
        swayFreq: 0.5 + Math.random() * 1.5,
        initX,
      });
    }
    scene.add(petalGroup);

    // Interactive mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow
      targetX += (mouseX * 4 - targetX) * 0.05;
      targetY += (-mouseY * 4 - targetY) * 0.05;
      camera.position.x = targetX;
      camera.position.y = targetY;
      camera.lookAt(0, 0, 0);

      // Rotate Mandalas
      ring1.rotation.x = elapsedTime * 0.15;
      ring1.rotation.y = elapsedTime * 0.2;
      ring2.rotation.y = -elapsedTime * 0.12;
      ring2.rotation.z = elapsedTime * 0.1;
      ring3.rotation.z = -elapsedTime * 0.08;

      // Rotate Particle Cloud
      particles.rotation.y = elapsedTime * 0.03;
      particles.rotation.x = Math.sin(elapsedTime * 0.05) * 0.1;

      // Animate Petals Falling
      petalObjects.forEach((p) => {
        p.mesh.position.y -= p.speedY;
        p.mesh.position.x = p.initX + Math.sin(elapsedTime * p.swayFreq) * 2;
        p.mesh.rotation.x += p.rotSpeedX;
        p.mesh.rotation.y += p.rotSpeedY;

        // Wrap around top
        if (p.mesh.position.y < -35) {
          p.mesh.position.y = 35;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ opacity: 0.95 }}
    />
  );
};
