import * as THREE from 'three';
import { FurnitureId, OfficeTheme } from '../types/game';
import { ProceduralTextureSet } from './proceduralTextures';

export interface AnimatedDeskRig {
  index: number;
  group: THREE.Group;
  hitbox: THREE.Mesh;
  seatedDevGroup: THREE.Group | null;
  leftArmPivot: THREE.Group | null;
  rightArmPivot: THREE.Group | null;
  headGroup: THREE.Group | null;
  screenMaterials: THREE.MeshStandardMaterial[];
  lampBulbMat: THREE.MeshStandardMaterial | null;
  calloutAnchor: THREE.Object3D;
  targetScale: number;
  currentScale: number;
}

export interface AnimatedDecorRig {
  aiRings: THREE.Mesh[];
  aiCoreOrb: THREE.Mesh | null;
  serverLeds: THREE.Mesh[];
  windowPaneMat: THREE.MeshStandardMaterial | null;
  pingPongBall: THREE.Mesh | null;
  pingPongPaddles: THREE.Mesh[];
  printerNozzle: THREE.Mesh | null;
  robotGroup: THREE.Group | null;
  robotRadar: THREE.Mesh | null;
  arcadeScreens: THREE.MeshStandardMaterial[];
  tickerLedMat: THREE.MeshStandardMaterial | null;
  acFan: THREE.Mesh | null;
}

export interface WalkerRig {
  group: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  shirtMat: THREE.MeshStandardMaterial;
}

const WALL_PALETTES: Record<OfficeTheme['wallTone'], { back: string; left: string }> = {
  cream: { back: '#EAE5DC', left: '#DFD9CF' },
  ice: { back: '#EFF4FA', left: '#E2E9F2' },
  mist: { back: '#E2ECF7', left: '#D4E2F0' },
};

export function buildOfficeShell(
  width: number,
  depth: number,
  theme: OfficeTheme,
  textures: ProceduralTextureSet,
  wallHitboxes: THREE.Mesh[],
): { group: THREE.Group; windowPaneMat: THREE.MeshStandardMaterial } {
  const group = new THREE.Group();
  textures.woodFloor.repeat.set(width / 1.8, depth / 1.8);
  textures.woodBump.repeat.set(width / 1.8, depth / 1.8);

  const floorThickness = 0.22;
  const floorGeo = new THREE.BoxGeometry(width, floorThickness, depth);
  const floorTopMat = new THREE.MeshStandardMaterial({
    map: textures.woodFloor,
    bumpMap: textures.woodBump,
    bumpScale: 0.012,
    roughness: 0.62,
    metalness: 0.04,
  });
  const floorEdgeMat = new THREE.MeshStandardMaterial({
    color: theme.woodTone === 'walnut' ? '#5E3B23' : '#A67540',
    roughness: 0.72,
    metalness: 0.05,
  });
  const floorMesh = new THREE.Mesh(floorGeo, [
    floorEdgeMat,
    floorEdgeMat,
    floorTopMat,
    floorEdgeMat,
    floorEdgeMat,
    floorEdgeMat,
  ]);
  floorMesh.position.set(0, -floorThickness / 2, 0);
  floorMesh.receiveShadow = true;
  group.add(floorMesh);

  const plinthGeo = new THREE.BoxGeometry(width + 0.16, 0.12, depth + 0.16);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: '#D5DBE5',
    roughness: 0.85,
    metalness: 0.02,
  });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.set(0, -floorThickness - 0.06, 0);
  plinth.receiveShadow = true;
  group.add(plinth);

  const rugW = width * 0.48;
  const rugD = depth * 0.48;
  const rugGeo = new THREE.BoxGeometry(rugW, 0.025, rugD);
  const rugMat = new THREE.MeshStandardMaterial({
    map: textures.rugTexture,
    roughness: 0.92,
    metalness: 0.0,
  });
  const rug = new THREE.Mesh(rugGeo, rugMat);
  rug.position.set(0, 0.015, 0.1);
  rug.receiveShadow = true;
  group.add(rug);

  const wallHeight = 3.2;
  const wallThickness = 0.18;
  const wPal = WALL_PALETTES[theme.wallTone];

  const backWallMat = new THREE.MeshStandardMaterial({
    color: wPal.back,
    roughness: 0.86,
    metalness: 0.02,
  });
  const leftWallMat = new THREE.MeshStandardMaterial({
    color: wPal.left,
    roughness: 0.88,
    metalness: 0.02,
  });
  const baseboardMat = new THREE.MeshStandardMaterial({
    color: '#F8FAFC',
    roughness: 0.5,
    metalness: 0.05,
  });

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width + wallThickness, wallHeight, wallThickness),
    backWallMat,
  );
  backWall.position.set(
    -wallThickness / 2,
    wallHeight / 2 - floorThickness,
    -depth / 2 - wallThickness / 2,
  );
  backWall.receiveShadow = true;
  backWall.castShadow = true;
  group.add(backWall);

  const backBaseboard = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.02, 0.16, 0.04),
    baseboardMat,
  );
  backBaseboard.position.set(0, 0.08, -depth / 2 + 0.02);
  backBaseboard.receiveShadow = true;
  group.add(backBaseboard);

  const leftWall = new THREE.Mesh(
    new THREE.BoxGeometry(wallThickness, wallHeight, depth),
    leftWallMat,
  );
  leftWall.position.set(-width / 2 - wallThickness / 2, wallHeight / 2 - floorThickness, 0);
  leftWall.receiveShadow = true;
  leftWall.castShadow = true;
  group.add(leftWall);

  const leftBaseboard = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.16, depth),
    baseboardMat,
  );
  leftBaseboard.position.set(-width / 2 + 0.02, 0.08, 0);
  leftBaseboard.receiveShadow = true;
  group.add(leftBaseboard);

  const frameMat = new THREE.MeshStandardMaterial({
    color: '#CBD5E1',
    roughness: 0.35,
    metalness: 0.45,
  });
  const windowPaneMat = new THREE.MeshStandardMaterial({
    color: '#DBEAFE',
    emissive: '#E0F2FE',
    emissiveIntensity: 0.35,
    roughness: 0.15,
    metalness: 0.1,
  });
  const winW = Math.min(2.1, width * 0.34);
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(winW, 1.35, 0.06), frameMat);
  winFrame.position.set(width * 0.14, 1.75, -depth / 2 + 0.01);
  group.add(winFrame);

  const winPane = new THREE.Mesh(new THREE.BoxGeometry(winW - 0.12, 1.22, 0.07), windowPaneMat);
  winPane.position.copy(winFrame.position);
  group.add(winPane);

  if (width >= 10.5) {
    const winFrame2 = new THREE.Mesh(new THREE.BoxGeometry(winW * 0.9, 1.35, 0.06), frameMat);
    winFrame2.position.set(-width * 0.24, 1.75, -depth / 2 + 0.01);
    group.add(winFrame2);

    const winPane2 = new THREE.Mesh(new THREE.BoxGeometry(winW * 0.9 - 0.12, 1.22, 0.07), windowPaneMat);
    winPane2.position.copy(winFrame2.position);
    group.add(winPane2);
  }

  const wallProxy = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.5, 1.6, 0.4),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  wallProxy.position.set(width * 0.14, 1.6, -depth / 2 + 0.1);
  wallProxy.layers.set(1);
  wallProxy.userData = { actionType: 'upgrade_office' };
  group.add(wallProxy);
  wallHitboxes.push(wallProxy);

  return { group, windowPaneMat };
}

