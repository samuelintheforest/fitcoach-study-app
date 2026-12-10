import { Injectable, signal } from '@angular/core';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  ANATOMY_3D_BY_ID,
  AnatomyLayer,
  CameraViewPreset,
  MESH_TO_STRUCTURE,
} from '../../data/anatomy-3d.data';

export interface SceneVisualState {
  activeLayer: AnatomyLayer;
  xrayMode: boolean;
  targetId: string | null;
  secondaryBlueId: string | null;
  secondaryOrangeId: string | null;
  correctId: string | null;
  errorId: string | null;
  peeledIds: string[];
  darkTheme: boolean;
}

const BG_LIGHT = new THREE.Color(0xf1f5f9); // slate-100
const BG_DARK = new THREE.Color(0x0f172a); // slate-900

@Injectable()
export class AnatomySceneService {
  readonly loading = signal<boolean>(true);
  readonly loadProgress = signal<number>(0);
  readonly errorMessage = signal<string | null>(null);
  readonly webglSupported = signal<boolean>(true);
  readonly musclesLoaded = signal<boolean>(false);

  private container: HTMLElement | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private controls: OrbitControls | null = null;
  private hemiLight: THREE.HemisphereLight | null = null;

  private skeletonRoot: THREE.Object3D | null = null;
  private muscleRoot: THREE.Object3D | null = null;
  private skeletonMeshes = new Map<string, THREE.Mesh>();
  private muscleMeshes = new Map<string, THREE.Mesh>();
  private allMeshes: THREE.Mesh[] = [];

  // Ultra-fast per-vertex MeshLambertMaterial pool (5x cheaper on old mobile GPUs than PBR!)
  private matBone!: THREE.MeshLambertMaterial;
  private matMuscleSup!: THREE.MeshLambertMaterial;
  private matMuscleDeep!: THREE.MeshLambertMaterial;
  private matGhostBone!: THREE.MeshLambertMaterial;
  private matGhostMuscle!: THREE.MeshLambertMaterial;
  private matTarget!: THREE.MeshLambertMaterial;
  private matBlue!: THREE.MeshLambertMaterial;
  private matOrange!: THREE.MeshLambertMaterial;
  private matCorrect!: THREE.MeshLambertMaterial;
  private matError!: THREE.MeshLambertMaterial;

  // Zero-idle render-on-demand loop with damping guard
  private rafId: number | null = null;
  private inTick = false;
  private lastCamPos = new THREE.Vector3();
  private lastCtrlTarget = new THREE.Vector3();

  private animCamPosFrom = new THREE.Vector3();
  private animCamPosTo = new THREE.Vector3();
  private animTargetFrom = new THREE.Vector3();
  private animTargetTo = new THREE.Vector3();
  private animProgress = 1;
  private animStartMs = 0;
  private readonly animDurationMs = 380;

  // Tap-vs-drag raycasting guard
  private pointerDownPos = { x: 0, y: 0, time: 0 };
  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();
  private onMeshTapCallback: ((structureId: string, rawMeshName: string) => void) | null = null;

  private resizeObserver: ResizeObserver | null = null;
  private currentVisualState: SceneVisualState | null = null;
  private disposed = false;

  async init(
    container: HTMLElement,
    onMeshTap: (structureId: string, rawMeshName: string) => void,
    darkTheme: boolean,
  ): Promise<void> {
    this.container = container;
    this.onMeshTapCallback = onMeshTap;
    this.disposed = false;
    this.loading.set(true);
    this.errorMessage.set(null);

    if (!this.checkWebGLSupport()) {
      this.webglSupported.set(false);
      this.loading.set(false);
      this.errorMessage.set(
        'Ez az eszköz vagy böngésző nem támogatja a WebGL 3D megjelenítést.',
      );
      return;
    }

    this.initMaterials();
    this.initThree(container, darkTheme);

    try {
      await this.loadModels();
      if (!this.disposed) {
        this.loading.set(false);
        this.resetCamera('anterior', false);
        if (this.currentVisualState) {
          this.applyVisualState(this.currentVisualState);
        }
        this.requestRender();
      }
    } catch (err) {
      if (!this.disposed) {
        this.loading.set(false);
        this.errorMessage.set(
          'Nem sikerült betölteni a 3D anatómiai modelleket. Ellenőrizd a hálózatot az első letöltéshez!',
        );
        console.error('3D model load failed:', err);
      }
    }
  }

