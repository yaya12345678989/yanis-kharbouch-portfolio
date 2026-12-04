import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Scroll camera framing presets for Yanis's 16:9 3D clay-sculpted executive bust.
 * On pointer move, the head & shoulders stay 100% STILL — ONLY the eyes follow
 * the cursor (matching about.senbuzy.com).
 */
const STAGE_PRESETS = {
  hero: { zoom: 1.03, panX: 0.0, panY: 0.005 },
  'point-prepa': { zoom: 1.12, panX: 0.14, panY: 0.03 },
  'point-ece': { zoom: 1.16, panX: 0.17, panY: 0.04 },
  'point-bpce': { zoom: 1.2, panX: 0.19, panY: 0.04 },
  'point-bnp': { zoom: 1.24, panX: 0.2, panY: 0.05 },
  'point-mandify': { zoom: 1.2, panX: 0.18, panY: 0.03 },
  'point-qrt': { zoom: 1.18, panX: 0.16, panY: 0.02 },
  works: { zoom: 1.05, panX: 0.04, panY: 0.0 },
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
  uniform float uBlink;

  // Tight almond aperture strictly inside each eye opening (zero eyelid smudging)
  float eyeAperture(vec2 uv, vec2 center) {
    vec2 d = (uv - center) / vec2(0.0175, 0.0115);
    return smoothstep(1.0, 0.28, dot(d, d));
  }

  void main() {
    float vpAspect = uViewport.x / max(uViewport.y, 1.0);

    // Full-bleed cover fit across desktop & mobile
    vec2 scale = vec2(1.0);
    if (vpAspect > uImgAspect) {
      scale.y = uImgAspect / vpAspect;
    } else {
      scale.x = vpAspect / uImgAspect;
    }

    // Head & body stay 100% ROCK-STEADY STILL on mouse move (only scroll changes framing)
    vec2 uv = (vUv - 0.5) * scale / uZoom + 0.5 + uPan;
    uv = clamp(uv, vec2(0.002), vec2(0.998));

    // ONLY the eyes follow the cursor (calibrated to cib_clay_bust_portrait_v4 eye centers)
    vec2 leftEye = vec2(0.448, 0.610);
    vec2 rightEye = vec2(0.552, 0.610);
    float maskL = eyeAperture(uv, leftEye);
    float maskR = eyeAperture(uv, rightEye);
    float eyeMask = clamp(maskL + maskR, 0.0, 1.0);

    vec2 gazeShift = -uPointer * vec2(0.0068, 0.0044) * eyeMask;
    vec2 sampleUv = clamp(uv + gazeShift, vec2(0.002), vec2(0.998));

    vec4 texColor = texture2D(uMap, sampleUv);

    // Natural top-down eyelid blink curtain (never washes out the iris when open)
    if (uBlink > 0.02 && eyeMask > 0.05) {
      float lidY = 0.622 - uBlink * 0.025;
      float lidDrop = smoothstep(lidY - 0.003, lidY + 0.003, uv.y) * eyeMask;
      vec3 lidSkin = vec3(0.46, 0.25, 0.16);
      texColor.rgb = mix(texColor.rgb, lidSkin, lidDrop * 0.92);
    }

    // Subtle institutional edge vignette
    float distCenter = length((vUv - vec2(0.5, 0.48)) * vec2(1.08, 1.0));
    float vig = 1.0 - smoothstep(0.46, 1.06, distCenter) * 0.26;
    texColor.rgb *= vig;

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
      uBlink: { value: 0 },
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
    let nextBlink = 3.2;
    let blinkProgress = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smooth eye gaze tracking toward cursor
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 8.5);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 8.5);
      uniforms.uPointer.value.set(pointer.x, pointer.y);

      if (elapsed > nextBlink) {
        blinkProgress = 1;
        nextBlink = elapsed + 3.8 + Math.random() * 3.4;
      }
      if (blinkProgress > 0) {
        blinkProgress = Math.max(0, blinkProgress - dt * 9.0);
      }
      uniforms.uBlink.value = Math.sin(blinkProgress * Math.PI);

      const isMobile = window.innerWidth <= 640;
      const preset = STAGE_PRESETS[stageRef.current] || STAGE_PRESETS.hero;

      const targetZoom = isMobile ? (stageRef.current === 'hero' ? 1.02 : 1.08) : preset.zoom;
      const targetPanX = isMobile ? 0.0 : preset.panX;
      const targetPanY = isMobile ? -0.07 : preset.panY;

      const lerp = Math.min(1, dt * 3.4);
      currentZoom += (targetZoom - currentZoom) * lerp;
      currentPanX += (targetPanX - currentPanX) * lerp;
      currentPanY += (targetPanY - currentPanY) * lerp;

      uniforms.uZoom.value = currentZoom;
      uniforms.uPan.value.set(currentPanX, currentPanY);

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
