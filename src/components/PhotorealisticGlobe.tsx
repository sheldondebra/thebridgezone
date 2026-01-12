import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

// Location coordinates (lat, lng) for impact markers
const impactLocations = [
  { name: 'Accra', lat: 5.6, lng: -0.2, isHQ: true },
  { name: 'Cape Coast', lat: 5.1, lng: -1.25, isHQ: false },
  { name: 'Kumasi', lat: 6.7, lng: -1.6, isHQ: false },
  { name: 'Elmina', lat: 5.08, lng: -1.35, isHQ: false },
  { name: 'Panama City', lat: 9.0, lng: -79.5, isHQ: false },
  { name: 'Colón', lat: 9.35, lng: -79.9, isHQ: false },
  { name: 'Cartagena', lat: 10.4, lng: -75.5, isHQ: false },
  { name: 'Washington D.C.', lat: 38.9, lng: -77.0, isHQ: false },
  { name: 'Atlanta', lat: 33.75, lng: -84.4, isHQ: false },
  { name: 'New York', lat: 40.7, lng: -74.0, isHQ: false },
  { name: 'New Orleans', lat: 30.0, lng: -90.1, isHQ: false },
  { name: 'London', lat: 51.5, lng: -0.1, isHQ: false },
  { name: 'Nashville', lat: 36.2, lng: -86.8, isHQ: false },
  { name: 'Houston', lat: 29.8, lng: -95.4, isHQ: false },
  { name: 'Lagos', lat: 6.5, lng: 3.4, isHQ: false },
];

// Convert lat/lng to 3D position
const latLngToVector3 = (lat: number, lng: number, radius: number): THREE.Vector3 => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  
  return new THREE.Vector3(x, y, z);
};

// Create curved line between two points
const createCurvedLine = (start: THREE.Vector3, end: THREE.Vector3, radius: number): THREE.BufferGeometry => {
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  const distance = start.distanceTo(end);
  mid.normalize().multiplyScalar(radius + distance * 0.15);
  
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const points = curve.getPoints(50);
  return new THREE.BufferGeometry().setFromPoints(points);
};

