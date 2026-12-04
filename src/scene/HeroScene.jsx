import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Choreographed camera framing for Yanis's 16:9 3D clay-sculpted executive bust
 * against the stylized European CIB trading floor.
 */
const STAGE_PRESETS = {
  hero: { zoom: 1.03, panX: 0.0, panY: 0.005 },
  'point-prepa': { zoom: 1.12, panX: 0.14, panY: 0.03 },
  'point-ece': { zoom: 1.16, panX: 0.17, panY: 0.04 },
  'point-bpce': { zoom: 1.2, panX: 0.19, panY: 0.04 },
  'point-bnp': { zoom: 1.24, panX: 0.2, panY: 0.05 },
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
  uniform float uBreath;
  uniform float uBlink;

  // Sculpted 3D bust vs trading-floor depth relief map for cib_clay_bust_portrait_v3
  float subjectDepth(vec2 uv) {
    // Head dome centered at (0.50, 0.61)
    vec2 hd = (uv - vec2(0.50, 0.61)) / vec2(0.125, 0.275);
    float head = smoothstep(1.12, 0.12, dot(hd, hd));

    // Nose protrusion centered at (0.50, 0.54)
    vec2 ns = (uv - vec2(0.50, 0.54)) / vec2(0.036, 0.085);
    float nose = exp(-dot(ns, ns) * 1.4) * 0.25;

    // Tailored suit shoulders spanning lower torso
    vec2 sh = (uv - vec2(0.50, 0.04)) / vec2(0.285, 0.34);
    float torso = smoothstep(1.14, 0.2, dot(sh, sh));

    return clamp(max(head + nose, torso * 0.9), 0.0, 1.0);
  }

  void main() {
    float vpAspect = uViewport.x / max(uViewport.y, 1.0);

    // Seamless full-bleed cover fit across desktop & mobile
    vec2 scale = vec2(1.0);
    if (vpAspect > uImgAspect) {
      scale.y = uImgAspect / vpAspect;
    } else {
      scale.x = vpAspect / uImgAspect;
    }

    vec2 centered = (vUv - 0.5) * scale / uZoom;
    vec2 baseUv = centered + 0.5 + uPan + vec2(0.0, uBreath);

    // 2.5D sculptural depth parallax separating clay bust from trading-floor bokeh
    float depth = subjectDepth(clamp(baseUv, 0.0, 1.0));
    vec2 parallax = uPointer * (depth - 0.3) * vec2(-0.017, -0.01);
    vec2 uv = clamp(baseUv + parallax, vec2(0.002), vec2(0.998));

    // Subtle living eye-gaze tracking calibrated to the 3D clay bust's two pupils
    vec2 leftEye = vec2(0.448, 0.610);
    vec2 rightEye = vec2(0.552, 0.610);
    float maskL = exp(-dot((uv - leftEye) / vec2(0.015, 0.017), (uv - leftEye) / vec2(0.015, 0.017)) * 1.9);
    float maskR = exp(-dot((uv - rightEye) / vec2(0.015, 0.017), (uv - rightEye) / vec2(0.015, 0.017)) * 1.9);
    float eyeMask = clamp(maskL + maskR, 0.0, 1.0);

    vec2 gazeShift = -uPointer * vec2(0.0055, 0.0055) * eyeMask;
    vec2 sampleUv = clamp(uv + gazeShift, vec2(0.002), vec2(0.998));

    vec4 texColor = texture2D(uMap, sampleUv);

    // Subtle natural blink across the sculpted eyelids
    if (uBlink > 0.01 && eyeMask > 0.14) {
      vec3 lidTone = vec3(0.50, 0.27, 0.17);
      texColor.rgb = mix(texColor.rgb, lidTone, eyeMask * uBlink * 0.85);
    }

    // Subtle edge vignette
    float distCenter = length((vUv - vec2(0.5, 0.48)) * vec2(1.08, 1.0));
    float vig = 1.0 - smoothstep(0.46, 1.06, distCenter) * 0.26;
    texColor.rgb *= vig;

    // Dynamic warm champagne-gold rim sheen responding softly to cursor
    float rimZone = smoothstep(0.16, 0.56, depth) * (1.0 - smoothstep(0.66, 0.96, depth));
    float rimDir = clamp(dot(normalize(sampleUv - vec2(0.5, 0.55)), normalize(uPointer + vec2(0.25, 0.45))), 0.0, 1.0);
    texColor.rgb += vec3(1.0, 0.85, 0.68) * rimZone * rimDir * 0.028;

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
    let nextBlink = 3.0;
    let blinkProgress = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 6.0);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 6.0);
      uniforms.uPointer.value.set(pointer.x, pointer.y);

      if (elapsed > nextBlink) {
        blinkProgress = 1;
        nextBlink = elapsed + 3.4 + Math.random() * 3.2;
      }
      if (blinkProgress > 0) {
        blinkProgress = Math.max(0, blinkProgress - dt * 8.0);
      }
      uniforms.uBlink.value = Math.sin(blinkProgress * Math.PI);

      const isMobile = window.innerWidth <= 640;
      const preset = STAGE_PRESETS[stageRef.current] || STAGE_PRESETS.hero;

      const targetZoom = isMobile ? (stageRef.current === 'hero' ? 1.02 : 1.08) : preset.zoom;
      const targetPanX = isMobile ? 0.0 : preset.panX;
      const targetPanY = isMobile ? -0.07 : preset.panY;

      const lerp = Math.min(1, dt * 3.2);
      currentZoom += (targetZoom - currentZoom) * lerp;
      currentPanX += (targetPanX - currentPanX) * lerp;
      currentPanY += (targetPanY - currentPanY) * lerp;

      uniforms.uZoom.value = currentZoom;
      uniforms.uPan.value.set(currentPanX, currentPanY);
      uniforms.uBreath.value = Math.sin(elapsed * 1.15) * 0.0025;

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
