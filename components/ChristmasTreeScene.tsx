
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

interface ChristmasTreeSceneProps {
  autoRotate: boolean;
}

const COLORS = {
  tree: 0x00ff88,
  trunk: 0x8B4513,    
  snow: 0xffffff,
  star: 0xffdd00,
  magic: 0x00aaff,
  auraPink: 0xff69b4, 
  auraBlue: 0x00bfff, 
  ground: 0xccffff
};

const ChristmasTreeScene: React.FC<ChristmasTreeSceneProps> = ({ autoRotate }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // --- SETUP ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020202, 0.002);

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 20, 50);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ReinhardToneMapping;
    mountRef.current.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.1; 
    controlsRef.current = controls;

    const clock = new THREE.Clock();
    const auraRings: THREE.Points[] = [];
    const presentParticles: THREE.Points[] = [];
    let snowParticles: THREE.Points;
    let magicParticles: THREE.Points;

    // --- HELPER: PARTICLE TEXTURE ---
    const createSoftParticleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const context = canvas.getContext('2d')!;
      const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.3, 'rgba(255,255,255,0.9)');
      gradient.addColorStop(0.6, 'rgba(255,255,255,0.3)');
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 32, 32);
      return new THREE.CanvasTexture(canvas);
    };

    const particleTexture = createSoftParticleTexture();

    // --- TREE CREATION ---
    const createParticleTree = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 7000;
      const positions: number[] = [];
      const colors: number[] = [];
      
      for (let i = 0; i < count; i++) {
        const y = (i / count) * 25; 
        const radius = (25 - y) * 0.45 + Math.random() * 0.5;
        const angle = i * 0.15 + Math.random() * 0.5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        positions.push(x, y - 8, z);

        const color = new THREE.Color();
        color.setHSL(0.33 + Math.random() * 0.05, 1.0, 0.5);
        colors.push(color.r, color.g, color.b);
      }

      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 0.7,
        map: particleTexture,
        transparent: true,
        opacity: 0.75, 
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      const tree = new THREE.Points(geometry, material);
      scene.add(tree);
    };

    // --- TRUNK CREATION ---
    const createTrunk = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 2500;
      const positions: number[] = [];
      const colors: number[] = [];
      for (let i = 0; i < count; i++) {
        const y = (Math.random() * 29) - 14; 
        const heightPercent = (y + 14) / 29;
        const maxRadiusAtY = (1 - heightPercent) * 1.2 + 0.1; 
        const radius = Math.random() * maxRadiusAtY;
        const angle = Math.random() * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        positions.push(x, y, z);
        const color = new THREE.Color(COLORS.trunk);
        color.offsetHSL(0, 0, (Math.random() - 0.5) * 0.2);
        colors.push(color.r, color.g, color.b);
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const material = new THREE.PointsMaterial({
        size: 0.35,
        map: particleTexture,
        transparent: true,
        opacity: 0.9,
        vertexColors: true,
        blending: THREE.NormalBlending, 
        depthWrite: true
      });
      scene.add(new THREE.Points(geometry, material));
    };

    // --- GROUND ---
    const createGround = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 5000;
      const positions: number[] = [];
      const colors: number[] = [];
      for (let i = 0; i < count; i++) {
        const radius = Math.sqrt(Math.random()) * 40; 
        const angle = Math.random() * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = -14 + (Math.random() * 0.5);
        positions.push(x, y, z);
        const color = new THREE.Color(COLORS.ground);
        color.setHSL(0.5, 0.2, 0.5 + Math.random() * 0.5); 
        colors.push(color.r, color.g, color.b);
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const material = new THREE.PointsMaterial({
        size: 0.5,
        map: particleTexture,
        transparent: true,
        opacity: 0.6,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      scene.add(new THREE.Points(geometry, material));
    };

    // --- AURA RINGS ---
    const createAuraRings = () => {
      const ringConfigs = [
        { y: -5, r: 18, color: COLORS.auraBlue, speed: 0.2 },
        { y: 0, r: 14, color: COLORS.auraPink, speed: -0.3 },
        { y: 5, r: 10, color: COLORS.auraBlue, speed: 0.25 },
        { y: 10, r: 6, color: COLORS.auraPink, speed: -0.4 }
      ];
      ringConfigs.forEach(config => {
        const geometry = new THREE.BufferGeometry();
        const count = 400;
        const positions: number[] = [];
        const colors: number[] = [];
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2;
          const radius = config.r + (Math.random() - 0.5) * 0.5;
          const y = config.y + (Math.random() - 0.5) * 0.5;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          positions.push(x, y, z);
          const color = new THREE.Color(config.color);
          colors.push(color.r, color.g, color.b);
        }
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        const material = new THREE.PointsMaterial({
          size: 0.5,
          map: particleTexture,
          transparent: true,
          opacity: 0.8,
          vertexColors: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const ring = new THREE.Points(geometry, material);
        ring.userData = { speed: config.speed }; 
        scene.add(ring);
        auraRings.push(ring);
      });
    };

    // --- PRESENTS ---
    const createBoxParticles = (cx: number, cy: number, cz: number, size: number, hexColor: number, hexRibbon: number) => {
      const geometry = new THREE.BufferGeometry();
      const count = 600; 
      const positions: number[] = [];
      const colors: number[] = [];
      const boxColor = new THREE.Color(hexColor);
      const ribbonColor = new THREE.Color(hexRibbon);
      const ribbonWidth = size * 0.2; 

      for(let i=0; i<count; i++) {
        const axis = Math.floor(Math.random() * 3); 
        let x: number, y: number, z: number;
        const r1 = (Math.random() - 0.5) * size;
        const r2 = (Math.random() - 0.5) * size;
        const half = size / 2;
        const side = Math.random() > 0.5 ? 1 : -1;

        if (axis === 0) { x = side * half; y = r1; z = r2; } 
        else if (axis === 1) { y = side * half; x = r1; z = r2; }
        else { z = side * half; x = r1; y = r2; }

        positions.push(cx + x, cy + y, cz + z);

        let isRibbon = false;
        if (Math.abs(x) < ribbonWidth || Math.abs(z) < ribbonWidth) {
          if (axis === 1) { 
            if (Math.abs(x) < ribbonWidth || Math.abs(z) < ribbonWidth) isRibbon = true;
          } else if (axis === 0) { 
            if (Math.abs(z) < ribbonWidth) isRibbon = true;
          } else { 
            if (Math.abs(x) < ribbonWidth) isRibbon = true;
          }
        }

        if (isRibbon) colors.push(ribbonColor.r, ribbonColor.g, ribbonColor.b);
        else colors.push(boxColor.r, boxColor.g, boxColor.b);
      }

      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      
      const material = new THREE.PointsMaterial({
        size: 0.35,
        map: particleTexture,
        transparent: true,
        opacity: 0.9,
        vertexColors: true,
        blending: THREE.AdditiveBlending
      });

      const box = new THREE.Points(geometry, material);
      scene.add(box);
      presentParticles.push(box);
    };

    const createPresents = () => {
      const gifts = [
        { x: 5, z: 5, color: 0xff0000, ribbon: 0xffffff, size: 3 },
        { x: -6, z: 4, color: 0x0000ff, ribbon: 0xffff00, size: 2.5 },
        { x: 0, z: -7, color: 0xffff00, ribbon: 0xff0000, size: 4 },
        { x: -5, z: -5, color: 0xff00ff, ribbon: 0x00ffff, size: 3 },
        { x: 6, z: -3, color: 0x00ff00, ribbon: 0xff0000, size: 2 }
      ];
      gifts.forEach(gift => createBoxParticles(gift.x, -14 + gift.size/2, gift.z, gift.size, gift.color, gift.ribbon));
    };

    // --- SNOW ---
    const createSnow = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 4000;
      const positions: number[] = [];
      const velocities: number[] = [];
      for (let i = 0; i < count; i++) {
        const x = (Math.random() - 0.5) * 120;
        const y = (Math.random() - 0.5) * 100;
        const z = (Math.random() - 0.5) * 120;
        positions.push(x, y, z);
        velocities.push((Math.random() * 0.05) + 0.03); 
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.userData = { velocities: velocities };
      const material = new THREE.PointsMaterial({ 
        size: 0.35, 
        map: particleTexture, 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.7, 
        blending: THREE.AdditiveBlending, 
        depthWrite: false 
      });
      snowParticles = new THREE.Points(geometry, material);
      scene.add(snowParticles);
    };

    // --- MAGIC SPIRAL ---
    const createMagicSpiral = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 800;
      const positions: number[] = [];
      for (let i = 0; i < count; i++) {
        const percent = i / count;
        const y = percent * 30 - 8;
        const radius = (30 - (y + 8)) * 0.5 + 2; 
        const angle = percent * Math.PI * 10; 
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        positions.push(x, y, z);
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({ size: 0.6, color: COLORS.magic, map: particleTexture, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
      magicParticles = new THREE.Points(geometry, material);
      scene.add(magicParticles);
    };

    // --- STAR ---
    const createStar = () => {
      const geometry = new THREE.BufferGeometry();
      const positions: number[] = [];
      const points = 5;
      const outerRadius = 2.5;
      const innerRadius = 1.2;
      const centerY = 17.5; 
      
      for (let layer = 0; layer < 5; layer++) {
        const zOffset = (layer - 2) * 0.15;
        for (let i = 0; i < points * 2; i++) {
          const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
          const r = (i % 2 === 0) ? outerRadius : innerRadius;
          const nextAngle = ((i + 1) / (points * 2)) * Math.PI * 2 - Math.PI / 2;
          const nextR = ((i + 1) % 2 === 0) ? outerRadius : innerRadius;
          const x1 = Math.cos(angle) * r;
          const y1 = Math.sin(angle) * r;
          const x2 = Math.cos(nextAngle) * nextR;
          const y2 = Math.sin(nextAngle) * nextR;
          const particlesPerLine = 15;
          for (let j = 0; j <= particlesPerLine; j++) {
            const t = j / particlesPerLine;
            const px = x1 + (x2 - x1) * t;
            const py = y1 + (y2 - y1) * t;
            const randomOffset = (Math.random() - 0.5) * 0.2;
            positions.push(px + randomOffset, centerY + py + randomOffset, zOffset + randomOffset);
          }
        }
      }
      for(let i=0; i<100; i++) {
        positions.push((Math.random()-0.5), centerY + (Math.random()-0.5), (Math.random()-0.5));
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({ size: 0.5, color: 0xffff00, map: particleTexture, transparent: true, opacity: 1, blending: THREE.AdditiveBlending });
      scene.add(new THREE.Points(geometry, material));
      const pointLight = new THREE.PointLight(0xffaa00, 2.0, 50); 
      pointLight.position.set(0, centerY, 0);
      scene.add(pointLight);
    };

    const createOrnaments = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 700;
      const positions: number[] = [];
      const colors: number[] = [];
      for (let i = 0; i < count; i++) {
        const y = Math.random() * 24;
        const radius = (25 - y) * 0.5; 
        const angle = Math.random() * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        positions.push(x, y - 8, z);
        const color = new THREE.Color();
        const type = Math.random();
        if(type < 0.33) color.setHex(0xff0055);
        else if (type < 0.66) color.setHex(0xffcc00);
        else color.setHex(0x00ccff);
        colors.push(color.r, color.g, color.b);
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const material = new THREE.PointsMaterial({ size: 1.2, map: particleTexture, transparent: true, opacity: 0.8, vertexColors: true, blending: THREE.AdditiveBlending, depthWrite: false });
      scene.add(new THREE.Points(geometry, material));
    };

    // --- INITIALIZE EVERYTHING ---
    createParticleTree();
    createTrunk();
    createGround();
    createOrnaments();
    createSnow();
    createMagicSpiral();
    createAuraRings();
    createStar();
    createPresents();
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    const onResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', onResize);

    // --- ANIMATION LOOP ---
    let frameId: number;
    const animate = () => {
      const time = clock.getElapsedTime();
      controls.update();

      auraRings.forEach(ring => {
        ring.rotation.y += ring.userData.speed * 0.02;
        const scale = 1 + Math.sin(time * 2 + ring.position.y) * 0.02;
        ring.scale.set(scale, 1, scale);
      });

      if (snowParticles) {
        const pos = snowParticles.geometry.attributes.position.array as Float32Array;
        const vels = snowParticles.geometry.userData.velocities;
        for (let i = 0; i < pos.length; i += 3) {
          pos[i + 1] -= vels[i / 3];
          pos[i] += Math.sin(time * 0.5 + pos[i+1] * 0.05) * 0.01; 
          if (pos[i + 1] < -20) {
            pos[i + 1] = 30;
            pos[i] = (Math.random() - 0.5) * 100;
            pos[i + 2] = (Math.random() - 0.5) * 100;
          }
        }
        snowParticles.geometry.attributes.position.needsUpdate = true;
      }

      if (magicParticles) {
        magicParticles.rotation.y = -time * 0.5;
      }

      presentParticles.forEach((box, index) => {
        box.rotation.y = Math.sin(time + index) * 0.1;
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frameId);
      controls.dispose();
      renderer.dispose();
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default ChristmasTreeScene;
