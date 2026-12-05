import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EMPLOYEE_TRAITS, OFFICE_TIERS, PC_TIERS } from '../data/gameCatalog';
import { computeEmployeeOutput } from '../engine/gameLogic';
import {
  FloatingPopup3D,
  GameState,
  HoveredDeskInfo,
  WorldCallout,
} from '../types/game';
import {
  AnimatedDecorRig,
  AnimatedDeskRig,
  WalkerRig,
  buildDecorProps,
  buildDeskStation,
  buildOfficeShell,
  buildWalkerRig,
} from './officeModels';
import { createProceduralTextures, ProceduralTextureSet } from './proceduralTextures';

const _vec3 = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _colorDay = new THREE.Color('#E8ECF2');
const _colorSunset = new THREE.Color('#F3E4D4');
const _colorNight = new THREE.Color('#1E293B');
const _bgTemp = new THREE.Color();
const _sunMorning = new THREE.Color('#FFF8EC');
const _sunSunset = new THREE.Color('#FDBA74');
const _sunNight = new THREE.Color('#93C5FD');
const _sunTemp = new THREE.Color();

export interface SceneCallbacks {
  onDeskClick: (deskIndex: number) => void;
  onWallClick: () => void;
  onCalloutsUpdate: (callouts: WorldCallout[]) => void;
  onHoverDesk: (info: HoveredDeskInfo | null) => void;
  onPopupsUpdate: (screenPopups: { id: string; text: string; color: string; x: number; y: number; opacity: number }[]) => void;
}

export function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface BurstParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
}

interface WalkSession {
  deskIndex: number;
  phase: 'to_target' | 'pause' | 'back';
  pos: THREE.Vector3;
  target: THREE.Vector3;
  home: THREE.Vector3;
  timer: number;
}

interface WalkerSlot {
  rig: WalkerRig;
  session: WalkSession | null;
  cooldown: number;
}

export class OfficeSceneManager {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private isSoftwareGl: boolean;
  private textures: ProceduralTextureSet;
  private envRT: THREE.WebGLRenderTarget;

  private hemiLight: THREE.HemisphereLight;
  private keyLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;

  private officeGroup = new THREE.Group();
  private deskRigs: AnimatedDeskRig[] = [];
  private decorAnim: AnimatedDecorRig = {
    aiRings: [],
    aiCoreOrb: null,
    serverLeds: [],
    windowPaneMat: null,
    pingPongBall: null,
    pingPongPaddles: [],
    printerNozzle: null,
    robotGroup: null,
    robotRadar: null,
    arcadeScreens: [],
    tickerLedMat: null,
    acFan: null,
  };
  private clickables: THREE.Mesh[] = [];
  private walkerSlots: WalkerSlot[] = [];

  private burstPool: BurstParticle[] = [];
  private popups3D: FloatingPopup3D[] = [];

  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private pointerDownPos = { x: 0, y: 0 };
  private hoveredDeskIndex: number | null = null;
  private lastRaycastMs = 0;

  private clock = new THREE.Clock();
  private frameId = 0;
  private disposed = false;

  private lastLayoutSig = '';
  private currentState: GameState;
  private callbacks: SceneCallbacks;

  private cameraPresetTransition = false;
  private followDeskIndex: number | null = null;
  private titleIdleAngle = 0;