export function buildDeskStation(
  index: number,
  pcTier: number,
  shirtColor: string | null,
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean,
): AnimatedDeskRig {
  const root = new THREE.Group();

  const shadowGeo = new THREE.PlaneGeometry(1.75, 1.65);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadow,
    transparent: true,
    depthWrite: false,
    opacity: 0.55,
  });
  const contactPlane = new THREE.Mesh(shadowGeo, shadowMat);
  contactPlane.rotation.x = -Math.PI / 2;
  contactPlane.position.y = 0.025;
  root.add(contactPlane);

  // 1. Desk
  const deskGroup = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    color: pcTier >= 4 ? '#9A6B3F' : '#8A5A32',
    roughness: 0.58,
    metalness: 0.04,
  });
  const drawerDarkMat = new THREE.MeshStandardMaterial({
    color: '#6E4524',
    roughness: 0.65,
    metalness: 0.04,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#B8C2CE',
    roughness: 0.3,
    metalness: 0.72,
  });

  const top = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.07, 0.72), woodMat);
  top.position.set(0, 0.72, 0);
  top.castShadow = true;
  top.receiveShadow = true;
  deskGroup.add(top);

  const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.64, 0.64), drawerDarkMat);
  cabinet.position.set(0.44, 0.36, 0);
  cabinet.castShadow = true;
  cabinet.receiveShadow = true;
  deskGroup.add(cabinet);

  for (let d = 0; d < 3; d++) {
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.03), woodMat);
    face.position.set(0.44, 0.18 + d * 0.19, 0.32);
    deskGroup.add(face);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 0.03), steelMat);
    handle.position.set(0.44, 0.18 + d * 0.19, 0.34);
    deskGroup.add(handle);
  }

  const legGeo = new THREE.BoxGeometry(0.06, 0.68, 0.06);
  [
    [-0.58, -0.28],
    [-0.58, 0.28],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, steelMat);
    leg.position.set(lx, 0.34, lz);
    leg.castShadow = true;
    deskGroup.add(leg);
  });

  const foot1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.06), steelMat);
  foot1.position.set(0.44, 0.02, 0.27);
  deskGroup.add(foot1);

  const periphMat = new THREE.MeshStandardMaterial({
    color: pcTier >= 3 ? '#1E293B' : '#F1F5F9',
    roughness: 0.4,
    metalness: 0.15,
  });
  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.022, 0.13), periphMat);
  keyboard.position.set(-0.1, 0.768, 0.14);
  keyboard.castShadow = true;
  deskGroup.add(keyboard);

  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.02, 0.095), periphMat);
  mouse.position.set(0.16, 0.768, 0.15);
  deskGroup.add(mouse);

  // Desk Lamp (glows warmly during sunset & night!)
  const lampGroup = new THREE.Group();
  lampGroup.position.set(-0.5, 0.755, -0.18);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.025, 10), steelMat);
  lampGroup.add(lampBase);
  const lampNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.26, 8), steelMat);
  lampNeck.position.y = 0.13;
  lampGroup.add(lampNeck);
  const lampShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.075, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.4, metalness: 0.4 }),
  );
  lampShade.position.set(0.04, 0.26, 0.02);
  lampShade.rotation.z = -0.35;
  lampGroup.add(lampShade);
  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: '#FEF3C7',
    emissive: '#FBBF24',
    emissiveIntensity: 0.15,
    roughness: 0.2,
  });
  const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), lampBulbMat);
  lampBulb.position.set(0.05, 0.23, 0.02);
  lampGroup.add(lampBulb);
  deskGroup.add(lampGroup);

  if (pcTier >= 2) {
    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.034, 0.085, 12),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.25, metalness: 0.08 }),
    );
    mug.position.set(-0.42, 0.798, 0.17);
    mug.castShadow = true;
    deskGroup.add(mug);
  }

  root.add(deskGroup);

  // 2. Computer Rig
  const pcGroup = new THREE.Group();
  const bezelMat = new THREE.MeshStandardMaterial({
    color: pcTier >= 4 ? '#0F172A' : '#1E293B',
    roughness: 0.35,
    metalness: 0.35,
  });
  const standMat = new THREE.MeshStandardMaterial({
    color: pcTier >= 3 ? '#64748B' : '#334155',
    roughness: 0.28,
    metalness: 0.75,
  });
  const screenTex = textures.screenTextures[pcTier] || textures.screenTextures[1];
  const screenMaterials: THREE.MeshStandardMaterial[] = [];

  const makeScreenMat = () => {
    const mat = new THREE.MeshStandardMaterial({
      map: screenTex,
      emissive: new THREE.Color(pcTier >= 4 ? '#22D3EE' : '#8FE32E'),
      emissiveMap: screenTex,
      emissiveIntensity: shirtColor ? 0.55 : 0.16,
      roughness: 0.2,
      metalness: 0.05,
    });
    screenMaterials.push(mat);
    return mat;
  };

  if (pcTier === 1 || pcTier === 2) {
    const monW = pcTier === 1 ? 0.58 : 0.76;
    const monH = pcTier === 1 ? 0.36 : 0.4;
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.18, 0.05), standMat);
    neck.position.set(-0.08, 0.84, -0.18);
    pcGroup.add(neck);

    const base = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.025, 0.16), standMat);
    base.position.set(-0.08, 0.768, -0.16);
    pcGroup.add(base);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(monW, monH, 0.045), bezelMat);
    frame.position.set(-0.08, 1.06, -0.15);
    frame.castShadow = true;
    pcGroup.add(frame);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(monW - 0.05, monH - 0.05), makeScreenMat());
    screen.position.set(-0.08, 1.06, -0.126);
    pcGroup.add(screen);

    if (pcTier === 2) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.32), bezelMat);
      tower.position.set(0.44, 0.92, -0.1);
      tower.castShadow = true;
      pcGroup.add(tower);

      const ledBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, 0.26, 0.02),
        new THREE.MeshStandardMaterial({ color: '#8FE32E', emissive: '#8FE32E', emissiveIntensity: 0.9 }),
      );
      ledBar.position.set(0.37, 0.92, 0.062);
      pcGroup.add(ledBar);
    }
  } else if (pcTier === 3 || pcTier === 4) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.04), standMat);
    arm.position.set(-0.08, 1.02, -0.2);
    pcGroup.add(arm);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.3, 10), standMat);
    pole.position.set(-0.08, 0.9, -0.21);
    pcGroup.add(pole);

    const angles = [0.18, -0.18];
    const offsets = [-0.28, 0.14];
    offsets.forEach((ox, idx) => {
      const mGroup = new THREE.Group();
      mGroup.position.set(ox, 1.06, -0.14);
      mGroup.rotation.y = angles[idx];

      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.31, 0.036), bezelMat);
      frame.castShadow = true;
      mGroup.add(frame);

      const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.27), makeScreenMat());
      screen.position.z = 0.02;
      mGroup.add(screen);

      pcGroup.add(mGroup);
    });

    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.4, 0.36), bezelMat);
    tower.position.set(0.47, 0.95, -0.09);
    tower.castShadow = true;
    pcGroup.add(tower);

    const accentColor = pcTier === 4 ? '#06B6D4' : '#22C55E';
    const gpuStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.03, 0.02),
      new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 1.1 }),
    );
    gpuStrip.position.set(0.47, 1.04, 0.092);
    pcGroup.add(gpuStrip);
  } else {
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.07, 0.28, 12), standMat);
    stand.position.set(-0.05, 0.89, -0.18);
    pcGroup.add(stand);

    const panelOffsets = [-0.36, -0.05, 0.26];
    const panelAngles = [0.32, 0, -0.32];
    panelOffsets.forEach((ox, idx) => {
      const pGroup = new THREE.Group();
      pGroup.position.set(ox, 1.08, idx === 1 ? -0.16 : -0.11);
      pGroup.rotation.y = panelAngles[idx];

      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.03), bezelMat);
      frame.castShadow = true;
      pGroup.add(frame);

      const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.3), makeScreenMat());
      screen.position.z = 0.017;
      pGroup.add(screen);

      pcGroup.add(pGroup);
    });

    const qCube = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.26, 0.2),
      new THREE.MeshPhysicalMaterial({
        color: '#8B5CF6',
        emissive: '#6D28D9',
        emissiveIntensity: 0.45,
        roughness: 0.15,
        metalness: 0.4,
        clearcoat: isSoftwareGl ? 0 : 1,
      }),
    );
    qCube.position.set(0.48, 0.89, -0.1);
    qCube.castShadow = true;
    pcGroup.add(qCube);
  }

  root.add(pcGroup);

  // 3. Chair
  const chairGroup = new THREE.Group();
  chairGroup.position.set(-0.06, 0, 0.52);
  const chairMetalMat = new THREE.MeshStandardMaterial({ color: '#64748B', roughness: 0.35, metalness: 0.65 });
  const fabricMat = new THREE.MeshStandardMaterial({ color: '#788496', roughness: 0.85, metalness: 0.05 });

  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.24), chairMetalMat);
    arm.position.set(Math.sin(angle) * 0.11, 0.07, Math.cos(angle) * 0.11);
    arm.rotation.y = angle;
    chairGroup.add(arm);

    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.03, 10), bezelMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(Math.sin(angle) * 0.22, 0.032, Math.cos(angle) * 0.22);
    chairGroup.add(wheel);
  }

  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.32, 10), chairMetalMat);
  piston.position.y = 0.23;
  chairGroup.add(piston);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.4), fabricMat);
  seat.position.y = 0.41;
  seat.castShadow = true;
  chairGroup.add(seat);

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.38, 0.05), chairMetalMat);
  spine.position.set(0, 0.58, 0.2);
  chairGroup.add(spine);

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.36, 0.07), fabricMat);
  backrest.position.set(0, 0.72, 0.18);
  backrest.castShadow = true;
  chairGroup.add(backrest);

  root.add(chairGroup);

  // 4. Seated Developer
  let seatedDevGroup: THREE.Group | null = null;
  let leftArmPivot: THREE.Group | null = null;
  let rightArmPivot: THREE.Group | null = null;
  let headGroup: THREE.Group | null = null;

  if (shirtColor) {
    seatedDevGroup = new THREE.Group();
    seatedDevGroup.position.set(-0.06, 0.45, 0.47);

    const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.72, metalness: 0.05 });
    const skinMat = new THREE.MeshStandardMaterial({ color: '#E5B28A', roughness: 0.65, metalness: 0.02 });
    const hairMat = new THREE.MeshStandardMaterial({ color: '#2B1E1A', roughness: 0.85, metalness: 0.02 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.85, metalness: 0.05 });

    const thighs = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.26), pantsMat);
    thighs.position.set(0, 0.04, -0.1);
    seatedDevGroup.add(thighs);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.2), shirtMat);
    torso.position.set(0, 0.25, 0.02);
    torso.castShadow = true;
    seatedDevGroup.add(torso);

    headGroup = new THREE.Group();
    headGroup.position.set(0, 0.56, 0);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 14), skinMat);
    head.castShadow = true;
    headGroup.add(head);

    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.142, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
      hairMat,
    );
    hair.position.y = 0.015;
    hair.rotation.x = -0.18;
    headGroup.add(hair);
    seatedDevGroup.add(headGroup);

    leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.18, 0.36, 0);
    const lUpper = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.28), shirtMat);
    lUpper.position.set(0, -0.04, -0.14);
    lUpper.castShadow = true;
    leftArmPivot.add(lUpper);
    const lHand = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.07, 0.08), skinMat);
    lHand.position.set(0.03, -0.04, -0.28);
    leftArmPivot.add(lHand);
    seatedDevGroup.add(leftArmPivot);

    rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.18, 0.36, 0);
    const rUpper = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.28), shirtMat);
    rUpper.position.set(0, -0.04, -0.14);
    rUpper.castShadow = true;
    rightArmPivot.add(rUpper);
    const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.07, 0.08), skinMat);
    rHand.position.set(-0.03, -0.04, -0.28);
    rightArmPivot.add(rHand);
    seatedDevGroup.add(rightArmPivot);

    root.add(seatedDevGroup);
  }

  const calloutAnchor = new THREE.Object3D();
  calloutAnchor.position.set(0, 1.45, 0);
  root.add(calloutAnchor);

  const hitbox = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 1.45, 1.35),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  hitbox.position.set(0, 0.72, 0.12);
  hitbox.layers.set(1);
  hitbox.userData = { actionType: 'desk', deskIndex: index };
  root.add(hitbox);

  return {
    index,
    group: root,
    hitbox,
    seatedDevGroup,
    leftArmPivot,
    rightArmPivot,
    headGroup,
    screenMaterials,
    lampBulbMat,
    calloutAnchor,
    targetScale: 1,
    currentScale: 0.72,
  };
}