const PhotorealisticGlobe: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const frameIdRef = useRef<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene with neutral gradient background
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera with slight angle
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0.5, 3.2);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // High-quality renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x0a0a0a, 1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Globe group for unified rotation
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);
    globeGroupRef.current = globeGroup;

    // Create photorealistic Earth texture
    const canvas = document.createElement('canvas');
    canvas.width = 4096;
    canvas.height = 2048;
    const ctx = canvas.getContext('2d')!;
    
    // Deep ocean gradient
    const oceanGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    oceanGradient.addColorStop(0, '#0d2847');
    oceanGradient.addColorStop(0.2, '#0a3654');
    oceanGradient.addColorStop(0.4, '#083050');
    oceanGradient.addColorStop(0.5, '#072a48');
    oceanGradient.addColorStop(0.6, '#083050');
    oceanGradient.addColorStop(0.8, '#0a3654');
    oceanGradient.addColorStop(1, '#0d2847');
    ctx.fillStyle = oceanGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add ocean depth variation
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = Math.random() * 200 + 50;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, 'rgba(10, 50, 80, 0.3)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Land colors with depth
    const drawContinent = (points: [number, number][], baseColor: string, highlightColor: string, shadowColor: string) => {
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
      }
      ctx.closePath();
      
      // Base fill
      ctx.fillStyle = baseColor;
      ctx.fill();
      
      // Add depth gradient
      const bounds = points.reduce((acc, [x, y]) => ({
        minX: Math.min(acc.minX, x),
        maxX: Math.max(acc.maxX, x),
        minY: Math.min(acc.minY, y),
        maxY: Math.max(acc.maxY, y)
      }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
      
      const depthGradient = ctx.createLinearGradient(bounds.minX, bounds.minY, bounds.maxX, bounds.maxY);
      depthGradient.addColorStop(0, highlightColor);
      depthGradient.addColorStop(0.5, baseColor);
      depthGradient.addColorStop(1, shadowColor);
      ctx.fillStyle = depthGradient;
      ctx.globalAlpha = 0.6;
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    // Africa (emphasized - larger and more detailed) - centered at x: 2350
    const africaPoints: [number, number][] = [
      [2200, 700], [2250, 650], [2350, 580], [2500, 600], [2600, 650],
      [2650, 750], [2700, 900], [2680, 1050], [2600, 1200], [2450, 1350],
      [2350, 1400], [2250, 1350], [2150, 1200], [2100, 1000], [2120, 850],
    ];
    drawContinent(africaPoints, '#1a4a32', '#2d6b48', '#0d2a1a');
    
    // Sahara Desert
    ctx.beginPath();
    ctx.ellipse(2400, 700, 280, 120, 0.1, 0, Math.PI * 2);
    ctx.fillStyle = '#8b7355';
    ctx.fill();
    const saharaGradient = ctx.createRadialGradient(2400, 700, 0, 2400, 700, 200);
    saharaGradient.addColorStop(0, 'rgba(180, 150, 100, 0.5)');
    saharaGradient.addColorStop(1, 'transparent');
    ctx.fillStyle = saharaGradient;
    ctx.fill();

    // Horn of Africa
    ctx.beginPath();
    ctx.moveTo(2700, 850);
    ctx.lineTo(2850, 900);
    ctx.lineTo(2800, 980);
    ctx.lineTo(2700, 950);
    ctx.closePath();
    ctx.fillStyle = '#1a4a32';
    ctx.fill();

    // Madagascar
    ctx.beginPath();
    ctx.ellipse(2850, 1150, 40, 100, 0.1, 0, Math.PI * 2);
    ctx.fillStyle = '#2d5a3a';
    ctx.fill();

    // Europe
    const europePoints: [number, number][] = [
      [2050, 350], [2150, 320], [2300, 350], [2400, 380], [2450, 450],
      [2400, 520], [2300, 550], [2150, 530], [2050, 480], [2000, 400],
    ];
    drawContinent(europePoints, '#2d5a3a', '#3d7a4a', '#1d3a2a');

    // Scandinavia
    ctx.beginPath();
    ctx.ellipse(2200, 280, 100, 80, 0.3, 0, Math.PI * 2);
    ctx.fillStyle = '#2d5a3a';
    ctx.fill();

    // UK/Ireland
    ctx.beginPath();
    ctx.ellipse(2000, 400, 40, 60, 0.1, 0, Math.PI * 2);
    ctx.fillStyle = '#2d5a3a';
    ctx.fill();

    // Asia
    const asiaPoints: [number, number][] = [
      [2500, 300], [2700, 280], [3000, 350], [3400, 400], [3600, 500],
      [3700, 650], [3600, 800], [3400, 850], [3000, 800], [2700, 700],
      [2600, 550], [2500, 450],
    ];
    drawContinent(asiaPoints, '#2d5a3a', '#3d6a4a', '#1d3a2a');

    // India
    ctx.beginPath();
    ctx.moveTo(2900, 700);
    ctx.lineTo(3000, 650);
    ctx.lineTo(3050, 800);
    ctx.lineTo(3000, 950);
    ctx.lineTo(2900, 900);
    ctx.closePath();
    ctx.fillStyle = '#2d5a3a';
    ctx.fill();

    // North America
    const naPoints: [number, number][] = [
      [600, 400], [800, 350], [1100, 400], [1200, 500], [1150, 650],
      [1000, 750], [800, 800], [600, 750], [500, 600], [500, 500],
    ];
    drawContinent(naPoints, '#2d5a3a', '#3d6a4a', '#1d3a2a');

    // Alaska
    ctx.beginPath();
    ctx.ellipse(350, 350, 100, 80, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#2d5a3a';
    ctx.fill();

    // Mexico/Central America
    ctx.beginPath();
    ctx.moveTo(650, 780);
    ctx.lineTo(750, 750);
    ctx.lineTo(800, 850);
    ctx.lineTo(700, 950);
    ctx.lineTo(600, 900);
    ctx.closePath();
    ctx.fillStyle = '#2d5a3a';
    ctx.fill();

    // Greenland
    ctx.beginPath();
    ctx.ellipse(1250, 220, 120, 150, 0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#e8f4f8';
    ctx.fill();

    // South America
    const saPoints: [number, number][] = [
      [900, 950], [1000, 900], [1100, 950], [1150, 1100], [1100, 1350],
      [1000, 1500], [900, 1550], [800, 1450], [750, 1250], [800, 1050],
    ];
    drawContinent(saPoints, '#1a4a32', '#2d6b48', '#0d2a1a');

    // Amazon (darker green)
    ctx.beginPath();
    ctx.ellipse(950, 1100, 100, 80, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#0d3a22';
    ctx.fill();

    // Australia
    ctx.beginPath();
    ctx.ellipse(3500, 1200, 180, 140, 0.1, 0, Math.PI * 2);
    ctx.fillStyle = '#8b6b45';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(3550, 1280, 60, 50, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#2d5a3a';
    ctx.fill();

    // New Zealand
    ctx.beginPath();
    ctx.ellipse(3850, 1400, 30, 60, 0.3, 0, Math.PI * 2);
    ctx.fillStyle = '#2d5a3a';
    ctx.fill();

    // Antarctica
    ctx.beginPath();
    ctx.ellipse(2048, 1950, 800, 120, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#e8f4f8';
    ctx.fill();

    // Arctic ice
    ctx.beginPath();
    ctx.ellipse(2048, 80, 700, 100, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#e8f4f8';
    ctx.globalAlpha = 0.7;
    ctx.fill();
    ctx.globalAlpha = 1;

    // Add texture noise for realism
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 8;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imageData, 0, 0);

    const earthTexture = new THREE.CanvasTexture(canvas);
    earthTexture.wrapS = THREE.RepeatWrapping;
    earthTexture.wrapT = THREE.ClampToEdgeWrapping;
    earthTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // Create bump map for depth
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = 2048;
    bumpCanvas.height = 1024;
    const bumpCtx = bumpCanvas.getContext('2d')!;
    bumpCtx.drawImage(canvas, 0, 0, 2048, 1024);
    const bumpData = bumpCtx.getImageData(0, 0, 2048, 1024);
    for (let i = 0; i < bumpData.data.length; i += 4) {
      const avg = (bumpData.data[i] + bumpData.data[i + 1] + bumpData.data[i + 2]) / 3;
      bumpData.data[i] = avg;
      bumpData.data[i + 1] = avg;
      bumpData.data[i + 2] = avg;
    }
    bumpCtx.putImageData(bumpData, 0, 0);
    const bumpTexture = new THREE.CanvasTexture(bumpCanvas);

    // Globe geometry with high detail
    const globeGeometry = new THREE.SphereGeometry(1, 128, 128);

    // Photorealistic material
    const globeMaterial = new THREE.MeshStandardMaterial({
      map: earthTexture,
      bumpMap: bumpTexture,
      bumpScale: 0.03,
      roughness: 0.8,
      metalness: 0.1,
    });

    const globe = new THREE.Mesh(globeGeometry, globeMaterial);
    globe.castShadow = true;
    globe.receiveShadow = true;
    globeGroup.add(globe);

    // Thin atmosphere layer
    const atmosphereGeometry = new THREE.SphereGeometry(1.015, 64, 64);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
          vec3 atmosphereColor = mix(vec3(0.3, 0.6, 1.0), vec3(0.1, 0.2, 0.5), intensity);
          gl_FragColor = vec4(atmosphereColor, intensity * 0.6);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    globeGroup.add(atmosphere);

    // Create warm light markers
    const markerGroup = new THREE.Group();
    globeGroup.add(markerGroup);

    impactLocations.forEach((loc) => {
      const pos = latLngToVector3(loc.lat, loc.lng, 1.01);
      
      // Warm glowing point
      const markerGeometry = new THREE.SphereGeometry(loc.isHQ ? 0.025 : 0.015, 16, 16);
      const markerMaterial = new THREE.MeshBasicMaterial({
        color: loc.isHQ ? 0xffd700 : 0xffa500,
        transparent: true,
        opacity: 0.9,
      });
      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      marker.position.copy(pos);
      markerGroup.add(marker);

      // Glow effect
      const glowGeometry = new THREE.SphereGeometry(loc.isHQ ? 0.04 : 0.025, 16, 16);
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: loc.isHQ ? 0xffd700 : 0xffa500,
        transparent: true,
        opacity: 0.3,
      });
      const glow = new THREE.Mesh(glowGeometry, glowMaterial);
      glow.position.copy(pos);
      markerGroup.add(glow);
    });

    // Create subtle connection lines from Ghana (HQ) to other locations
    const ghanaPos = latLngToVector3(5.6, -0.2, 1.005);
    const connectionMaterial = new THREE.LineBasicMaterial({
      color: 0xd4a853,
      transparent: true,
      opacity: 0.25,
      linewidth: 1,
    });

    impactLocations.forEach((loc) => {
      if (!loc.isHQ) {
        const targetPos = latLngToVector3(loc.lat, loc.lng, 1.005);
        const curveGeometry = createCurvedLine(ghanaPos, targetPos, 1);
        const line = new THREE.Line(curveGeometry, connectionMaterial);
        markerGroup.add(line);
      }
    });

    // Lighting for depth and realism
    const ambientLight = new THREE.AmbientLight(0x404050, 0.4);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.0);
    sunLight.position.set(5, 3, 4);
    sunLight.castShadow = true;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x4488ff, 0.5);
    rimLight.position.set(-3, 2, -5);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xffaa66, 0.3, 10);
    warmFill.position.set(2, -1, 3);
    scene.add(warmFill);

    // Initial rotation to center Africa
    globeGroup.rotation.y = -0.8;
    globeGroup.rotation.x = 0.15;

    // Animation with pulsing markers
    let time = 0;
    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate);
      time += 0.01;

      // Slow rotation
      if (globeGroupRef.current) {
        globeGroupRef.current.rotation.y += 0.0008;
      }

      // Pulse markers
      markerGroup.children.forEach((child, index) => {
        if (child instanceof THREE.Mesh && child.geometry.type === 'SphereGeometry') {
          const scale = 1 + Math.sin(time * 2 + index * 0.5) * 0.15;
          child.scale.setScalar(scale);
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameIdRef.current);
      
      if (rendererRef.current && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
      
      globeGeometry.dispose();
      globeMaterial.dispose();
      atmosphereGeometry.dispose();
      atmosphereMaterial.dispose();
      earthTexture.dispose();
      bumpTexture.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full"
      style={{ minHeight: '450px' }}
    />
  );
};

export default PhotorealisticGlobe;