  constructor(
    container: HTMLElement,
    initialState: GameState,
    callbacks: SceneCallbacks,
  ) {
    this.container = container;
    this.currentState = initialState;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareWebGL();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = _colorDay.clone();
    this.scene.fog = new THREE.Fog('#E8ECF2', 22, 46);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(26, width / height, 0.5, 100);
    this.camera.position.set(10.8, 9.2, 10.8);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.06;
    this.controls.target.set(0, 0.72, 0);
    this.controls.minDistance = 5.5;
    this.controls.maxDistance = 36;
    this.controls.minPolarAngle = 0.35;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.14;
    this.controls.minAzimuthAngle = -0.35;
    this.controls.maxAzimuthAngle = Math.PI / 2 + 0.35;

    this.controls.addEventListener('start', () => {
      this.cameraPresetTransition = false;
      this.followDeskIndex = null;
    });

    this.hemiLight = new THREE.HemisphereLight('#F0F6FF', '#C4B5A0', 0.85);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight('#FFF6E8', 1.45);
    this.keyLight.position.set(8.5, 13.5, 7.5);
    this.keyLight.castShadow = !this.isSoftwareGl;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 38;
    const d = 12;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.0005;
    this.keyLight.shadow.normalBias = 0.02;
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight('#DBEAFE', 0.45);
    this.rimLight.position.set(-7, 6, -6);
    this.scene.add(this.rimLight);

    this.textures = createProceduralTextures(this.renderer.capabilities.getMaxAnisotropy());
    this.scene.add(this.officeGroup);

    // 3 simultaneous walking developer rigs
    for (let w = 0; w < 3; w++) {
      const rig = buildWalkerRig(this.textures);
      this.scene.add(rig.group);
      this.walkerSlots.push({
        rig,
        session: null,
        cooldown: 2 + w * 3.5,
      });
    }

    // Pooled burst particles for upgrade animations
    const pGeo = new THREE.SphereGeometry(0.06, 6, 6);
    for (let i = 0; i < 20; i++) {
      const pMat = new THREE.MeshBasicMaterial({ color: '#8FE32E', transparent: true, opacity: 0 });
      const mesh = new THREE.Mesh(pGeo, pMat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.burstPool.push({ mesh, vel: new THREE.Vector3(), life: 0, maxLife: 0.8 });
    }

    this.raycaster.layers.set(1);
    this.rebuildOffice(initialState);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.bindEvents();
    this.tick();
  }

  private getDeskPositions(officeTier: number, maxDesks: number): [number, number][] {
    const positions: [number, number][] = [];
    if (officeTier === 1) {
      const cols = [-1.05, 1.05];
      const rows = [-0.72, 0.85];
      for (const z of rows) for (const x of cols) positions.push([x, z]);
    } else if (officeTier === 2) {
      const cols = [-1.18, 1.18];
      const rows = [-1.25, 0.15, 1.55];
      for (const z of rows) for (const x of cols) positions.push([x, z]);
    } else if (officeTier === 3) {
      const cols = [-1.25, 1.25];
      const rows = [-1.75, -0.5, 0.75, 2.0];
      for (const z of rows) for (const x of cols) positions.push([x, z]);
    } else if (officeTier === 4) {
      const cols = [-2.25, 0.1, 2.45];
      const rows = [-2.1, -0.65, 0.8, 2.25];
      for (const z of rows) for (const x of cols) positions.push([x, z]);
    } else if (officeTier === 5) {
      const cols = [-2.95, -0.98, 0.98, 2.95];
      const rows = [-2.35, -0.78, 0.78, 2.35];
      for (const z of rows) for (const x of cols) positions.push([x, z]);
    } else {
      const cols = [-3.25, -1.08, 1.08, 3.25];
      const rows = [-2.95, -1.48, 0.0, 1.48, 2.95];
      for (const z of rows) for (const x of cols) positions.push([x, z]);
    }
    return positions.slice(0, maxDesks);
  }

  public spawnUpgradeBurst(deskIndex?: number, colorHex = '#8FE32E') {
    let cx = 0;
    let cy = 1.0;
    let cz = 0;
    if (typeof deskIndex === 'number') {
      const rig = this.deskRigs.find((r) => r.index === deskIndex);
      if (rig) {
        cx = rig.group.position.x;
        cz = rig.group.position.z;
        rig.currentScale = 0.78; // Elastic pop!
      }
    }
    for (const p of this.burstPool) {
      p.life = 0.01;
      p.maxLife = 0.55 + Math.random() * 0.35;
      p.mesh.position.set(cx + (Math.random() - 0.5) * 0.4, cy, cz + (Math.random() - 0.5) * 0.4);
      p.vel.set((Math.random() - 0.5) * 3.2, 2.2 + Math.random() * 2.2, (Math.random() - 0.5) * 3.2);
      (p.mesh.material as THREE.MeshBasicMaterial).color.set(colorHex);
      p.mesh.visible = true;
    }
  }

  public addPopup3D(text: string, color = '#16A34A', deskIndex?: number) {
    let wx = (Math.random() - 0.5) * 1.4;
    let wz = (Math.random() - 0.5) * 1.2;
    if (typeof deskIndex === 'number') {
      const rig = this.deskRigs.find((r) => r.index === deskIndex);
      if (rig) {
        wx = rig.group.position.x;
        wz = rig.group.position.z;
      }
    }
    this.popups3D.push({
      id: `pop_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      text,
      color,
      worldX: wx,
      worldY: 1.55,
      worldZ: wz,
      age: 0,
      duration: 1.9,
    });
  }

  public captureScreenshot(): string {
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL('image/png');
  }

  public followEmployee(deskIndex: number | null) {
    this.followDeskIndex = deskIndex;
    this.cameraPresetTransition = false;
  }

  public updateState(state: GameState) {
    this.currentState = state;
    this.textures.updateThemeTextures(state.theme);
    const sig = this.computeLayoutSig(state);
    if (sig !== this.lastLayoutSig) {
      this.rebuildOffice(state);
    }
  }

  private computeLayoutSig(state: GameState): string {
    const deskSig = state.desks
      .map((d) => `${d.index}:${d.pcTier}:${d.employeeId || 'empty'}`)
      .join('|');
    const empSig = state.employees.map((e) => `${e.id}:${e.shirtColor}`).join('|');
    const furnSig = state.furniture.join(',');
    const themeSig = `${state.theme.woodTone}:${state.theme.wallTone}:${state.theme.rugTone}`;
    return `${state.officeTier}#${state.aiTier}#${state.aiActive}#${state.extraServerCapacity > 0}#${state.ipoDone}#${deskSig}#${empSig}#${furnSig}#${themeSig}`;
  }

  private rebuildOffice(state: GameState) {
    this.lastLayoutSig = this.computeLayoutSig(state);

    this.officeGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else if (mesh.material) {
          mesh.material.dispose();
        }
      }
    });
    this.officeGroup.clear();
    this.deskRigs = [];
    this.clickables = [];
    for (const slot of this.walkerSlots) {
      slot.session = null;
      slot.rig.group.visible = false;
    }

    const tierSpec = OFFICE_TIERS.find((t) => t.tier === state.officeTier) || OFFICE_TIERS[0];

    const wallHitboxes: THREE.Mesh[] = [];
    const shell = buildOfficeShell(
      tierSpec.width,
      tierSpec.depth,
      state.theme,
      this.textures,
      wallHitboxes,
    );
    this.officeGroup.add(shell.group);
    this.clickables.push(...wallHitboxes);

    const coords = this.getDeskPositions(tierSpec.tier, tierSpec.maxDesks);
    state.desks.forEach((desk, i) => {
      const pos = coords[i];
      if (!pos) return;
      const emp = state.employees.find((e) => e.id === desk.employeeId) || null;
      const rig = buildDeskStation(
        desk.index,
        desk.pcTier,
        emp ? emp.shirtColor : null,
        this.textures,
        this.isSoftwareGl,
      );
      rig.group.position.set(pos[0], 0, pos[1]);
      this.officeGroup.add(rig.group);
      this.deskRigs.push(rig);
      this.clickables.push(rig.hitbox);
    });

    const decor = buildDecorProps(
      tierSpec.tier,
      tierSpec.width,
      tierSpec.depth,
      state.aiTier,
      state.aiActive,
      state.furniture,
      this.textures,
      this.isSoftwareGl,
      state.extraServerCapacity,
      state.ipoDone,
    );
    this.officeGroup.add(decor.group);
    this.decorAnim = decor.anim;
    this.decorAnim.windowPaneMat = shell.windowPaneMat;
  }