export function buildWalkerRig(textures: ProceduralTextureSet): WalkerRig {
  const group = new THREE.Group();
  group.visible = false;

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.75, 0.75),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.5,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.025;
  group.add(shadow);

  const shirtMat = new THREE.MeshStandardMaterial({ color: '#2563EB', roughness: 0.72 });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#E5B28A', roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#2B1E1A', roughness: 0.85 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.85 });

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.08, 0.42, 0);
  const lLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.4, 0.12), pantsMat);
  lLegMesh.position.y = -0.2;
  lLegMesh.castShadow = true;
  leftLeg.add(lLegMesh);
  group.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.08, 0.42, 0);
  const rLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.4, 0.12), pantsMat);
  rLegMesh.position.y = -0.2;
  rLegMesh.castShadow = true;
  rightLeg.add(rLegMesh);
  group.add(rightLeg);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.18), shirtMat);
  torso.position.y = 0.6;
  torso.castShadow = true;
  group.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), skinMat);
  head.position.y = 0.91;
  head.castShadow = true;
  group.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.137, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat,
  );
  hair.position.y = 0.925;
  hair.rotation.x = -0.15;
  group.add(hair);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.2, 0.72, 0);
  const lArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.3, 0.085), shirtMat);
  lArmMesh.position.y = -0.14;
  lArmMesh.castShadow = true;
  leftArm.add(lArmMesh);
  group.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.2, 0.72, 0);
  const rArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.3, 0.085), shirtMat);
  rArmMesh.position.y = -0.14;
  rArmMesh.castShadow = true;
  rightArm.add(rArmMesh);
  group.add(rightArm);

  return { group, leftArm, rightArm, leftLeg, rightLeg, shirtMat };
}

