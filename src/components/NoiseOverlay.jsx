import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function NoiseOverlay() {
  const hostRef = useRef(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return undefined;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    };

    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uRes;

        float hash(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        void main() {
          vec2 px = vUv * uRes;
          // Subtle diagonal paper weave + organic analog grain
          float diag = sin((px.x + px.y) * 0.55) * 0.035;
          float grain = (hash(floor(px * 0.85) + floor(uTime * 12.0)) - 0.5) * 0.16;
          float v = clamp(0.92 + diag + grain, 0.72, 1.0);
          gl_FragColor = vec4(vec3(v), 1.0);
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    let rafId = 0;
    let last = 0;
    const renderLoop = (now) => {
      rafId = requestAnimationFrame(renderLoop);
      // 18fps subtle cinema grain cadence to keep CPU/GPU light
      if (now - last < 55) return;
      last = now;
      uniforms.uTime.value = now * 0.001;
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(renderLoop);

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uRes.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="noise-overlay" data-three-noise-overlay="noise-v1" ref={hostRef} aria-hidden="true" />;
}
