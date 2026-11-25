import * as THREE from 'three';

function createGlowTexture(): THREE.CanvasTexture | null {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.85)');
  grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.18)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export function initHeroScene(): void {
  const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
  const container = document.getElementById('hero-section');
  if (!canvas || !container) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  const group = new THREE.Group();
  scene.add(group);

  const isMobile = window.innerWidth < 768;
  const nodeCount = isMobile ? 38 : 64;
  const spreadX = isMobile ? 8 : 13.5;
  const spreadY = isMobile ? 6.5 : 7.5;
  const spreadZ = 5.5;
  const maxLinkDist = isMobile ? 2.9 : 3.2;

  const positions = new Float32Array(nodeCount * 3);
  const velocities = new Float32Array(nodeCount * 3);
  const colors = new Float32Array(nodeCount * 3);

  const colorCatalyst = new THREE.Color('#ed1939');
  const colorSpark = new THREE.Color('#ff546e');
  const colorLigand = new THREE.Color('#8ea2d6');

  for (let i = 0; i < nodeCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * spreadX;
    positions[i3 + 1] = (Math.random() - 0.5) * spreadY;
    positions[i3 + 2] = (Math.random() - 0.5) * spreadZ;

    velocities[i3] = (Math.random() - 0.5) * 0.008;
    velocities[i3 + 1] = (Math.random() - 0.5) * 0.007;
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.006;

    const r = Math.random();
    const col = r < 0.28 ? colorCatalyst : r < 0.4 ? colorSpark : colorLigand;
    colors[i3] = col.r;
    colors[i3 + 1] = col.g;
    colors[i3 + 2] = col.b;
  }

  const pointGeo = new THREE.BufferGeometry();
  pointGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pointGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const glowTexture = createGlowTexture();
  const pointMat = new THREE.PointsMaterial({
    size: isMobile ? 0.34 : 0.4,
    map: glowTexture ?? undefined,
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(pointGeo, pointMat);
  group.add(points);

  const maxSegments = (nodeCount * (nodeCount - 1)) / 2;
  const linePositions = new Float32Array(maxSegments * 6);
  const lineColors = new Float32Array(maxSegments * 6);
  const lineGeo = new THREE.BufferGeometry();
  const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
  const lineColAttr = new THREE.BufferAttribute(lineColors, 3);
  linePosAttr.setUsage(THREE.DynamicDrawUsage);
  lineColAttr.setUsage(THREE.DynamicDrawUsage);
  lineGeo.setAttribute('position', linePosAttr);
  lineGeo.setAttribute('color', lineColAttr);
  lineGeo.setDrawRange(0, 0);

  const lineMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const lines = new THREE.LineSegments(lineGeo, lineMat);
  group.add(lines);

  const ringGeo = new THREE.TorusGeometry(4.2, 0.015, 8, 96);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xed1939,
    transparent: true,
    opacity: 0.16,
  });
  const ringA = new THREE.Mesh(ringGeo, ringMat);
  ringA.rotation.x = Math.PI * 0.36;
  ringA.rotation.y = Math.PI * 0.18;
  group.add(ringA);

  const ringB = new THREE.Mesh(
    new THREE.TorusGeometry(5.6, 0.012, 8, 96),
    new THREE.MeshBasicMaterial({
      color: 0x9ba5bd,
      transparent: true,
      opacity: 0.11,
    }),
  );
  ringB.rotation.x = -Math.PI * 0.25;
  ringB.rotation.y = -Math.PI * 0.22;
  group.add(ringB);

  let targetPointerX = 0;
  let targetPointerY = 0;
  let pointerX = 0;
  let pointerY = 0;

  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    targetPointerX = Math.max(-1, Math.min(1, nx));
    targetPointerY = Math.max(-1, Math.min(1, ny));
  };
  container.addEventListener('pointermove', onPointerMove, { passive: true });

  const updateSize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };
  updateSize();

  const ro = new ResizeObserver(updateSize);
  ro.observe(container);

  let isVisible = true;
  let rafId = 0;
  const clock = new THREE.Clock();

  const animate = () => {
    if (!isVisible) return;
    rafId = requestAnimationFrame(animate);

    const t = clock.getElapsedTime();
    pointerX += (targetPointerX - pointerX) * 0.045;
    pointerY += (targetPointerY - pointerY) * 0.045;

    group.rotation.y = t * 0.045 + pointerX * 0.24;
    group.rotation.x = Math.sin(t * 0.2) * 0.06 - pointerY * 0.14;
    ringA.rotation.z = t * 0.06;
    ringB.rotation.z = -t * 0.04;

    const halfX = spreadX * 0.52;
    const halfY = spreadY * 0.52;
    const halfZ = spreadZ * 0.52;

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      positions[i3] += velocities[i3];
      positions[i3 + 1] += velocities[i3 + 1];
      positions[i3 + 2] += velocities[i3 + 2];

      if (positions[i3] > halfX || positions[i3] < -halfX) velocities[i3] *= -1;
      if (positions[i3 + 1] > halfY || positions[i3 + 1] < -halfY) velocities[i3 + 1] *= -1;
      if (positions[i3 + 2] > halfZ || positions[i3 + 2] < -halfZ) velocities[i3 + 2] *= -1;
    }
    pointGeo.attributes.position.needsUpdate = true;

    let vertexCursor = 0;
    const maxDistSq = maxLinkDist * maxLinkDist;

    for (let i = 0; i < nodeCount; i++) {
      const ix = positions[i * 3];
      const iy = positions[i * 3 + 1];
      const iz = positions[i * 3 + 2];

      for (let j = i + 1; j < nodeCount; j++) {
        const jx = positions[j * 3];
        const jy = positions[j * 3 + 1];
        const jz = positions[j * 3 + 2];
        const dx = ix - jx;
        const dy = iy - jy;
        const dz = iz - jz;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDistSq) {
          const alpha = 1 - Math.sqrt(distSq) / maxLinkDist;
          const idx = vertexCursor * 3;
          linePositions[idx] = ix;
          linePositions[idx + 1] = iy;
          linePositions[idx + 2] = iz;
          linePositions[idx + 3] = jx;
          linePositions[idx + 4] = jy;
          linePositions[idx + 5] = jz;

          lineColors[idx] = colors[i * 3] * alpha;
          lineColors[idx + 1] = colors[i * 3 + 1] * alpha;
          lineColors[idx + 2] = colors[i * 3 + 2] * alpha;
          lineColors[idx + 3] = colors[j * 3] * alpha;
          lineColors[idx + 4] = colors[j * 3 + 1] * alpha;
          lineColors[idx + 5] = colors[j * 3 + 2] * alpha;

          vertexCursor += 2;
        }
      }
    }

    linePosAttr.needsUpdate = true;
    lineColAttr.needsUpdate = true;
    lineGeo.setDrawRange(0, vertexCursor);

    renderer.render(scene, camera);
  };

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      const nowVisible = entry.isIntersecting;
      if (nowVisible && !isVisible) {
        isVisible = true;
        clock.start();
        animate();
      } else if (!nowVisible && isVisible) {
        isVisible = false;
        cancelAnimationFrame(rafId);
      }
    },
    { threshold: 0.02 },
  );
  io.observe(container);

  animate();
}
