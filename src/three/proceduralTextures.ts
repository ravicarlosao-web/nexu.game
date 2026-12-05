import * as THREE from 'three';
import { OfficeTheme } from '../types/game';

export interface ProceduralTextureSet {
  woodFloor: THREE.CanvasTexture;
  woodBump: THREE.CanvasTexture;
  rugTexture: THREE.CanvasTexture;
  screenTextures: Record<number, THREE.CanvasTexture>;
  whiteboardTexture: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  updateThemeTextures: (theme: OfficeTheme) => void;
  dispose: () => void;
}

const WOOD_PALETTES: Record<OfficeTheme['woodTone'], { base: string; tones: string[]; seam: string }> = {
  oak: {
    base: '#C9965B',
    tones: ['#CE9B60', '#C48E53', '#D2A167', '#BE874B', '#C9955A'],
    seam: 'rgba(115, 72, 30, 0.28)',
  },
  walnut: {
    base: '#7F5234',
    tones: ['#845638', '#774B2F', '#8C5D3D', '#70452A', '#7D5033'],
    seam: 'rgba(48, 26, 12, 0.38)',
  },
  bamboo: {
    base: '#DDBB82',
    tones: ['#E2C18B', '#D5B278', '#E7C893', '#CFA96E', '#DAB77D'],
    seam: 'rgba(138, 102, 48, 0.24)',
  },
};

