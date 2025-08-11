import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from "ogl";
import { useEffect, useRef } from "react";
import { renderToStaticMarkup } from 'react-dom/server';
// Helper functions (unchanged)
function debounce(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

function lerp(p1, p2, t) {
  return p1 + (p2 - p1) * t;
}

function autoBind(instance) {
  const proto = Object.getPrototypeOf(instance);
  Object.getOwnPropertyNames(proto).forEach((key) => {
    if (key !== "constructor" && typeof instance[key] === "function") {
      instance[key] = instance[key].bind(instance);
    }
  });
}

// --- THE DEFINITIVE FIX ---
// This function is now async. It fetches the local image, converts it to a Base64
// data URL, and embeds it directly into the CSS. This is the most reliable way.
async function imageToDataUrl(url) {
  const response = await fetch(url);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function createServiceCardTexture(gl, service) {
  const IconComponent = service.icon;
  const iconMarkup = renderToStaticMarkup(<IconComponent style={{ width: '28px', height: '28px', color: '#a5b4fc' }} />);
  
  const featuresMarkup = (service.features || []).filter(f => f).map(feature => 
    `<li style="display: flex; align-items: flex-start; margin-bottom: 0.4rem; font-size: 0.75rem; color: #cbd5e1; text-align: left;">
      <span style="width: 5px; height: 5px; background-color: #818cf8; border-radius: 50%; margin-right: 0.6rem; flex-shrink: 0; margin-top: 0.4rem;"></span>
      <span style="flex: 1;">${feature}</span>
    </li>`
  ).join('');

  // Pre-fetch the local image and convert it to a Base64 string
  const imageUrl = await imageToDataUrl(service.backgroundImage);

  // --- COMPLETE CARD REDESIGN TO MATCH TARGET ---
  const cardHtml = `
    <div style="
      background-image: linear-gradient(rgba(23, 27, 46, 0.95), rgba(23, 27, 46, 0.95)), url(${imageUrl});
      background-size: cover;
      background-position: center;
      color: #ffffff;
      padding: 1.75rem 1.5rem;
      border-radius: 1rem;
      width: 250px;
      height: 280px;
      font-family: 'Figtree', sans-serif;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 20px 40px rgba(0,0,0,0.5);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      position: relative;
      overflow: hidden;
    ">
      <!-- Glare overlay -->
      <div style="
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(-30deg, 
          transparent 60%, 
          rgba(255, 255, 255, 0.15) 70%, 
          transparent 100%);
        background-size: 300% 300%;
        background-position: -100% -100%;
        transition: background-position 0.8s ease;
        pointer-events: none;
        z-index: 1;
      " class="card-glare"></div>
      
      <div style="
        width: 56px; height: 56px; display: flex; align-items: center; justify-content: center; 
        background-color: rgba(55, 65, 81, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 0.875rem;
        margin-bottom: 1rem;
        position: relative;
        z-index: 2;
      ">
        ${iconMarkup}
      </div>
      <h3 style="font-size: 1.20rem; font-weight: 700; color: #f9fafb; margin: 0 0 0.75rem 0; position: relative; z-index: 2;">${service.title}</h3>
      <p style="font-size: 0.75rem; line-height: 1.5; color: #d1d5db; margin: 0 0 1rem 0; text-align: center; position: relative; z-index: 2;">${service.description}</p>
      <ul style="list-style: none; padding: 0; margin: 0; width: 100%; text-align: left; position: relative; z-index: 2;">
        ${featuresMarkup}
      </ul>
    </div>
  `;

  const dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="290" height="330">
      <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml">
          ${cardHtml}
        </div>
      </foreignObject>
    </svg>
  `);

  const texture = new Texture(gl, { generateMipmaps: false });
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.onload = () => {
    texture.image = image;
    texture.needsUpdate = true;
  };
  image.src = dataUrl;

  return texture;
}

class Media {
  constructor({
    geometry, gl, service, index, length,
    scene, screen, viewport, bend, borderRadius
  }) {
    autoBind(this);
    this.extra = 0;
    this.geometry = geometry;
    this.gl = gl;
    this.service = service;
    this.index = index;
    this.length = length;
    this.scene = scene;
    this.screen = screen;
    this.viewport = viewport;
    this.bend = bend;
    this.borderRadius = borderRadius;
    
    // Initialize asynchronously
    this.initialize();
  }

  async initialize() {
    const texture = await createServiceCardTexture(this.gl, this.service);
    this.program = new Program(this.gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        varying vec2 vUv;
        
        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }
        
        void main() {
          vec4 color = texture2D(tMap, vUv);
          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          if (d > 0.0) discard;
          if (color.a < 0.1) discard;
          gl_FragColor = color;
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uBorderRadius: { value: this.borderRadius },
      },
      transparent: true,
    });
    this.createMesh();
    this.onResize();
  }

  createMesh() {
    if (!this.program) return;
    this.plane = new Mesh(this.gl, { geometry: this.geometry, program: this.program });
    this.plane.setParent(this.scene);
  }

  update(scroll, direction) {
    if (!this.plane) return; // Don't update if mesh isn't ready
    this.plane.position.x = this.x - scroll.current - this.extra;
    const x = this.plane.position.x;
    const H = this.viewport.width / 2;

    const B_abs = Math.abs(this.bend);
    const R = (H * H + B_abs * B_abs) / (2 * B_abs);
    const effectiveX = Math.min(Math.abs(x), H);
    const arc = R - Math.sqrt(R * R - effectiveX * effectiveX);
    this.plane.position.y = this.bend > 0 ? -arc : arc;
    this.plane.rotation.z = (this.bend > 0 ? -1 : 1) * Math.sign(x) * Math.asin(effectiveX / R);

    const planeOffset = this.plane.scale.x / 2;
    const viewportOffset = this.viewport.width; // Use full viewport width for check
    if (direction === 'right' && this.plane.position.x + planeOffset < -viewportOffset / 2) {
      this.extra -= this.widthTotal;
    }
    if (direction === 'left' && this.plane.position.x - planeOffset > viewportOffset / 2) {
      this.extra += this.widthTotal;
    }
  }

  onResize({ screen, viewport } = {}) {
    if (screen) this.screen = screen;
    if (viewport) this.viewport = viewport;
    if (!this.plane) return;
    
    this.scale = this.screen.height / 1200;
    this.plane.scale.y = (this.viewport.height * 900 * this.scale) / this.screen.height;
    this.plane.scale.x = this.plane.scale.y * (290 / 330);

    // Adjust spacing between cards - positive values increase spacing
    this.padding = 2;
    this.width = this.plane.scale.x + this.padding;
    this.widthTotal = this.width * this.length;
    this.x = this.width * this.index;
  }
}

class App {
  constructor(
    container,
    { items, bend, borderRadius, scrollSpeed, scrollEase } = {}
  ) {
    autoBind(this);
    this.container = container;
    this.scrollSpeed = scrollSpeed;
    this.scroll = { ease: scrollEase, current: 0, target: 0, last: 0 };
    this.onCheckDebounce = debounce(this.onCheck, 200);
    this.createRenderer();
    this.createCamera();
    this.createScene();
    this.onResize();
    this.createGeometry();
    this.createMedias(items, bend, borderRadius); // This will now trigger async inits
    this.update();
    this.addEventListeners();
  }

  createRenderer() {
    this.renderer = new Renderer({ alpha: true, dpr: window.devicePixelRatio || 1 });
    this.gl = this.renderer.gl;
    this.container.appendChild(this.gl.canvas);
  }

  createCamera() {
    this.camera = new Camera(this.gl, { fov: 45 });
    this.camera.position.z = 20;
  }

  createScene() {
    this.scene = new Transform();
  }

  createGeometry() {
    this.planeGeometry = new Plane(this.gl, { heightSegments: 20, widthSegments: 20 });
  }

  createMedias(items, bend, borderRadius) {
    const galleryItems = items && items.length ? items : [];
    this.mediasServices = galleryItems.concat(galleryItems);
    this.medias = this.mediasServices.map((service, index) => 
      new Media({
        geometry: this.planeGeometry, gl: this.gl, service, index,
        length: this.mediasServices.length, scene: this.scene,
        screen: this.screen, viewport: this.viewport, bend, borderRadius,
      })
    );
  }

  onTouchDown(e) {
    this.isDown = true;
    this.scroll.position = this.scroll.current;
    this.start = e.touches ? e.touches[0].clientX : e.clientX;
  }

  onTouchMove(e) {
    if (!this.isDown) return;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const distance = (this.start - x) * (this.scrollSpeed * 0.05);
    this.scroll.target = this.scroll.position + distance;
  }

  onTouchUp() {
    this.isDown = false;
    this.onCheck();
  }

  onWheel(e) {
    const delta = e.deltaY || e.wheelDelta || e.detail;
    this.scroll.target += delta * 0.01 * this.scrollSpeed;
  }

  onCheck() {
    if (!this.medias || !this.medias[0] || !this.medias[0].width) return;
    const width = this.medias[0].width;
    const itemIndex = Math.round(Math.abs(this.scroll.target) / width);
    const item = width * itemIndex;
    this.scroll.target = this.scroll.target < 0 ? -item : item;
  }

  onResize() {
    this.screen = {
      width: this.container.clientWidth,
      height: this.container.clientHeight,
    };
    this.renderer.setSize(this.screen.width, this.screen.height);
    this.camera.perspective({ aspect: this.screen.width / this.screen.height });
    const fov = (this.camera.fov * Math.PI) / 180;
    const height = 2 * Math.tan(fov / 2) * this.camera.position.z;
    const width = height * this.camera.aspect;
    this.viewport = { width, height };
    if (this.medias) {
      this.medias.forEach((media) => media.onResize({ screen: this.screen, viewport: this.viewport }));
    }
  }

  update() {
    this.scroll.current = lerp(this.scroll.current, this.scroll.target, this.scroll.ease);
    const direction = this.scroll.current > this.scroll.last ? "right" : "left";
    if (this.medias) {
      this.medias.forEach((media) => media.update(this.scroll, direction));
    }
    this.renderer.render({ scene: this.scene, camera: this.camera });
    this.scroll.last = this.scroll.current;
    this.raf = window.requestAnimationFrame(this.update);
  }

  addEventListeners() {
    this.boundOnResize = this.onResize.bind(this);
    this.boundOnWheel = this.onWheel.bind(this);
    this.boundOnTouchDown = this.onTouchDown.bind(this); 
    this.boundOnTouchMove = this.onTouchMove.bind(this);
    this.boundOnTouchUp = this.onTouchUp.bind(this);
    window.addEventListener("resize", this.boundOnResize);
    this.container.addEventListener("wheel", this.boundOnWheel, { passive: true });
    this.container.addEventListener("mousedown", this.boundOnTouchDown);
    this.container.addEventListener("mousemove", this.boundOnTouchMove);
    window.addEventListener("mouseup", this.boundOnTouchUp);
    this.container.addEventListener("touchstart", this.boundOnTouchDown, { passive: true });
    this.container.addEventListener("touchmove", this.boundOnTouchMove, { passive: true });
    window.addEventListener("touchend", this.boundOnTouchUp);
  }

  destroy() {
    window.cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.boundOnResize);
    if(this.container) {
      this.container.removeEventListener("wheel", this.boundOnWheel);
      this.container.removeEventListener("mousedown", this.boundOnTouchDown);
      this.container.removeEventListener("mousemove", this.boundOnTouchMove);
      this.container.removeEventListener("touchstart", this.boundOnTouchDown);
      this.container.removeEventListener("touchmove", this.boundOnTouchMove);
    }
    window.removeEventListener("mouseup", this.boundOnTouchUp);
    window.removeEventListener("touchend", this.boundOnTouchUp);
    if (this.renderer && this.renderer.gl && this.renderer.gl.canvas.parentNode) {
      this.renderer.gl.canvas.parentNode.removeChild(this.renderer.gl.canvas);
    }
  }
}

export default function CircularGallery({
  items,
  bend = 4,
  borderRadius = 0.08,
  scrollSpeed = 2,
  scrollEase = 0.03,
}) {
  const containerRef = useRef(null);
  useEffect(() => {
    if (!containerRef.current || !items || items.length === 0) return;
    const app = new App(containerRef.current, { items, bend, borderRadius, scrollSpeed, scrollEase });
    return () => {
      app.destroy();
    };
  }, [items, bend, borderRadius, scrollSpeed, scrollEase]);

  return <div className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing" ref={containerRef} />;
}