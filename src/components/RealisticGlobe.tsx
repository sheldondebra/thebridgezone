import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const RealisticGlobe: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const globeRef = useRef<THREE.Mesh | null>(null);
  const frameIdRef = useRef<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 2.5;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create starfield background
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.02,
      transparent: true,
    });

    const starsVertices = [];
    for (let i = 0; i < 2000; i++) {
      const x = (Math.random() - 0.5) * 100;
      const y = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 100;
      starsVertices.push(x, y, z);
    }
    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // Globe geometry
    const globeGeometry = new THREE.SphereGeometry(1, 64, 64);

    // Load textures from NASA's public domain textures
    const textureLoader = new THREE.TextureLoader();
    
    // Use a procedural Earth texture as fallback and main approach
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;
    
    // Ocean base
    const oceanGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    oceanGradient.addColorStop(0, '#1a4a6e');
    oceanGradient.addColorStop(0.3, '#0d3d5c');
    oceanGradient.addColorStop(0.5, '#0a3654');
    oceanGradient.addColorStop(0.7, '#0d3d5c');
    oceanGradient.addColorStop(1, '#1a4a6e');
    ctx.fillStyle = oceanGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Continent colors
    const landColor = '#2d5a3a';
    const desertColor = '#8b7355';
    const iceColor = '#e8f0f0';

    // Africa
    ctx.fillStyle = landColor;
    ctx.beginPath();
    ctx.ellipse(1180, 480, 180, 240, 0, 0, Math.PI * 2);
    ctx.fill();
    // Sahara Desert
    ctx.fillStyle = desertColor;
    ctx.beginPath();
    ctx.ellipse(1180, 380, 160, 80, 0, 0, Math.PI * 2);
    ctx.fill();
    // Horn of Africa
    ctx.fillStyle = landColor;
    ctx.beginPath();
    ctx.ellipse(1320, 460, 60, 80, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Europe
    ctx.fillStyle = landColor;
    ctx.beginPath();
    ctx.ellipse(1100, 280, 150, 80, 0, 0, Math.PI * 2);
    ctx.fill();
    // Scandinavia
    ctx.beginPath();
    ctx.ellipse(1120, 200, 60, 60, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Asia
    ctx.fillStyle = landColor;
    ctx.beginPath();
    ctx.ellipse(1450, 320, 280, 180, 0, 0, Math.PI * 2);
    ctx.fill();
    // Siberia/Russia
    ctx.beginPath();
    ctx.ellipse(1500, 180, 300, 100, 0, 0, Math.PI * 2);
    ctx.fill();
    // India
    ctx.beginPath();
    ctx.ellipse(1420, 460, 80, 100, 0, 0, Math.PI * 2);
    ctx.fill();
    // Southeast Asia
    ctx.beginPath();
    ctx.ellipse(1580, 500, 100, 80, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // North America
    ctx.fillStyle = landColor;
    ctx.beginPath();
    ctx.ellipse(400, 280, 200, 180, -0.1, 0, Math.PI * 2);
    ctx.fill();
    // Alaska
    ctx.beginPath();
    ctx.ellipse(200, 180, 80, 60, -0.3, 0, Math.PI * 2);
    ctx.fill();
    // Mexico/Central America
    ctx.beginPath();
    ctx.ellipse(350, 460, 80, 60, 0.3, 0, Math.PI * 2);
    ctx.fill();
    // Greenland
    ctx.fillStyle = iceColor;
    ctx.beginPath();
    ctx.ellipse(620, 140, 80, 100, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // South America
    ctx.fillStyle = landColor;
    ctx.beginPath();
    ctx.ellipse(500, 620, 100, 180, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Amazon
    ctx.fillStyle = '#1f4a2a';
    ctx.beginPath();
    ctx.ellipse(510, 560, 80, 60, 0, 0, Math.PI * 2);
    ctx.fill();

    // Australia
    ctx.fillStyle = desertColor;
    ctx.beginPath();
    ctx.ellipse(1700, 650, 100, 80, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = landColor;
    ctx.beginPath();
    ctx.ellipse(1720, 700, 40, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Antarctica
    ctx.fillStyle = iceColor;
    ctx.beginPath();
    ctx.ellipse(1024, 980, 500, 80, 0, 0, Math.PI * 2);
    ctx.fill();

    // Arctic
    ctx.fillStyle = iceColor;
    ctx.beginPath();
    ctx.ellipse(1024, 40, 400, 50, 0, 0, Math.PI * 2);
    ctx.fill();

    // Add some texture/noise for realism
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 15;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imageData, 0, 0);

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;

    // Globe material with realistic lighting
    const globeMaterial = new THREE.MeshPhongMaterial({
      map: texture,
      bumpScale: 0.05,
      specular: new THREE.Color(0x333333),
      shininess: 5,
    });

    const globe = new THREE.Mesh(globeGeometry, globeMaterial);
    scene.add(globe);
    globeRef.current = globe;

    // Atmosphere glow
    const atmosphereGeometry = new THREE.SphereGeometry(1.02, 64, 64);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
          gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    scene.add(atmosphere);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    // Subtle fill light
    const fillLight = new THREE.DirectionalLight(0x4466ff, 0.3);
    fillLight.position.set(-5, -3, -5);
    scene.add(fillLight);

    // Set initial rotation to show Africa and Americas
    globe.rotation.y = -0.5;

    // Animation
    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate);

      // Slow rotation
      if (globeRef.current) {
        globeRef.current.rotation.y += 0.001;
      }

      // Subtle star twinkle
      stars.rotation.y += 0.0001;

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
      starsGeometry.dispose();
      starsMaterial.dispose();
      texture.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full"
      style={{ minHeight: '400px' }}
    />
  );
};

export default RealisticGlobe;