const RUG_PALETTES: Record<OfficeTheme['rugTone'], { bg: string; border: string }> = {
  slate: { bg: '#C9CFD9', border: '#B4BCC9' },
  mint: { bg: '#BFE3D2', border: '#9CCEB6' },
  navy: { bg: '#9AA8BD', border: '#7B8CA6' },
};

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  const aniso = Math.max(1, Math.min(maxAnisotropy, 8));

  const woodCanvas = document.createElement('canvas');
  woodCanvas.width = 512;
  woodCanvas.height = 512;
  const woodFloor = new THREE.CanvasTexture(woodCanvas);
  woodFloor.colorSpace = THREE.SRGBColorSpace;
  woodFloor.wrapS = THREE.RepeatWrapping;
  woodFloor.wrapT = THREE.RepeatWrapping;
  woodFloor.repeat.set(3, 3);
  woodFloor.anisotropy = aniso;

  const drawWood = (tone: OfficeTheme['woodTone']) => {
    const pal = WOOD_PALETTES[tone];
    const wctx = woodCanvas.getContext('2d')!;
    wctx.fillStyle = pal.base;
    wctx.fillRect(0, 0, 512, 512);

    const plankRows = 8;
    const plankH = 512 / plankRows;
    for (let row = 0; row < plankRows; row++) {
      const y = row * plankH;
      const offset = (row % 2) * 140;
      const cols = 3;
      const colW = 512 / cols;
      for (let col = -1; col <= cols; col++) {
        const x = col * colW + offset;
        wctx.fillStyle = pal.tones[(row * 3 + col + 10) % pal.tones.length];
        wctx.fillRect(x, y + 1, colW - 2, plankH - 2);

        wctx.strokeStyle = 'rgba(60, 35, 14, 0.14)';
        wctx.lineWidth = 1.2;
        for (let g = 0; g < 4; g++) {
          const gy = y + 10 + g * 13;
          wctx.beginPath();
          wctx.moveTo(x + 4, gy);
          wctx.bezierCurveTo(
            x + colW * 0.35,
            gy + (g % 2 === 0 ? 2 : -2),
            x + colW * 0.65,
            gy + (g % 2 === 0 ? -2 : 2),
            x + colW - 6,
            gy,
          );
          wctx.stroke();
        }
      }
      wctx.fillStyle = pal.seam;
      wctx.fillRect(0, y, 512, 2);
    }
    woodFloor.needsUpdate = true;
  };
  drawWood('oak');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 256;
  bumpCanvas.height = 256;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 8; row++) {
    bctx.fillStyle = '#404040';
    bctx.fillRect(0, row * 32, 256, 2);
  }
  const woodBump = new THREE.CanvasTexture(bumpCanvas);
  woodBump.wrapS = THREE.RepeatWrapping;
  woodBump.wrapT = THREE.RepeatWrapping;
  woodBump.repeat.set(3, 3);

  const rugCanvas = document.createElement('canvas');
  rugCanvas.width = 256;
  rugCanvas.height = 256;
  const rugTexture = new THREE.CanvasTexture(rugCanvas);
  rugTexture.colorSpace = THREE.SRGBColorSpace;
  rugTexture.anisotropy = aniso;

  const drawRug = (tone: OfficeTheme['rugTone']) => {
    const pal = RUG_PALETTES[tone];
    const rctx = rugCanvas.getContext('2d')!;
    rctx.fillStyle = pal.bg;
    rctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) {
      rctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.06)';
      rctx.fillRect(0, y, 256, 2);
    }
    rctx.strokeStyle = pal.border;
    rctx.lineWidth = 8;
    rctx.strokeRect(4, 4, 248, 248);
    rugTexture.needsUpdate = true;
  };
  drawRug('slate');

  // Monitor Screen Textures per Tier
  const screenTextures: Record<number, THREE.CanvasTexture> = {};
  const screenConfigs: Record<number, { bg: string; bar: string; lineA: string; lineB: string }> = {
    1: { bg: '#9CE840', bar: '#7CC722', lineA: '#E9FCD0', lineB: '#5B9A12' },
    2: { bg: '#8CE232', bar: '#1E293B', lineA: '#F1FCE2', lineB: '#38BDF8' },
    3: { bg: '#162521', bar: '#10B981', lineA: '#8FE32E', lineB: '#34D399' },
    4: { bg: '#0F172A', bar: '#06B6D4', lineA: '#22D3EE', lineB: '#A3E635' },
    5: { bg: '#14112E', bar: '#8B5CF6', lineA: '#38BDF8', lineB: '#C084FC' },
  };

  for (let tier = 1; tier <= 5; tier++) {
    const cfg = screenConfigs[tier];
    const sc = document.createElement('canvas');
    sc.width = 256;
    sc.height = 160;
    const sctx = sc.getContext('2d')!;
    sctx.fillStyle = cfg.bg;
    sctx.fillRect(0, 0, 256, 160);

    sctx.fillStyle = cfg.bar;
    sctx.fillRect(0, 0, 256, 20);

    for (let i = 0; i < 8; i++) {
      const y = 32 + i * 14;
      const indent = (i % 3) * 14 + 16;
      const w = 60 + ((i * 37) % 110);
      sctx.fillStyle = i % 2 === 0 ? cfg.lineA : cfg.lineB;
      sctx.fillRect(indent, y, w, 6);
    }

    if (tier >= 3) {
      sctx.fillStyle = 'rgba(255,255,255,0.1)';
      sctx.fillRect(168, 30, 72, 110);
      sctx.strokeStyle = cfg.lineA;
      sctx.lineWidth = 3;
      sctx.beginPath();
      sctx.moveTo(174, 120);
      sctx.lineTo(190, 96);
      sctx.lineTo(206, 105);
      sctx.lineTo(222, 62);
      sctx.lineTo(234, 46);
      sctx.stroke();
    }

    const tex = new THREE.CanvasTexture(sc);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = aniso;
    screenTextures[tier] = tex;
  }

  // Whiteboard Kanban Texture
  const wb = document.createElement('canvas');
  wb.width = 512;
  wb.height = 320;
  const wbctx = wb.getContext('2d')!;
  wbctx.fillStyle = '#F8FAFC';
  wbctx.fillRect(0, 0, 512, 320);
  wbctx.strokeStyle = '#CBD5E1';
  wbctx.lineWidth = 2;
  wbctx.beginPath();
  wbctx.moveTo(170, 24);
  wbctx.lineTo(170, 296);
  wbctx.moveTo(340, 24);
  wbctx.lineTo(340, 296);
  wbctx.stroke();

  const noteColors = ['#FEF08A', '#BBF7D0', '#BFDBFE', '#FDE68A', '#DDD6FE', '#A7F3D0'];
  for (let i = 0; i < 9; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    wbctx.fillStyle = noteColors[i % noteColors.length];
    wbctx.fillRect(28 + col * 170, 48 + row * 72, 110, 48);
    wbctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
    wbctx.fillRect(38 + col * 170, 60 + row * 72, 72, 6);
    wbctx.fillRect(38 + col * 170, 74 + row * 72, 50, 5);
  }
  const whiteboardTexture = new THREE.CanvasTexture(wb);
  whiteboardTexture.colorSpace = THREE.SRGBColorSpace;
  whiteboardTexture.anisotropy = aniso;

  // Soft Radial Contact Shadow Texture
  const cs = document.createElement('canvas');
  cs.width = 128;
  cs.height = 128;
  const csctx = cs.getContext('2d')!;
  const grad = csctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.36)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.14)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  csctx.fillStyle = grad;
  csctx.fillRect(0, 0, 128, 128);
  const contactShadow = new THREE.CanvasTexture(cs);

  let lastWood = 'oak';
  let lastRug = 'slate';

  return {
    woodFloor,
    woodBump,
    rugTexture,
    screenTextures,
    whiteboardTexture,
    contactShadow,
    updateThemeTextures: (theme: OfficeTheme) => {
      if (theme.woodTone !== lastWood) {
        lastWood = theme.woodTone;
        drawWood(theme.woodTone);
      }
      if (theme.rugTone !== lastRug) {
        lastRug = theme.rugTone;
        drawRug(theme.rugTone);
      }
    },
    dispose: () => {
      woodFloor.dispose();
      woodBump.dispose();
      rugTexture.dispose();
      Object.values(screenTextures).forEach((t) => t.dispose());
      whiteboardTexture.dispose();
      contactShadow.dispose();
    },
  };
}
