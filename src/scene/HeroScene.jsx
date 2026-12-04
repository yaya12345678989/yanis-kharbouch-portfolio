import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Institutional documentary camera choreography for Yanis's 16:9 trading-floor portrait.
 * `panX` shifts camera target right (+) so Yanis frames cleanly on the LEFT half
 * while the right-hand frosted glass rail presents his Résumé timeline.
 */
const STAGE_PRESETS = {
  hero: { zoom: 1.04, panX: 0.0, panY: 0.01 },
  'point-prepa': { zoom: 1.12, panX: 0.14, panY: 0.03 },
  'point-ece': { zoom: 1.16, panX: 0.17, panY: 0.04 },
  'point-bpce': { zoom: 1.2, panX: 0.19, panY: 0.04 },
  'point-bnp': { zoom: 1.24, panX: 0.2, panY: 0.05 },
  'point-qrt': { zoom: 1.18, panX: 0.16, panY: 0.02 },
  works: { zoom: 1.06, panX: 0.04, panY: 0.0 },
};

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uMap;
  uniform vec2 uViewport;
  uniform float uImgAspect;
  uniform vec2 uPointer;
  uniform float uZoom;
  uniform vec2 uPan;
  uniform float uBreath;

  // Soft foreground-vs-trading-floor depth separation map for Yanis's 16:9 portrait
  float subjectDepth(vec2 uv) {
    // Head oval centered at (0.50, 0.64)
    vec2 hd = (uv - vec2(0.50, 0.64)) / vec2(0.115, 0.255);
    float head = smoothstep(1.15, 0.15, dot(hd, hd));

    // Neck & tailored suit shoulders spanning lower torso
    vec2 sh = (uv - vec2(0.50, 0.06)) / vec2(0.285, 0.36);
    float torso = smoothstep(1.15, 0.22, dot(sh, sh));

    return clamp(max(head, torso * 0.92), 0.0, 1.0);
  }

  void main() {
    float vpAspect = uViewport.x / max(uViewport.y, 1.0);

    // Cover-fit UV calculation (fills 100% of any desktop/mobile viewport with zero seams)
    vec2 scale = vec2(1.0);
    if (vpAspect > uImgAspect) {
      scale.y = uImgAspect / vpAspect;
    } else {
      scale.x = vpAspect / uImgAspect;
    }

    // Apply cinematic zoom, scroll pan, and subtle breathing
    vec2 centered = (vUv - 0.5) * scale / uZoom;
    vec2 baseUv = centered + 0.5 + uPan + vec2(0.0, uBreath);

    // Subtle 2.5D depth parallax separating Yanis cleanly from the trading floor bokeh
    float depth = subjectDepth(clamp(baseUv, 0.0, 1.0));
    vec2 parallax = uPointer * (depth - 0.32) * vec2(-0.015, -0.009);
    vec2 sampleUv = clamp(baseUv + parallax, vec2(0.002), vec2(0.998));

    vec4 texColor = texture2D(uMap, sampleUv);

    // Subtle institutional dark-editorial edge vignette & lower chest readability gradient
    float distCenter = length((vUv - vec2(0.5, 0.48)) * vec2(1.1, 1.0));
    float vig = 1.0 - smoothstep(0.45, 1.05, distCenter) * 0.28;
    texColor.rgb *= vig;

    // Gentle subtle warm champagne-gold rim sheen responding softly to cursor
    float rimZone = smoothstep(0.15, 0.55, depth) * (1.0 - smoothstep(0.65, 0.96, depth));
    float rimDir = clamp(dot(normalize(sampleUv - vec2(0.5, 0.55)), normalize(uPointer + vec2(0.25, 0.45))), 0.0, 1.0);
    texColor.rgb += vec3(1.0, 0.85, 0.68) * rimZone * rimDir * 0.025;

    gl_FragColor = vec4(texColor.rgb, 1.0);
    #include <colorspace_fragment>
  }
`;

export default function HeroScene({ activeStage = 'hero', onReady }) {
  const containerRef = useRef(null);
  const stageRef = useRef(activeStage);

  useEffect(() => {
    stageRef.current = activeStage;
  }, [activeStage]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor('#0a0e16', 1);
    container.appendChild(renderer.domElement);

    const uniforms = {
      uMap: { value: null },
      uViewport: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uImgAspect: { value: 16 / 9 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uZoom: { value: STAGE_PRESETS.hero.zoom },
      uPan: { value: new THREE.Vector2(0, 0) },
      uBreath: { value: 0 },
    };

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const quadMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    });
    const quad = new THREE.Mesh(quadGeo, quadMat);
    scene.add(quad);

    let textureRef = null;
    const loader = new THREE.TextureLoader();
    loader.load(
      './avatar/yanis-cib.jpg',
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        if (tex.image?.width && tex.image?.height) {
          uniforms.uImgAspect.value = tex.image.width / tex.image.height;
        }
        textureRef = tex;
        uniforms.uMap.value = tex;
        onReady?.();
      },
      undefined,
      () => {
        onReady?.();
      }
    );

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let currentZoom = STAGE_PRESETS.hero.zoom;
    let currentPanX = 0;
    let currentPanY = 0;

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uViewport.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 6.0);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 6.0);
      uniforms.uPointer.value.set(pointer.x, pointer.y);

      const isMobile = window.innerWidth <= 640;
      const preset = STAGE_PRESETS[stageRef.current] || STAGE_PRESETS.hero;

      const targetZoom = isMobile ? (stageRef.current === 'hero' ? 1.02 : 1.08) : preset.zoom;
      const targetPanX = isMobile ? 0.0 : preset.panX;
      const targetPanY = isMobile ? -0.02 : preset.panY;

      const lerp = Math.min(1, dt * 3.2);
      currentZoom += (targetZoom - currentZoom) * lerp;
      currentPanX += (targetPanX - currentPanX) * lerp;
      currentPanY += (targetPanY - currentPanY) * lerp;

      uniforms.uZoom.value = currentZoom;
      uniforms.uPan.value.set(currentPanX, currentPanY);
      uniforms.uBreath.value = Math.sin(elapsed * 1.1) * 0.0025;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      quadGeo.dispose();
      quadMat.dispose();
      textureRef?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onReady]);

  return <div className="scene-bg" ref={containerRef} aria-hidden="true" />;
}