export function buildDecorProps(
  officeTier: number,
  width: number,
  depth: number,
  aiTier: number,
  aiActive: boolean,
  furniture: FurnitureId[],
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean,
  extraServerCapacity = 0,
  ipoDone = false,
): { group: THREE.Group; anim: AnimatedDecorRig } {
  const group = new THREE.Group();
  const anim: AnimatedDecorRig = {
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

  const addPlant = (px: number, pz: number, scale = 1) => {
    const plant = new THREE.Group();
    plant.position.set(px, 0, pz);
    plant.scale.setScalar(scale);

    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.16, 0.34, 14),
      new THREE.MeshStandardMaterial({ color: '#F1F5F9', roughness: 0.45, metalness: 0.05 }),
    );
    pot.position.y = 0.17;
    pot.castShadow = true;
    plant.add(pot);

    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 0.04, 12),
      new THREE.MeshStandardMaterial({ color: '#4B3621', roughness: 0.95 }),
    );
    soil.position.y = 0.33;
    plant.add(soil);

    const leafMat = new THREE.MeshStandardMaterial({
      color: '#22C55E',
      roughness: 0.52,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI * 2) / 6;
      const stem = new THREE.Group();
      stem.position.y = 0.35;
      stem.rotation.y = ang;
      stem.rotation.x = 0.42 + (i % 2) * 0.2;

      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.38, 6), leafMat);
      leaf.position.y = 0.22;
      leaf.scale.set(1.2, 1, 0.25);
      leaf.castShadow = true;
      stem.add(leaf);
      plant.add(stem);
    }
    group.add(plant);
  };

  addPlant(-width / 2 + 0.45, -depth / 2 + 0.45, 0.95);

  if (officeTier >= 2) {
    addPlant(width / 2 - 0.48, -depth / 2 + 0.48, 1.05);

    const boardGroup = new THREE.Group();
    boardGroup.position.set(-width / 2 + 0.1, 1.65, -0.3);
    boardGroup.rotation.y = Math.PI / 2;

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.96, 0.05),
      new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.35, metalness: 0.55 }),
    );
    frame.castShadow = true;
    boardGroup.add(frame);

    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(1.4, 0.86),
      new THREE.MeshStandardMaterial({ map: textures.whiteboardTexture, roughness: 0.4 }),
    );
    face.position.z = 0.028;
    boardGroup.add(face);
    group.add(boardGroup);
  }

  if (officeTier >= 3 || extraServerCapacity > 0) {
    const rack = new THREE.Group();
    rack.position.set(-width / 2 + 0.52, 0, depth / 2 - 0.65);

    const rackH = officeTier >= 3 ? 1.55 : 1.02;
    const blades = officeTier >= 3 ? 5 : 3;
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, rackH, 0.58),
      new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.4, metalness: 0.65 }),
    );
    body.position.y = rackH / 2;
    body.castShadow = true;
    rack.add(body);

    for (let s = 0; s < blades; s++) {
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.14, 0.04),
        new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.5, metalness: 0.5 }),
      );
      blade.position.set(0, 0.24 + s * 0.24, 0.29);
      rack.add(blade);

      const led = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.03, 0.02),
        new THREE.MeshStandardMaterial({
          color: extraServerCapacity >= 30 ? '#38BDF8' : s % 2 === 0 ? '#22C55E' : '#38BDF8',
          emissive: extraServerCapacity >= 30 ? '#38BDF8' : s % 2 === 0 ? '#22C55E' : '#38BDF8',
          emissiveIntensity: 0.95,
        }),
      );
      led.position.set(0.16, 0.24 + s * 0.24, 0.315);
      rack.add(led);
      anim.serverLeds.push(led);
    }
    group.add(rack);
  }

  if (ipoDone) {
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.42, 0.05),
      new THREE.MeshStandardMaterial({
        color: '#F59E0B',
        emissive: '#D97706',
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.85,
      }),
    );
    plaque.position.set(-width * 0.18, 2.05, -depth / 2 + 0.04);
    group.add(plaque);
  }

  // --- PURCHASABLE 3D FURNITURE ---
  if (furniture.includes('espresso') || officeTier >= 3) {
    const coffee = new THREE.Group();
    coffee.position.set(width / 2 - 0.62, 0, -depth / 2 + 0.65);
    const counter = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.74, 0.5),
      new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.45, metalness: 0.08 }),
    );
    counter.position.y = 0.37;
    counter.castShadow = true;
    coffee.add(counter);

    const machine = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.34, 0.26),
      new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.28, metalness: 0.75 }),
    );
    machine.position.set(-0.1, 0.91, 0);
    machine.castShadow = true;
    coffee.add(machine);

    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.035, 0.08, 10),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.25 }),
    );
    cup.position.set(0.2, 0.78, 0.06);
    coffee.add(cup);
    group.add(coffee);
  }

  if (furniture.includes('fridge')) {
    const fridge = new THREE.Group();
    fridge.position.set(-width / 2 + 0.42, 0, -depth / 2 + 1.15);
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.95, 0.44),
      new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.3, metalness: 0.55 }),
    );
    body.position.y = 0.475;
    body.castShadow = true;
    fridge.add(body);

    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.65),
      new THREE.MeshStandardMaterial({
        color: '#BAE6FD',
        emissive: '#38BDF8',
        emissiveIntensity: 0.45,
        roughness: 0.15,
      }),
    );
    glass.position.set(0.235, 0.5, 0);
    glass.rotation.y = Math.PI / 2;
    fridge.add(glass);
    group.add(fridge);
  }

  if (furniture.includes('sofa')) {
    const sofa = new THREE.Group();
    sofa.position.set(width / 2 - 0.78, 0, depth / 2 - 0.62);
    sofa.rotation.y = -Math.PI / 4;
    const cushionMat = new THREE.MeshStandardMaterial({ color: '#3B82F6', roughness: 0.85 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.26, 0.56), cushionMat);
    base.position.y = 0.2;
    base.castShadow = true;
    sofa.add(base);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.38, 0.14), cushionMat);
    back.position.set(0, 0.42, -0.21);
    back.castShadow = true;
    sofa.add(back);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.56), cushionMat);
    armL.position.set(-0.52, 0.32, 0);
    sofa.add(armL);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.56), cushionMat);
    armR.position.set(0.52, 0.32, 0);
    sofa.add(armR);
    group.add(sofa);
  }

  if (furniture.includes('ac_unit')) {
    const acGroup = new THREE.Group();
    acGroup.position.set(-width * 0.22, 2.55, -depth / 2 + 0.12);
    const ac = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.28, 0.22),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.3, metalness: 0.15 }),
    );
    ac.castShadow = true;
    acGroup.add(ac);

    const louver = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.04, 0.05),
      new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.4, metalness: 0.4 }),
    );
    louver.position.set(0, -0.09, 0.11);
    acGroup.add(louver);
    anim.acFan = louver;

    const acLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.025, 0.02),
      new THREE.MeshStandardMaterial({ color: '#22C55E', emissive: '#22C55E', emissiveIntensity: 0.9 }),
    );
    acLed.position.set(0.46, 0.06, 0.115);
    acGroup.add(acLed);
    group.add(acGroup);
  }

  if (furniture.includes('pingpong')) {
    const pp = new THREE.Group();
    pp.position.set(width / 2 - 1.1, 0, 0.15);
    const table = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.06, 1.45),
      new THREE.MeshStandardMaterial({ color: '#15803D', roughness: 0.55 }),
    );
    table.position.y = 0.68;
    table.castShadow = true;
    pp.add(table);
    const net = new THREE.Mesh(
      new THREE.BoxGeometry(0.94, 0.1, 0.02),
      new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.7 }),
    );
    net.position.y = 0.76;
    pp.add(net);
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.66, 0.8),
      new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.45, metalness: 0.5 }),
    );
    leg.position.y = 0.33;
    pp.add(leg);

    const paddleA = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.02, 12),
      new THREE.MeshStandardMaterial({ color: '#EF4444', roughness: 0.5 }),
    );
    paddleA.rotation.x = Math.PI / 2;
    paddleA.position.set(0, 0.82, -0.62);
    pp.add(paddleA);
    anim.pingPongPaddles.push(paddleA);

    const paddleB = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.02, 12),
      new THREE.MeshStandardMaterial({ color: '#3B82F6', roughness: 0.5 }),
    );
    paddleB.rotation.x = Math.PI / 2;
    paddleB.position.set(0, 0.82, 0.62);
    pp.add(paddleB);
    anim.pingPongPaddles.push(paddleB);

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 10, 10),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: '#FEF08A', emissiveIntensity: 0.25, roughness: 0.25 }),
    );
    ball.position.set(0, 0.86, 0);
    pp.add(ball);
    anim.pingPongBall = ball;

    group.add(pp);
  }

  if (furniture.includes('printer3d')) {
    const p3 = new THREE.Group();
    p3.position.set(-width / 2 + 0.55, 0, -depth / 2 + 1.9);
    const stand = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.68, 0.5),
      new THREE.MeshStandardMaterial({ color: '#E2E8F0', roughness: 0.5 }),
    );
    stand.position.y = 0.34;
    stand.castShadow = true;
    p3.add(stand);
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.42, 0.38),
      new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.35, metalness: 0.6 }),
    );
    frame.position.y = 0.89;
    frame.castShadow = true;
    p3.add(frame);
    const glow = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.18, 0.24),
      new THREE.MeshStandardMaterial({ color: '#38BDF8', emissive: '#38BDF8', emissiveIntensity: 0.8 }),
    );
    glow.position.y = 0.86;
    p3.add(glow);

    const nozzle = new THREE.Mesh(
      new THREE.ConeGeometry(0.035, 0.09, 8),
      new THREE.MeshStandardMaterial({ color: '#FACC15', emissive: '#F59E0B', emissiveIntensity: 0.7, metalness: 0.7, roughness: 0.2 }),
    );
    nozzle.rotation.x = Math.PI;
    nozzle.position.set(0, 1.0, 0);
    p3.add(nozzle);
    anim.printerNozzle = nozzle;
    group.add(p3);
  }

  if (furniture.includes('arcade_zone')) {
    const arc = new THREE.Group();
    arc.position.set(width / 2 - 0.62, 0, -depth / 2 + 1.95);
    const cabColors = ['#7C3AED', '#0EA5E9'];
    cabColors.forEach((col, idx) => {
      const cab = new THREE.Group();
      cab.position.set(0, 0, idx * 0.62);
      cab.rotation.y = -Math.PI / 2;

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 1.28, 0.46),
        new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.38, metalness: 0.45 }),
      );
      body.position.y = 0.64;
      body.castShadow = true;
      cab.add(body);

      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.14, 0.48),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.55, roughness: 0.3 }),
      );
      trim.position.y = 1.22;
      cab.add(trim);

      const scrMat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.9,
        roughness: 0.15,
      });
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.28), scrMat);
      scr.position.set(0, 0.92, 0.235);
      cab.add(scr);
      anim.arcadeScreens.push(scrMat);

      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.08, 0.18),
        new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.45 }),
      );
      deck.position.set(0, 0.72, 0.27);
      cab.add(deck);

      const stick = new THREE.Mesh(
        new THREE.SphereGeometry(0.026, 8, 8),
        new THREE.MeshStandardMaterial({ color: '#EF4444', roughness: 0.3 }),
      );
      stick.position.set(-0.1, 0.78, 0.3);
      cab.add(stick);

      arc.add(cab);
    });
    group.add(arc);
  }

  if (furniture.includes('meeting_pod')) {
    const pod = new THREE.Group();
    pod.position.set(-width / 2 + 0.95, 0, depth / 2 - 1.65);

    const floorPad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.88, 0.04, 20),
      new THREE.MeshStandardMaterial({ color: '#E2E8F0', roughness: 0.7 }),
    );
    floorPad.position.y = 0.02;
    floorPad.receiveShadow = true;
    pod.add(floorPad);

    const tableBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.24, 0.66, 12),
      new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.65, roughness: 0.35 }),
    );
    tableBase.position.y = 0.35;
    pod.add(tableBase);

    const tableTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.05, 20),
      new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.25, metalness: 0.1 }),
    );
    tableTop.position.y = 0.7;
    tableTop.castShadow = true;
    pod.add(tableTop);

    const holo = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.MeshStandardMaterial({ color: '#0EA5E9', emissive: '#0EA5E9', emissiveIntensity: 0.75, roughness: 0.2 }),
    );
    holo.position.y = 0.88;
    pod.add(holo);

    for (let c = 0; c < 3; c++) {
      const ang = (c * Math.PI * 2) / 3 + 0.3;
      const stool = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.15, 0.38, 12),
        new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.6 }),
      );
      stool.position.set(Math.cos(ang) * 0.68, 0.21, Math.sin(ang) * 0.68);
      stool.castShadow = true;
      pod.add(stool);
    }
    group.add(pod);
  }

  if (furniture.includes('led_ticker')) {
    const ticker = new THREE.Group();
    ticker.position.set(width * 0.05, 2.68, -depth / 2 + 0.08);
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.34, 0.08),
      new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.3, metalness: 0.65 }),
    );
    frame.castShadow = true;
    ticker.add(frame);

    const ledMat = new THREE.MeshStandardMaterial({
      color: '#22C55E',
      emissive: '#22C55E',
      emissiveIntensity: 0.95,
      roughness: 0.2,
    });
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(2.22, 0.2), ledMat);
    strip.position.z = 0.044;
    ticker.add(strip);
    anim.tickerLedMat = ledMat;
    group.add(ticker);
  }

  if (furniture.includes('robot_assistant')) {
    const bot = new THREE.Group();
    bot.position.set(0, 0, -depth * 0.25);

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.25, 0.14, 14),
      new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.4, metalness: 0.5 }),
    );
    base.position.y = 0.09;
    base.castShadow = true;
    bot.add(base);

    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.21, 0.44, 14),
      new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.28, metalness: 0.15 }),
    );
    body.position.y = 0.38;
    body.castShadow = true;
    bot.add(body);

    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.1, 0.12),
      new THREE.MeshStandardMaterial({ color: '#38BDF8', emissive: '#38BDF8', emissiveIntensity: 0.95 }),
    );
    visor.position.set(0, 0.5, 0.13);
    bot.add(visor);

    const tray = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.2, 0.03, 14),
      new THREE.MeshStandardMaterial({ color: '#CBD5E1', metalness: 0.6, roughness: 0.3 }),
    );
    tray.position.y = 0.62;
    bot.add(tray);

    const radar = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.04, 0.04),
      new THREE.MeshStandardMaterial({ color: '#8FE32E', emissive: '#8FE32E', emissiveIntensity: 0.9 }),
    );
    radar.position.y = 0.67;
    bot.add(radar);

    group.add(bot);
    anim.robotGroup = bot;
    anim.robotRadar = radar;
  }

  // AI Neural Core Pedestal
  if (aiActive && aiTier > 0) {
    const core = new THREE.Group();
    core.position.set(-width / 2 + 0.65, 0, 0.85);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.4, 0.62, 18),
      new THREE.MeshStandardMaterial({ color: '#F1F5F9', roughness: 0.35, metalness: 0.25 }),
    );
    pedestal.position.y = 0.31;
    pedestal.castShadow = true;
    core.add(pedestal);

    const aiColor = aiTier >= 4 ? '#8B5CF6' : aiTier >= 3 ? '#06B6D4' : '#8FE32E';
    const orbMat = new THREE.MeshPhysicalMaterial({
      color: aiColor,
      emissive: aiColor,
      emissiveIntensity: 0.75,
      roughness: 0.15,
      metalness: 0.25,
      clearcoat: isSoftwareGl ? 0 : 1,
    });
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 1), orbMat);
    orb.position.y = 1.02;
    core.add(orb);
    anim.aiCoreOrb = orb;

    for (let r = 0; r < Math.min(aiTier, 3); r++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.32 + r * 0.07, 0.016, 10, 32),
        new THREE.MeshStandardMaterial({
          color: aiColor,
          emissive: aiColor,
          emissiveIntensity: 0.9,
          roughness: 0.2,
          metalness: 0.7,
        }),
      );
      ring.position.y = 1.02;
      ring.rotation.x = Math.PI / 2 + r * 0.45;
      ring.rotation.y = r * 0.6;
      core.add(ring);
      anim.aiRings.push(ring);
    }

    group.add(core);
  }

  return { group, anim };
}