  public focusPreset(preset: 'iso' | 'front' | 'top') {
    this.followDeskIndex = null;
    const scale = 1 + (this.currentState.officeTier - 1) * 0.22;
    if (preset === 'iso') {
      _targetCamPos.set(10.8 * scale, 9.2 * scale, 10.8 * scale);
      _targetLook.set(0, 0.72, 0);
    } else if (preset === 'front') {
      _targetCamPos.set(2.5 * scale, 6.2 * scale, 13.5 * scale);
      _targetLook.set(0, 0.85, 0);
    } else {
      _targetCamPos.set(4.5 * scale, 14.8 * scale, 5.5 * scale);
      _targetLook.set(0, 0.4, 0);
    }
    this.cameraPresetTransition = true;
  }

  private bindEvents() {
    window.addEventListener('resize', this.onResize);
    const canvas = this.renderer.domElement;
    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerup', this.onPointerUp);
  }

  private onResize = () => {
    if (this.disposed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  private updatePointer(e: PointerEvent) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private onPointerDown = (e: PointerEvent) => {
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private onPointerMove = (e: PointerEvent) => {
    if (this.currentState.screen !== 'playing') return;
    const now = performance.now();
    if (now - this.lastRaycastMs < 40) return;
    this.lastRaycastMs = now;

    this.updatePointer(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.clickables, false);
    if (hits.length > 0) {
      const data = hits[0].object.userData;
      this.renderer.domElement.style.cursor = 'pointer';
      this.hoveredDeskIndex = data.actionType === 'desk' ? data.deskIndex : null;
    } else {
      this.hoveredDeskIndex = null;
      this.renderer.domElement.style.cursor = 'grab';
    }
  };

  private onPointerUp = (e: PointerEvent) => {
    if (this.currentState.screen !== 'playing') return;
    const dx = e.clientX - this.pointerDownPos.x;
    const dy = e.clientY - this.pointerDownPos.y;
    if (Math.hypot(dx, dy) > 6) return;

    this.updatePointer(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.clickables, false);
    if (hits.length > 0) {
      const data = hits[0].object.userData;
      if (data.actionType === 'desk' && typeof data.deskIndex === 'number') {
        this.callbacks.onDeskClick(data.deskIndex);
      } else if (data.actionType === 'upgrade_office') {
        this.callbacks.onWallClick();
      }
    }
  };

  private updateDayNightLighting() {
    const t = this.currentState.timeOfDay; // 0..1
    // 0.0 - 0.55 = crisp bright daylight; 0.55 - 0.78 = golden sunset; 0.78 - 1.0 = cozy night
    let nightFactor = 0;
    if (t < 0.55) {
      _bgTemp.copy(_colorDay);
      _sunTemp.copy(_sunMorning);
      this.keyLight.intensity = 1.45;
      this.hemiLight.intensity = 0.85;
    } else if (t < 0.75) {
      const k = (t - 0.55) / 0.2;
      _bgTemp.copy(_colorDay).lerp(_colorSunset, k);
      _sunTemp.copy(_sunMorning).lerp(_sunSunset, k);
      this.keyLight.intensity = 1.45 - k * 0.35;
      this.hemiLight.intensity = 0.85 - k * 0.18;
      nightFactor = k * 0.3;
    } else if (t < 0.9) {
      const k = (t - 0.75) / 0.15;
      _bgTemp.copy(_colorSunset).lerp(_colorNight, k);
      _sunTemp.copy(_sunSunset).lerp(_sunNight, k);
      this.keyLight.intensity = 1.1 - k * 0.55;
      this.hemiLight.intensity = 0.67 - k * 0.27;
      nightFactor = 0.3 + k * 0.7;
    } else {
      const k = (t - 0.9) / 0.1;
      _bgTemp.copy(_colorNight).lerp(_colorDay, k);
      _sunTemp.copy(_sunNight).lerp(_sunMorning, k);
      this.keyLight.intensity = 0.55 + k * 0.9;
      this.hemiLight.intensity = 0.4 + k * 0.45;
      nightFactor = 1 - k;
    }

    (this.scene.background as THREE.Color).copy(_bgTemp);
    if (this.scene.fog) {
      (this.scene.fog as THREE.Fog).color.copy(_bgTemp);
    }
    this.keyLight.color.copy(_sunTemp);

    if (this.decorAnim.windowPaneMat) {
      this.decorAnim.windowPaneMat.emissive.set(nightFactor > 0.4 ? '#1E3A8A' : '#E0F2FE');
      this.decorAnim.windowPaneMat.emissiveIntensity = nightFactor > 0.4 ? 0.55 : 0.35;
    }
    for (const rig of this.deskRigs) {
      if (rig.lampBulbMat) {
        rig.lampBulbMat.emissiveIntensity = 0.12 + nightFactor * 1.1;
      }
    }
  }

  private pickWalkTarget(width: number, depth: number): THREE.Vector3 {
    const spots: [number, number][] = [
      [width * 0.28, -depth * 0.3],
      [-width * 0.28, -depth * 0.25],
    ];
    if (this.currentState.furniture.includes('espresso') || this.currentState.officeTier >= 3) {
      spots.push([width / 2 - 1.1, -depth / 2 + 0.85]);
    }
    if (this.currentState.furniture.includes('arcade_zone')) {
      spots.push([width / 2 - 1.25, -depth / 2 + 2.2]);
    }
    if (this.currentState.furniture.includes('pingpong')) {
      spots.push([width / 2 - 1.75, 0.15]);
    }
    if (this.currentState.furniture.includes('sofa')) {
      spots.push([width / 2 - 1.2, depth / 2 - 1.1]);
    }
    if (this.currentState.furniture.includes('meeting_pod')) {
      spots.push([-width / 2 + 1.5, depth / 2 - 1.65]);
    }
    const pick = spots[Math.floor(Math.random() * spots.length)];
    return new THREE.Vector3(pick[0], 0, pick[1]);
  }

  private updateWalkingDevs(dt: number, elapsed: number) {
    if (this.currentState.screen !== 'playing' || this.currentState.speed === 0) return;

    const celebration = (this.currentState.celebrationDaysLeft || 0) > 0;
    const maxActiveWalkers = Math.min(
      this.walkerSlots.length,
      celebration
        ? 3
        : this.currentState.employees.length >= 6
        ? 3
        : this.currentState.employees.length >= 3
        ? 2
        : 1,
    );
    const tierSpec =
      OFFICE_TIERS.find((t) => t.tier === this.currentState.officeTier) || OFFICE_TIERS[0];

    for (let idx = 0; idx < this.walkerSlots.length; idx++) {
      const slot = this.walkerSlots[idx];
      if (!slot.session) {
        if (idx >= maxActiveWalkers) continue;
        slot.cooldown -= dt * (celebration ? 2.2 : 1);
        if (slot.cooldown <= 0 && this.currentState.employees.length > 0) {
          slot.cooldown = 4.5 + Math.random() * 5.5;
          const activeDeskIds = new Set(
            this.walkerSlots.map((s) => s.session?.deskIndex).filter((d) => d !== undefined),
          );
          const available = this.currentState.employees.filter((e) => !activeDeskIds.has(e.deskIndex));
          if (available.length === 0) continue;
          const emp = available[Math.floor(Math.random() * available.length)];
          const rig = this.deskRigs.find((r) => r.index === emp.deskIndex);
          if (rig && rig.seatedDevGroup) {
            const home = new THREE.Vector3(rig.group.position.x - 0.25, 0, rig.group.position.z + 0.52);
            const target = this.pickWalkTarget(tierSpec.width, tierSpec.depth);
            slot.session = {
              deskIndex: emp.deskIndex,
              phase: 'to_target',
              pos: home.clone(),
              target,
              home,
              timer: 0,
            };
            rig.seatedDevGroup.visible = false;
            slot.rig.shirtMat.color.set(emp.shirtColor);
            slot.rig.group.position.copy(home);
            slot.rig.group.visible = true;
          }
        }
        continue;
      }

      const ws = slot.session;
      const speed = celebration ? 2.15 : 1.65;
      if (ws.phase === 'to_target' || ws.phase === 'back') {
        const dest = ws.phase === 'to_target' ? ws.target : ws.home;
        _vec3.subVectors(dest, ws.pos);
        const dist = _vec3.length();
        if (dist < 0.08) {
          if (ws.phase === 'to_target') {
            ws.phase = 'pause';
            ws.timer = 1.8 + Math.random() * 1.4;
          } else {
            const rig = this.deskRigs.find((r) => r.index === ws.deskIndex);
            if (rig && rig.seatedDevGroup) rig.seatedDevGroup.visible = true;
            slot.rig.group.visible = false;
            slot.session = null;
            continue;
          }
        } else {
          _vec3.normalize();
          ws.pos.addScaledVector(_vec3, speed * dt);
          slot.rig.group.position.copy(ws.pos);
          slot.rig.group.rotation.y = Math.atan2(_vec3.x, _vec3.z);
          const swing = Math.sin(elapsed * (celebration ? 13 : 10) + idx * 1.7) * 0.5;
          slot.rig.leftLeg.rotation.x = swing;
          slot.rig.rightLeg.rotation.x = -swing;
          slot.rig.leftArm.rotation.x = celebration ? -2.4 + swing * 0.4 : -swing * 0.7;
          slot.rig.rightArm.rotation.x = celebration ? -2.4 - swing * 0.4 : swing * 0.7;
        }
      } else {
        ws.timer -= dt;
        slot.rig.leftLeg.rotation.x = 0;
        slot.rig.rightLeg.rotation.x = 0;
        slot.rig.leftArm.rotation.x = celebration
          ? -2.5 + Math.sin(elapsed * 9 + idx) * 0.35
          : Math.sin(elapsed * 4 + idx) * 0.15;
        slot.rig.rightArm.rotation.x = celebration
          ? -2.5 - Math.sin(elapsed * 9 + idx) * 0.35
          : Math.cos(elapsed * 4 + idx) * 0.15;
        if (ws.timer <= 0) {
          ws.phase = 'back';
        }
      }
    }
  }

  private projectOverlays(dt: number) {
    if (this.currentState.screen !== 'playing') return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    const state = this.currentState;

    // 1. World Callouts
    const callouts: WorldCallout[] = [];
    const emptyDesk = state.desks.find((d) => !d.employeeId);
    const occupiedDesk = state.desks.find((d) => !!d.employeeId);

    if (emptyDesk) {
      const rig = this.deskRigs.find((r) => r.index === emptyDesk.index);
      if (rig) {
        rig.calloutAnchor.getWorldPosition(_vec3);
        _vec3.project(this.camera);
        callouts.push({
          id: `hire_${emptyDesk.index}`,
          type: 'hire',
          label: 'Contratar Dev',
          sublabel: '$1,800+',
          deskIndex: emptyDesk.index,
          x: ((_vec3.x + 1) / 2) * width,
          y: ((-_vec3.y + 1) / 2) * height,
          visible: _vec3.z < 1,
          affordable: state.cash >= 1800,
        });
      }
    }

    if (state.activeContracts.length === 0 && occupiedDesk) {
      const rig = this.deskRigs.find((r) => r.index === occupiedDesk.index);
      if (rig) {
        rig.calloutAnchor.getWorldPosition(_vec3);
        _vec3.y += 0.35;
        _vec3.project(this.camera);
        const cheapest = state.availableContracts[0];
        callouts.push({
          id: 'start_contract',
          type: 'contract',
          label: 'Iniciar projeto',
          sublabel: cheapest ? `$${cheapest.upfrontCost.toLocaleString('pt-BR')}` : 'Ver contratos',
          x: ((_vec3.x + 1) / 2) * width,
          y: ((-_vec3.y + 1) / 2) * height,
          visible: _vec3.z < 1,
          affordable: cheapest ? state.cash >= cheapest.upfrontCost : true,
        });
      }
    }

    const nextOffice = OFFICE_TIERS.find((t) => t.tier === state.officeTier + 1);
    if (nextOffice && state.level >= nextOffice.minLevel) {
      const curSpec = OFFICE_TIERS.find((t) => t.tier === state.officeTier) || OFFICE_TIERS[0];
      _vec3.set(curSpec.width * 0.14, 2.35, -curSpec.depth / 2 + 0.1);
      _vec3.project(this.camera);
      callouts.push({
        id: 'upgrade_office',
        type: 'upgrade_office',
        label: 'Expandir escritório',
        sublabel: `$${nextOffice.upgradeCost.toLocaleString('pt-BR')}`,
        x: ((_vec3.x + 1) / 2) * width,
        y: ((-_vec3.y + 1) / 2) * height,
        visible: _vec3.z < 1,
        affordable: state.cash >= nextOffice.upgradeCost,
      });
    }

    this.callbacks.onCalloutsUpdate(callouts);

    // 2. Hovered Desk Status Info (#16)
    if (this.hoveredDeskIndex !== null) {
      const desk = state.desks.find((d) => d.index === this.hoveredDeskIndex);
      const rig = this.deskRigs.find((r) => r.index === this.hoveredDeskIndex);
      if (desk && rig) {
        rig.calloutAnchor.getWorldPosition(_vec3);
        _vec3.y += 0.1;
        _vec3.project(this.camera);
        const emp = state.employees.find((e) => e.id === desk.employeeId);
        const pc = PC_TIERS.find((p) => p.tier === desk.pcTier) || PC_TIERS[0];
        const isWalking = this.walkerSlots.some((s) => s.session?.deskIndex === desk.index);
        const assignedCtr = emp
          ? state.activeContracts.find((c) => c.id === emp.assignment)
          : null;
        const assignmentLabel = !emp
          ? 'Livre'
          : state.refactoringDaysLeft > 0 || emp.assignment === 'refactor'
          ? 'Refatoração'
          : emp.assignment === 'saas'
          ? 'Produtos Próprios'
          : assignedCtr
          ? assignedCtr.offer.title
          : 'Automático';
        const statusText = !emp
          ? 'Estação Disponível'
          : isWalking
          ? 'Pausa para Café'
          : emp.energy < 25
          ? 'Cansado (Burnout)'
          : desk.health < 40
          ? 'PC Precisa Manutenção'
          : state.refactoringDaysLeft > 0 || emp.assignment === 'refactor'
          ? 'Refatorando Código'
          : emp.assignment === 'saas'
          ? 'Construindo Produto Próprio'
          : state.activeContracts.length > 0
          ? 'Codificando'
          : 'Aguardando Projeto';

        this.callbacks.onHoverDesk({
          deskIndex: desk.index,
          x: ((_vec3.x + 1) / 2) * width,
          y: ((-_vec3.y + 1) / 2) * height,
          employeeName: emp ? emp.name : null,
          roleLabel: emp ? emp.roleLabel : 'Sem dev alocado',
          specialty: emp ? emp.specialty : null,
          traitLabel: emp ? EMPLOYEE_TRAITS[emp.trait]?.label || null : null,
          assignmentLabel,
          pcName: pc.name,
          pcHealth: Math.round(desk.health),
          energy: emp ? Math.round(emp.energy) : 0,
          outputPerSec: emp ? computeEmployeeOutput(emp, state) : 0,
          statusText,
        });
      }
    } else {
      this.callbacks.onHoverDesk(null);
    }

    // 3. 3D Floating Popups (#11)
    if (this.popups3D.length > 0) {
      const alive: FloatingPopup3D[] = [];
      const screenPopups: { id: string; text: string; color: string; x: number; y: number; opacity: number }[] = [];
      for (const p of this.popups3D) {
        p.age += dt;
        if (p.age < p.duration) {
          alive.push(p);
          _vec3.set(p.worldX, p.worldY + p.age * 0.95, p.worldZ);
          _vec3.project(this.camera);
          screenPopups.push({
            id: p.id,
            text: p.text,
            color: p.color,
            x: ((_vec3.x + 1) / 2) * width,
            y: ((-_vec3.y + 1) / 2) * height,
            opacity: Math.max(0, 1 - Math.pow(p.age / p.duration, 1.8)),
          });
        }
      }
      this.popups3D = alive;
      this.callbacks.onPopupsUpdate(screenPopups);
    } else {
      this.callbacks.onPopupsUpdate([]);
    }
  }

  private tick = () => {
    if (this.disposed) return;

    const rawDt = this.clock.getDelta();
    const dt = Math.min(rawDt, 0.05);
    const elapsed = this.clock.elapsedTime;

    this.updateDayNightLighting();

    if (this.currentState.screen === 'title') {
      this.titleIdleAngle += dt * 0.18;
      const radius = 14.5;
      this.camera.position.set(
        Math.cos(Math.PI / 4 + Math.sin(this.titleIdleAngle) * 0.28) * radius,
        9.4,
        Math.sin(Math.PI / 4 + Math.sin(this.titleIdleAngle) * 0.28) * radius,
      );
      this.controls.target.set(0, 0.72, 0);
      this.controls.update();
    } else if (this.followDeskIndex !== null) {
      const rig = this.deskRigs.find((r) => r.index === this.followDeskIndex);
      if (rig) {
        const activeSlot = this.walkerSlots.find((s) => s.session?.deskIndex === this.followDeskIndex);
        const tx = activeSlot ? activeSlot.rig.group.position.x : rig.group.position.x;
        const tz = activeSlot ? activeSlot.rig.group.position.z : rig.group.position.z;
        _targetLook.set(tx, 0.85, tz);
        _targetCamPos.set(tx + 4.4, 4.2, tz + 4.4);
        this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, _targetCamPos.x, 5, dt);
        this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, _targetCamPos.y, 5, dt);
        this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, _targetCamPos.z, 5, dt);
        this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, _targetLook.x, 5, dt);
        this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, _targetLook.y, 5, dt);
        this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, _targetLook.z, 5, dt);
      }
      this.controls.update();
    } else if (this.cameraPresetTransition) {
      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, _targetCamPos.x, 6, dt);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, _targetCamPos.y, 6, dt);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, _targetCamPos.z, 6, dt);
      this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, _targetLook.x, 6, dt);
      this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, _targetLook.y, 6, dt);
      this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, _targetLook.z, 6, dt);
      if (this.camera.position.distanceTo(_targetCamPos) < 0.05) {
        this.cameraPresetTransition = false;
      }
      this.controls.update();
    } else {
      this.controls.update();
    }

    const isWorking =
      this.currentState.screen === 'playing' &&
      this.currentState.speed > 0 &&
      this.currentState.activeContracts.length > 0;
    const celebration = (this.currentState.celebrationDaysLeft || 0) > 0;
    const gameJamActive = (this.currentState.gameJamBoostDays || 0) > 0;
    const speedFactor = this.currentState.speed || 1;
    const aiBoost = (this.currentState.aiActive ? 1.35 : 1.0) * (gameJamActive ? 1.35 : 1.0);

    for (const rig of this.deskRigs) {
      if (Math.abs(rig.currentScale - rig.targetScale) > 0.002) {
        rig.currentScale = THREE.MathUtils.damp(rig.currentScale, rig.targetScale, 10, dt);
        rig.group.scale.setScalar(rig.currentScale);
      }

      const desk = this.currentState.desks.find((d) => d.index === rig.index);
      const emp = desk?.employeeId
        ? this.currentState.employees.find((e) => e.id === desk.employeeId)
        : null;
      const exhausted = !!emp && emp.energy < 25;

      if (rig.leftArmPivot && rig.rightArmPivot) {
        if (celebration) {
          rig.leftArmPivot.rotation.x = -2.2 + Math.sin(elapsed * 9 + rig.index) * 0.45;
          rig.rightArmPivot.rotation.x = -2.2 + Math.cos(elapsed * 9 + rig.index) * 0.45;
          if (rig.headGroup) {
            rig.headGroup.rotation.y = Math.sin(elapsed * 4 + rig.index) * 0.25;
            rig.headGroup.rotation.x = Math.sin(elapsed * 7 + rig.index) * 0.1;
          }
        } else if (isWorking) {
          const freq = (11 + rig.index * 1.3) * Math.min(speedFactor, 2.5) * aiBoost * (exhausted ? 0.55 : 1);
          rig.leftArmPivot.rotation.x = Math.sin(elapsed * freq + rig.index) * 0.12;
          rig.rightArmPivot.rotation.x = Math.cos(elapsed * freq * 1.08 + rig.index) * 0.12;
          if (rig.headGroup) {
            rig.headGroup.rotation.y = Math.sin(elapsed * 1.4 + rig.index * 2) * 0.09;
            rig.headGroup.rotation.x = exhausted ? 0.28 : 0.08 + Math.sin(elapsed * 3.1 + rig.index) * 0.03;
          }
        } else {
          rig.leftArmPivot.rotation.x = THREE.MathUtils.damp(rig.leftArmPivot.rotation.x, 0, 6, dt);
          rig.rightArmPivot.rotation.x = THREE.MathUtils.damp(rig.rightArmPivot.rotation.x, 0, 6, dt);
          if (rig.headGroup) {
            rig.headGroup.rotation.y = Math.sin(elapsed * 0.7 + rig.index) * 0.14;
            rig.headGroup.rotation.x = exhausted ? 0.24 : 0;
          }
        }
      }

      const worn = desk && desk.health < 45;
      const targetEmissive = isWorking ? 0.68 + Math.sin(elapsed * 5 + rig.index) * 0.08 : 0.28;
      for (const smat of rig.screenMaterials) {
        smat.emissiveIntensity = targetEmissive;
        if (worn) {
          smat.emissive.set('#F59E0B');
        } else {
          const tier = desk?.pcTier || 1;
          smat.emissive.set(tier >= 4 ? '#22D3EE' : '#8FE32E');
        }
      }
    }

    // Update burst particles
    for (const p of this.burstPool) {
      if (p.life > 0) {
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.life = 0;
          p.mesh.visible = false;
        } else {
          p.vel.y -= 6.5 * dt;
          p.mesh.position.addScaledVector(p.vel, dt);
          (p.mesh.material as THREE.MeshBasicMaterial).opacity = 1 - p.life / p.maxLife;
        }
      }
    }

    this.updateWalkingDevs(dt, elapsed);

    if (this.decorAnim.aiCoreOrb) {
      this.decorAnim.aiCoreOrb.rotation.y += dt * 1.1;
      this.decorAnim.aiCoreOrb.position.y = 1.02 + Math.sin(elapsed * 2.4) * 0.05;
    }
    this.decorAnim.aiRings.forEach((ring, idx) => {
      ring.rotation.z += dt * (0.9 + idx * 0.45);
      ring.rotation.x += dt * 0.35;
    });
    this.decorAnim.serverLeds.forEach((led, idx) => {
      const mat = led.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = isWorking ? 0.55 + Math.abs(Math.sin(elapsed * 6 + idx)) * 0.8 : 0.35;
    });

    // Ping-pong ball & paddles animation
    if (this.decorAnim.pingPongBall) {
      const ppSpeed = celebration ? 5.2 : 3.2;
      const t = elapsed * ppSpeed;
      const z = Math.sin(t) * 0.54;
      const x = Math.sin(t * 0.5) * 0.16;
      const y = 0.77 + Math.abs(Math.cos(t)) * 0.18;
      this.decorAnim.pingPongBall.position.set(x, y, z);
      if (this.decorAnim.pingPongPaddles.length >= 2) {
        this.decorAnim.pingPongPaddles[0].position.x = x * 0.8;
        this.decorAnim.pingPongPaddles[0].rotation.z = Math.sin(t) * 0.25;
        this.decorAnim.pingPongPaddles[1].position.x = x * 0.8;
        this.decorAnim.pingPongPaddles[1].rotation.z = -Math.sin(t) * 0.25;
      }
    }

    // 3D Printer extruder nozzle scanning
    if (this.decorAnim.printerNozzle) {
      this.decorAnim.printerNozzle.position.x = Math.sin(elapsed * 3.8) * 0.09;
      this.decorAnim.printerNozzle.position.z = Math.cos(elapsed * 2.6) * 0.09;
      this.decorAnim.printerNozzle.position.y = 0.96 + Math.sin(elapsed * 1.2) * 0.04;
    }

    // Autonomous office robot patrolling perimeter
    if (this.decorAnim.robotGroup) {
      const tierSpec =
        OFFICE_TIERS.find((t) => t.tier === this.currentState.officeTier) || OFFICE_TIERS[0];
      const rx = tierSpec.width * 0.34;
      const rz = tierSpec.depth * 0.32;
      const ang = elapsed * 0.32;
      const nx = Math.cos(ang) * rx;
      const nz = Math.sin(ang) * rz;
      _vec3B.set(nx - this.decorAnim.robotGroup.position.x, 0, nz - this.decorAnim.robotGroup.position.z);
      if (_vec3B.lengthSq() > 0.00001) {
        this.decorAnim.robotGroup.rotation.y = Math.atan2(_vec3B.x, _vec3B.z);
      }
      this.decorAnim.robotGroup.position.set(nx, Math.sin(elapsed * 4) * 0.015, nz);
      if (this.decorAnim.robotRadar) {
        this.decorAnim.robotRadar.rotation.y += dt * 4.5;
      }
    }

    // Arcade CRT screen pulse
    this.decorAnim.arcadeScreens.forEach((mat, idx) => {
      mat.emissiveIntensity = (celebration ? 1.25 : 0.75) + Math.sin(elapsed * 6 + idx * 2) * 0.25;
    });

    // LED Market Ticker color tied to Live Economy
    if (this.decorAnim.tickerLedMat) {
      const phase = this.currentState.economyPhase;
      const col = phase === 'expansao' ? '#22C55E' : phase === 'recessao' ? '#EF4444' : '#38BDF8';
      this.decorAnim.tickerLedMat.color.set(col);
      this.decorAnim.tickerLedMat.emissive.set(col);
      this.decorAnim.tickerLedMat.emissiveIntensity = 0.75 + Math.abs(Math.sin(elapsed * 3.5)) * 0.45;
    }

    if (this.decorAnim.acFan) {
      this.decorAnim.acFan.rotation.x = Math.sin(elapsed * 1.1) * 0.28;
    }

    this.projectOverlays(dt);
    this.renderer.render(this.scene, this.camera);

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  private afterDraw(cb: () => void) {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    window.removeEventListener('resize', this.onResize);

    const canvas = this.renderer.domElement;
    canvas.removeEventListener('pointerdown', this.onPointerDown);
    canvas.removeEventListener('pointermove', this.onPointerMove);
    canvas.removeEventListener('pointerup', this.onPointerUp);

    this.controls.dispose();
    this.textures.dispose();
    this.envRT.dispose();

    this.officeGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else if (mesh.material) {
          mesh.material.dispose();
        }
      }
    });

    this.renderer.dispose();
    if (canvas.parentElement === this.container) {
      this.container.removeChild(canvas);
    }
  }
}