  private checkWebGLSupport(): boolean {
    try {
      const canvas = document.createElement('canvas');
      return !!(
        window.WebGL2RenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
      );
    } catch {
      return false;
    }
  }

  private initMaterials(): void {
    this.matBone = new THREE.MeshLambertMaterial({ color: 0xeee6d5 });
    this.matMuscleSup = new THREE.MeshLambertMaterial({ color: 0xbd444d });
    this.matMuscleDeep = new THREE.MeshLambertMaterial({ color: 0x9c3641 });

    this.matGhostBone = new THREE.MeshLambertMaterial({
      color: 0xcbd5e1,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });

    this.matGhostMuscle = new THREE.MeshLambertMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });

    this.matTarget = new THREE.MeshLambertMaterial({
      color: 0xf59e0b,
      emissive: 0xc2610c,
      emissiveIntensity: 0.45,
    });

    this.matBlue = new THREE.MeshLambertMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 0.42,
    });

    this.matOrange = new THREE.MeshLambertMaterial({
      color: 0xf97316,
      emissive: 0xc2410c,
      emissiveIntensity: 0.42,
    });

    this.matCorrect = new THREE.MeshLambertMaterial({
      color: 0x10b981,
      emissive: 0x047857,
      emissiveIntensity: 0.45,
    });

    this.matError = new THREE.MeshLambertMaterial({
      color: 0xf43f5e,
      emissive: 0xbe123c,
      emissiveIntensity: 0.45,
    });
  }

  private initThree(container: HTMLElement, darkTheme: boolean): void {
    const w = Math.max(container.clientWidth, 300);
    const h = Math.max(container.clientHeight, 300);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    this.scene = new THREE.Scene();
    // Opaque scene background eliminates expensive fullscreen DOM alpha compositing!
    this.scene.background = darkTheme ? BG_DARK : BG_LIGHT;

    this.camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 35);
    this.camera.position.set(0, 0.02, 6.85);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !isMobile, // Avoid expensive 4x MSAA on older mobile GPUs
      alpha: false,
      depth: true,
      stencil: false,
      precision: 'mediump',
      powerPreference: 'default',
    });
    this.renderer.setSize(w, h);
    // Lock a single crisp DPR once — NEVER reallocate framebuffer on drag start/end!
    this.renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25));
    this.renderer.toneMapping = THREE.NoToneMapping;

    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.touchAction = 'none';

    // Ultra-lean 3-light medical studio rig
    this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x475569, darkTheme ? 1.2 : 1.1);
    this.hemiLight.position.set(0, 5, 0);
    this.scene.add(this.hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
    keyLight.position.set(3, 5, 4.5);
    this.scene.add(keyLight);

    const backFill = new THREE.DirectionalLight(0xe2e8f0, 0.65);
    backFill.position.set(-3, 2, -4.5);
    this.scene.add(backFill);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.18; // Snappy stop, zero long idle damping tail
    this.controls.enablePan = true;
    this.controls.minDistance = 0.75;
    this.controls.maxDistance = 8.8;
    this.controls.target.set(0, 0.02, 0);

    this.controls.addEventListener('change', () => {
      if (!this.inTick) {
        this.requestRender();
      }
    });
    this.controls.addEventListener('start', () => {
      this.animProgress = 1;
    });

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.handlePointerDown, { passive: true });
    dom.addEventListener('pointerup', this.handlePointerUp, { passive: true });

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);
  }

  private async loadModels(): Promise<void> {
    const loader = new GLTFLoader();

    let skelPct = 0;
    let muscPct = 0;
    const updateProg = () => this.loadProgress.set(Math.round((skelPct + muscPct) / 2));

    const [skelGltf, muscGltf] = await Promise.all([
      loader.loadAsync('./assets/models/skeleton.glb', (ev) => {
        if (ev.total) {
          skelPct = Math.min(100, (ev.loaded / ev.total) * 100);
          updateProg();
        }
      }),
      loader.loadAsync('./assets/models/muscles.glb', (ev) => {
        if (ev.total) {
          muscPct = Math.min(100, (ev.loaded / ev.total) * 100);
          updateProg();
        }
      }),
    ]);

    if (this.disposed || !this.scene) return;

    this.skeletonRoot = skelGltf.scene;
    this.skeletonRoot.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        const name = obj.name || obj.parent?.name || '';
        obj.userData['nodeName'] = name;
        obj.userData['system'] = 'skeleton';
        obj.material = this.matBone;
        obj.geometry.computeBoundingSphere();
        obj.frustumCulled = true;
        this.skeletonMeshes.set(name, obj);
        this.allMeshes.push(obj);
      }
    });
    this.scene.add(this.skeletonRoot);

    this.muscleRoot = muscGltf.scene;
    this.muscleRoot.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        const name = obj.name || obj.parent?.name || '';
        obj.userData['nodeName'] = name;
        obj.userData['system'] = 'muscle';
        const struct = MESH_TO_STRUCTURE[name];
        obj.material = struct?.layer === 'deep' ? this.matMuscleDeep : this.matMuscleSup;
        obj.geometry.computeBoundingSphere();
        obj.frustumCulled = true;
        this.muscleMeshes.set(name, obj);
        this.allMeshes.push(obj);
      }
    });
    this.scene.add(this.muscleRoot);
    this.musclesLoaded.set(true);
    this.loadProgress.set(100);
  }

  applyVisualState(state: SceneVisualState): void {
    this.currentVisualState = state;
    if (!this.scene || this.allMeshes.length === 0) return;

    this.scene.background = state.darkTheme ? BG_DARK : BG_LIGHT;
    if (this.hemiLight) {
      this.hemiLight.intensity = state.darkTheme ? 1.2 : 1.1;
    }

    const peeledSet = new Set(state.peeledIds);
    const targetNames = new Set(
      state.targetId ? (ANATOMY_3D_BY_ID[state.targetId]?.meshNames ?? []) : [],
    );
    const blueNames = new Set(
      state.secondaryBlueId ? (ANATOMY_3D_BY_ID[state.secondaryBlueId]?.meshNames ?? []) : [],
    );
    const orangeNames = new Set(
      state.secondaryOrangeId ? (ANATOMY_3D_BY_ID[state.secondaryOrangeId]?.meshNames ?? []) : [],
    );
    const correctNames = new Set(
      state.correctId ? (ANATOMY_3D_BY_ID[state.correctId]?.meshNames ?? []) : [],
    );
    const errorNames = new Set(
      state.errorId ? (ANATOMY_3D_BY_ID[state.errorId]?.meshNames ?? []) : [],
    );

    const peeledMeshNames = new Set<string>();
    for (const pid of peeledSet) {
      for (const mn of ANATOMY_3D_BY_ID[pid]?.meshNames ?? []) {
        peeledMeshNames.add(mn);
      }
    }

    for (const mesh of this.allMeshes) {
      const nodeName = mesh.userData['nodeName'] as string;
      const sys = mesh.userData['system'] as 'skeleton' | 'muscle';
      const struct = MESH_TO_STRUCTURE[nodeName];

      // Always strictly respect activeLayer (Csont / Mély / Felszíni)
      let visible = true;
      if (sys === 'muscle') {
        if (state.activeLayer === 'skeleton') {
          visible = false;
        } else if (state.activeLayer === 'deep') {
          visible = struct ? struct.layer === 'deep' : false;
        } else {
          // Keep background muscles hidden during X-Ray to avoid messy overdraw, show in solid mode
          visible = state.xrayMode && nodeName === '_bg_muscles' ? false : true;
        }
      }

      const isSpecial =
        targetNames.has(nodeName) ||
        blueNames.has(nodeName) ||
        orangeNames.has(nodeName) ||
        correctNames.has(nodeName) ||
        errorNames.has(nodeName);
      if (isSpecial) {
        visible = true;
      }

      mesh.visible = visible;
      if (!visible) continue;

      if (correctNames.has(nodeName)) {
        mesh.material = this.matCorrect;
        mesh.renderOrder = 10;
      } else if (errorNames.has(nodeName)) {
        mesh.material = this.matError;
        mesh.renderOrder = 10;
      } else if (blueNames.has(nodeName)) {
        mesh.material = this.matBlue;
        mesh.renderOrder = 9;
      } else if (orangeNames.has(nodeName)) {
        mesh.material = this.matOrange;
        mesh.renderOrder = 9;
      } else if (targetNames.has(nodeName)) {
        mesh.material = this.matTarget;
        mesh.renderOrder = 9;
      } else if (peeledMeshNames.has(nodeName)) {
        mesh.material = this.matGhostMuscle;
        mesh.renderOrder = 1;
      } else if (state.xrayMode) {
        mesh.material = sys === 'skeleton' ? this.matGhostBone : this.matGhostMuscle;
        mesh.renderOrder = 1;
      } else {
        mesh.material =
          sys === 'skeleton'
            ? this.matBone
            : struct?.layer === 'deep'
              ? this.matMuscleDeep
              : this.matMuscleSup;
        mesh.renderOrder = 2;
      }
    }

    this.requestRender();
  }

  forceResize(): void {
    this.handleResize();
  }

  focusStructures(structureIds: string[], viewPreset?: CameraViewPreset): void {
    if (!this.camera || !this.controls) return;
    const box = new THREE.Box3();
    let count = 0;

    for (const id of structureIds) {
      const struct = ANATOMY_3D_BY_ID[id];
      if (!struct) continue;
      for (const mName of struct.meshNames) {
        const mesh = this.skeletonMeshes.get(mName) ?? this.muscleMeshes.get(mName);
        if (mesh) {
          mesh.updateWorldMatrix(true, false);
          box.expandByObject(mesh);
          count++;
        }
      }
    }

    if (count === 0 || box.isEmpty()) {
      this.resetCamera(viewPreset ?? 'anterior', true);
      return;
    }

    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);

    const maxDim = Math.max(size.x, size.y, size.z, 0.42);
    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const dist = Math.max(1.35, Math.min(5.6, (maxDim / (2 * Math.tan(fovRad / 2))) * 2.15));

    const preset = viewPreset ?? ANATOMY_3D_BY_ID[structureIds[0]]?.bestView ?? 'anterior';
    const dir = this.directionForPreset(preset);
    const desiredPos = center.clone().addScaledVector(dir, dist);

    this.animateCameraTo(desiredPos, center);
  }

  resetCamera(preset: CameraViewPreset = 'anterior', animate = true): void {
    if (!this.camera || !this.controls) return;
    const center = new THREE.Vector3(0, 0.02, 0);
    const dir = this.directionForPreset(preset);
    const pos = center.clone().addScaledVector(dir, 6.85);

    if (animate) {
      this.animateCameraTo(pos, center);
    } else {
      this.camera.position.copy(pos);
      this.controls.target.copy(center);
      this.controls.update();
      this.requestRender();
    }
  }

  nudgeOrbit(deltaAzimuthRad: number, deltaZoomFactor = 1): void {
    if (!this.camera || !this.controls) return;
    const offset = this.camera.position.clone().sub(this.controls.target);
    const sph = new THREE.Spherical().setFromVector3(offset);
    sph.theta += deltaAzimuthRad;
    sph.radius = Math.max(0.75, Math.min(8.5, sph.radius * deltaZoomFactor));
    offset.setFromSpherical(sph);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
    this.requestRender();
  }

  private directionForPreset(preset: CameraViewPreset): THREE.Vector3 {
    switch (preset) {
      case 'posterior':
        return new THREE.Vector3(0, 0.08, -1).normalize();
      case 'lateral_left':
        return new THREE.Vector3(1, 0.08, 0.18).normalize();
      case 'lateral_right':
        return new THREE.Vector3(-1, 0.08, 0.18).normalize();
      case 'anterior':
      default:
        return new THREE.Vector3(0, 0.08, 1).normalize();
    }
  }

  private animateCameraTo(pos: THREE.Vector3, target: THREE.Vector3): void {
    if (!this.camera || !this.controls) return;
    this.animCamPosFrom.copy(this.camera.position);
    this.animCamPosTo.copy(pos);
    this.animTargetFrom.copy(this.controls.target);
    this.animTargetTo.copy(target);
    this.animProgress = 0;
    this.animStartMs = performance.now();
    this.requestRender();
  }

  private handlePointerDown = (ev: PointerEvent): void => {
    this.pointerDownPos = { x: ev.clientX, y: ev.clientY, time: performance.now() };
  };

  private handlePointerUp = (ev: PointerEvent): void => {
    if (!this.renderer || !this.camera || !this.onMeshTapCallback) return;
    const dx = ev.clientX - this.pointerDownPos.x;
    const dy = ev.clientY - this.pointerDownPos.y;
    if (Math.hypot(dx, dy) > 7 || performance.now() - this.pointerDownPos.time > 320) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const pickable = this.allMeshes.filter((m) => m.visible && m.material !== this.matGhostMuscle);
    const hits = this.raycaster.intersectObjects(pickable, false);

    for (const hit of hits) {
      const nodeName = hit.object.userData['nodeName'] as string;
      const struct = MESH_TO_STRUCTURE[nodeName];
      if (struct) {
        this.onMeshTapCallback(struct.id, nodeName);
        return;
      }
    }
    if (hits.length > 0) {
      const nodeName = hits[0].object.userData['nodeName'] as string;
      this.onMeshTapCallback('', nodeName);
    }
  };

  private handleResize(): void {
    if (!this.container || !this.renderer || !this.camera) return;
    const w = Math.max(this.container.clientWidth, 200);
    const h = Math.max(this.container.clientHeight, 200);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.requestRender();
  }

  requestRender(): void {
    if (this.disposed) return;
    if (this.rafId === null) {
      this.rafId = requestAnimationFrame(this.tick);
    }
  }

  private tick = (now: number): void => {
    this.rafId = null;
    if (this.disposed || !this.renderer || !this.scene || !this.camera || !this.controls) return;

    this.inTick = true;
    this.lastCamPos.copy(this.camera.position);
    this.lastCtrlTarget.copy(this.controls.target);

    let keepLooping = false;

    if (this.animProgress < 1) {
      const rawT = Math.min(1, (now - this.animStartMs) / this.animDurationMs);
      const eased = 1 - Math.pow(1 - rawT, 3);
      this.camera.position.lerpVectors(this.animCamPosFrom, this.animCamPosTo, eased);
      this.controls.target.lerpVectors(this.animTargetFrom, this.animTargetTo, eased);
      this.animProgress = rawT;
      keepLooping = rawT < 1;
    }

    this.controls.update();

    // Only continue RAF if camera actually moved by a perceptible threshold!
    if (
      this.camera.position.distanceToSquared(this.lastCamPos) > 1e-6 ||
      this.controls.target.distanceToSquared(this.lastCtrlTarget) > 1e-6
    ) {
      keepLooping = true;
    }

    this.renderer.render(this.scene, this.camera);
    this.inTick = false;

    if (keepLooping) {
      this.rafId = requestAnimationFrame(this.tick);
    }
  };

  dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;

    if (this.renderer) {
      const dom = this.renderer.domElement;
      dom.removeEventListener('pointerdown', this.handlePointerDown);
      dom.removeEventListener('pointerup', this.handlePointerUp);
    }

    this.controls?.dispose();
    this.controls = null;

    for (const mesh of this.allMeshes) {
      mesh.geometry?.dispose();
    }
    this.allMeshes = [];
    this.skeletonMeshes.clear();
    this.muscleMeshes.clear();

    [
      this.matBone,
      this.matMuscleSup,
      this.matMuscleDeep,
      this.matGhostBone,
      this.matGhostMuscle,
      this.matTarget,
      this.matBlue,
      this.matOrange,
      this.matCorrect,
      this.matError,
    ].forEach((m) => m?.dispose());

    this.renderer?.dispose();
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.skeletonRoot = null;
    this.muscleRoot = null;
  }
}
