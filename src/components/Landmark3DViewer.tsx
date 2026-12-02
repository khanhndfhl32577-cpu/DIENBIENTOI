import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCw, Pause, RotateCcw, Eye } from 'lucide-react';
import { SceneType } from '../data/dienBienData';

type CameraPreset = 'overview' | 'aerial' | 'closeup';

const PRESET_VIEWS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  overview: { pos: [7.2, 4.4, 7.6], target: [0, 0.9, 0] },
  aerial: { pos: [0.4, 9.6, 5.2], target: [0, 0.3, 0] },
  closeup: { pos: [3.6, 2.2, 4.1], target: [0, 1.1, 0] },
};

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createTerrainBase(colorHex: number, accentHex: number, radius = 6.2): THREE.Group {
  const group = new THREE.Group();
  const baseGeo = new THREE.CylinderGeometry(radius, radius + 0.4, 0.5, 40);
  const baseMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.9,
    metalness: 0.04,
  });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.position.y = -0.25;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  const rimGeo = new THREE.TorusGeometry(radius + 0.05, 0.08, 12, 48);
  const rimMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    roughness: 0.55,
    metalness: 0.15,
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.01;
  group.add(rim);

  return group;
}

function buildPineTree(scale = 1): THREE.Group {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.92, metalness: 0.02 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x1b5e3a, roughness: 0.78, metalness: 0.04 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.55, 8), trunkMat);
  trunk.position.y = 0.275;
  trunk.castShadow = true;
  tree.add(trunk);

  const cone1 = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.72, 10), leafMat);
  cone1.position.y = 0.75;
  cone1.castShadow = true;
  tree.add(cone1);

  const cone2 = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.55, 10), leafMat);
  cone2.position.y = 1.08;
  cone2.castShadow = true;
  tree.add(cone2);

  tree.scale.setScalar(scale);
  return tree;
}

function buildHoaBanTree(scale = 1): THREE.Group {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4c35, roughness: 0.9, metalness: 0.02 });
  const blossomMat = new THREE.MeshStandardMaterial({ color: 0xfbf8f5, roughness: 0.6, metalness: 0.02 });
  const pinkAccentMat = new THREE.MeshStandardMaterial({ color: 0xfbcfe8, roughness: 0.65, metalness: 0.02 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.7, 8), trunkMat);
  trunk.position.y = 0.35;
  trunk.castShadow = true;
  tree.add(trunk);

  const puffs: Array<[number, number, number, number, boolean]> = [
    [0, 0.92, 0, 0.36, false],
    [-0.24, 0.8, 0.14, 0.24, true],
    [0.24, 0.84, -0.1, 0.26, false],
    [0.05, 1.12, 0.12, 0.22, true],
  ];
  puffs.forEach(([x, y, z, r, isPink]) => {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), isPink ? pinkAccentMat : blossomMat);
    puff.position.set(x, y, z);
    puff.castShadow = true;
    tree.add(puff);
  });

  tree.scale.setScalar(scale);
  return tree;
}

function buildSceneSubject(sceneType: SceneType): THREE.Group {
  const root = new THREE.Group();

  if (sceneType === 'doi-a1') {
    root.add(createTerrainBase(0x2f6b47, 0xb45309));

    // Ngọn đồi bậc thang Đồi A1
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x3b7a4f, roughness: 0.88, metalness: 0.02 });
    for (let i = 0; i < 3; i++) {
      const tier = new THREE.Mesh(
        new THREE.CylinderGeometry(2.6 - i * 0.55, 3.1 - i * 0.55, 0.45, 28),
        hillMat
      );
      tier.position.y = 0.22 + i * 0.44;
      tier.receiveShadow = true;
      tier.castShadow = true;
      root.add(tier);
    }

    // Đài Tưởng niệm & Bệ đá hoa cương
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.6, metalness: 0.1 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.32, metalness: 0.78 });
    const flagRedMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5, metalness: 0.05 });

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.35, 1.3), stoneMat);
    plinth.position.set(0, 1.5, 0);
    plinth.castShadow = true;
    root.add(plinth);

    const centralPillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.4, 0.32), bronzeMat);
    centralPillar.position.set(0, 2.35, 0);
    centralPillar.castShadow = true;
    root.add(centralPillar);

    const sideSoldier1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.0, 10), bronzeMat);
    sideSoldier1.position.set(-0.42, 2.15, 0.15);
    sideSoldier1.castShadow = true;
    root.add(sideSoldier1);

    const sideSoldier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.95, 10), bronzeMat);
    sideSoldier2.position.set(0.42, 2.12, -0.1);
    sideSoldier2.castShadow = true;
    root.add(sideSoldier2);

    // Cột cờ Tổ quốc
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.25, metalness: 0.88 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.6, 10), poleMat);
    pole.position.set(1.15, 2.6, 0.3);
    pole.castShadow = true;
    root.add(pole);

    const flag = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.46, 0.03), flagRedMat);
    flag.position.set(1.52, 3.62, 0.3);
    root.add(flag);

    // Hầm Đờ Cát vòm thép dưới chân đồi
    const bunkerMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.45, metalness: 0.65 });
    const bunker = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 1.5, 16, 1, false, 0, Math.PI),
      bunkerMat
    );
    bunker.rotation.z = Math.PI / 2;
    bunker.rotation.y = Math.PI / 4;
    bunker.position.set(-2.3, 0.04, 2.1);
    bunker.castShadow = true;
    root.add(bunker);

    [
      [-2.8, -1.6],
      [2.6, -1.9],
      [2.8, 1.8],
    ].forEach(([x, z], idx) => {
      const t = buildHoaBanTree(0.9 + idx * 0.1);
      t.position.set(x, 0, z);
      root.add(t);
    });
  } else if (sceneType === 'pha-din') {
    root.add(createTerrainBase(0x1f4b3e, 0xd97706));

    // Các dãy núi tầng lớp
    const peakMat1 = new THREE.MeshStandardMaterial({ color: 0x1e4d3b, roughness: 0.9, metalness: 0.02 });
    const peakMat2 = new THREE.MeshStandardMaterial({ color: 0x2c6b4f, roughness: 0.85, metalness: 0.02 });

    const peaks: Array<[number, number, number, number, number]> = [
      [-1.8, 1.4, -1.4, 2.1, 2.8],
      [1.7, 1.6, -1.6, 2.3, 3.2],
      [-0.4, 1.1, 0.9, 1.9, 2.2],
      [2.1, 0.95, 1.3, 1.6, 1.9],
    ];
    peaks.forEach(([x, y, z, r, h], idx) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), idx % 2 === 0 ? peakMat1 : peakMat2);
      cone.position.set(x, y, z);
      cone.castShadow = true;
      cone.receiveShadow = true;
      root.add(cone);
    });

    // Cung đường đèo Pha Đin uốn lượn (TubeGeometry)
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, 0.15, 2.4),
      new THREE.Vector3(-1.8, 0.75, 1.1),
      new THREE.Vector3(0.2, 1.25, -0.2),
      new THREE.Vector3(1.6, 1.55, 0.8),
      new THREE.Vector3(3.8, 0.55, 2.2),
    ]);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.75, metalness: 0.1 });
    const road = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 0.22, 8, false), roadMat);
    road.scale.y = 0.28;
    road.castShadow = true;
    root.add(road);

    // Biển mây bồng bềnh
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.95,
      metalness: 0,
      transparent: true,
      opacity: 0.88,
    });
    const cloudSpots: Array<[number, number, number, number]> = [
      [-2.4, 0.65, 2.3, 0.62],
      [-1.7, 0.7, 2.5, 0.5],
      [0.4, 0.58, -2.5, 0.75],
      [1.2, 0.66, -2.3, 0.55],
      [2.8, 0.55, -0.6, 0.64],
    ];
    cloudSpots.forEach(([x, y, z, r]) => {
      const c = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), cloudMat);
      c.scale.set(1.4, 0.55, 1.1);
      c.position.set(x, y, z);
      root.add(c);
    });

    // Mặt trời bình minh
    const sunMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 16), sunMat);
    sun.position.set(0, 3.6, -3.5);
    root.add(sun);
  } else if (sceneType === 'pa-khoang') {
    root.add(createTerrainBase(0x134e4a, 0x0f766e));

    // Mặt hồ ngọc bích
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d9488,
      roughness: 0.14,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const water = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 0.08, 42), waterMat);
    water.position.y = 0.05;
    water.receiveShadow = true;
    root.add(water);

    // Hai hòn đảo xanh giữa hồ
    const islandMat = new THREE.MeshStandardMaterial({ color: 0x2f6b47, roughness: 0.9, metalness: 0.02 });
    const island1 = new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.15, 18), islandMat);
    island1.position.set(-1.3, 0.52, -0.8);
    island1.castShadow = true;
    root.add(island1);

    const island2 = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.85, 16), islandMat);
    island2.position.set(2.0, 0.38, -1.4);
    island2.castShadow = true;
    root.add(island2);

    // Hàng thông & Hoa ban quanh đảo
    [
      [-1.6, 0.55, -0.7, 0.85],
      [-1.0, 0.58, -1.1, 1.0],
      [2.1, 0.45, -1.5, 0.8],
    ].forEach(([x, y, z, s]) => {
      const p = buildPineTree(s);
      p.position.set(x, y, z);
      root.add(p);
    });

    const ban = buildHoaBanTree(0.95);
    ban.position.set(-0.9, 0.5, -0.3);
    root.add(ban);

    // Thuyền gỗ truyền thống trên hồ
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.72, metalness: 0.05 });
    const boatGroup = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.22, 0.52), woodMat);
    hull.position.y = 0.14;
    hull.castShadow = true;
    boatGroup.add(hull);

    const cabin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.65, 12, 1, false, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.82 })
    );
    cabin.rotation.z = Math.PI / 2;
    cabin.position.set(-0.1, 0.25, 0);
    boatGroup.add(cabin);

    boatGroup.position.set(0.8, 0.05, 1.7);
    boatGroup.rotation.y = -0.45;
    root.add(boatGroup);
  } else if (sceneType === 'muong-thanh') {
    root.add(createTerrainBase(0xca8a04, 0x15803d));

    // Các ô ruộng lúa vàng - xanh thung lũng Mường Thanh
    const paddyColors = [0xd97706, 0xeab308, 0x65a30d, 0xf59e0b];
    for (let i = 0; i < 4; i++) {
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(7.2 - i * 0.9, 0.12, 1.25),
        new THREE.MeshStandardMaterial({ color: paddyColors[i], roughness: 0.85, metalness: 0.02 })
      );
      strip.position.set(0, 0.08 + i * 0.06, -2.1 + i * 1.35);
      strip.receiveShadow = true;
      root.add(strip);
    }

    // Dòng sông Nậm Rốm uốn lượn
    const riverCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.5, 0.16, 1.9),
      new THREE.Vector3(-1.5, 0.16, 0.8),
      new THREE.Vector3(1.6, 0.16, 1.5),
      new THREE.Vector3(4.5, 0.16, 0.4),
    ]);
    const river = new THREE.Mesh(
      new THREE.TubeGeometry(riverCurve, 36, 0.34, 8, false),
      new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.15, clearcoat: 0.9 })
    );
    river.scale.y = 0.2;
    root.add(river);

    // Nhà sàn dân tộc Thái (composite group)
    const stiltHouse = new THREE.Group();
    const timberMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, metalness: 0.04 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.72, metalness: 0.05 });

    [
      [-0.75, -0.5],
      [0.75, -0.5],
      [-0.75, 0.5],
      [0.75, 0.5],
    ].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 8), timberMat);
      post.position.set(px, 0.4, pz);
      post.castShadow = true;
      stiltHouse.add(post);
    });

    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 1.35), timberMat);
    floor.position.y = 0.82;
    floor.castShadow = true;
    stiltHouse.add(floor);

    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.65, 1.1),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85 })
    );
    wall.position.y = 1.2;
    wall.castShadow = true;
    stiltHouse.add(wall);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.38, 0.9, 4), roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 1.95;
    roof.castShadow = true;
    stiltHouse.add(roof);

    stiltHouse.position.set(0.2, 0.18, -0.7);
    root.add(stiltHouse);

    const ban1 = buildHoaBanTree(1.1);
    ban1.position.set(-2.2, 0.15, -0.9);
    root.add(ban1);

    const ban2 = buildHoaBanTree(0.9);
    ban2.position.set(2.4, 0.15, -0.5);
    root.add(ban2);
  } else if (sceneType === 'a-pa-chai') {
    root.add(createTerrainBase(0x1e3a2f, 0xb91c1c));

    // Đỉnh núi Khoan La San & Sân đá
    const mountainMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.88, metalness: 0.08 });
    const peak = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 4.4, 1.1, 12), mountainMat);
    peak.position.y = 0.55;
    peak.receiveShadow = true;
    peak.castShadow = true;
    root.add(peak);

    const plazaMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55, metalness: 0.1 });
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.1, 0.2, 24), plazaMat);
    plaza.position.y = 1.15;
    root.add(plaza);

    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.1, 0.28, 3), plazaMat);
    pedestal.position.y = 1.38;
    root.add(pedestal);

    // Cột mốc 3 mặt đá hoa cương
    const graniteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.18 });
    const marker = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 2.0, 3), graniteMat);
    marker.position.y = 2.48;
    marker.castShadow = true;
    root.add(marker);

    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(0.44, 0.38, 3),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.45 })
    );
    cap.position.y = 3.66;
    root.add(cap);

    // Quốc huy đồng vàng gắn trên mặt cột mốc
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.85 });
    const emblem = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 16), goldMat);
    emblem.rotation.x = Math.PI / 2;
    emblem.position.set(0, 2.75, 0.26);
    root.add(emblem);

    [
      [-3.1, 0.1, 1.2],
      [3.0, 0.1, 1.5],
      [0.2, 0.1, -3.2],
    ].forEach(([x, y, z]) => {
      const p = buildPineTree(1.05);
      p.position.set(x, y, z);
      root.add(p);
    });
  } else if (sceneType === 'ban-phu') {
    root.add(createTerrainBase(0x4d7c0f, 0x9a3412));

    // Lũy thành đất cổ bao quanh
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.92, metalness: 0.02 });
    [-2.8, 2.8].forEach((x) => {
      const rampart = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.75, 4.6), wallMat);
      rampart.position.set(x, 0.38, 0);
      rampart.castShadow = true;
      root.add(rampart);
    });

    // Đền Hoàng Công Chất
    const platform = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.28, 2.4),
      new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.7, metalness: 0.08 })
    );
    platform.position.y = 0.14;
    platform.receiveShadow = true;
    root.add(platform);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 1.1, 1.6),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.78 })
    );
    body.position.y = 0.82;
    body.castShadow = true;
    root.add(body);

    const tileMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.55, metalness: 0.12 });
    const lowerRoof = new THREE.Mesh(new THREE.ConeGeometry(2.15, 0.65, 4), tileMat);
    lowerRoof.rotation.y = Math.PI / 4;
    lowerRoof.position.y = 1.65;
    lowerRoof.castShadow = true;
    root.add(lowerRoof);

    const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.6, 4), tileMat);
    upperRoof.rotation.y = Math.PI / 4;
    upperRoof.position.y = 2.15;
    upperRoof.castShadow = true;
    root.add(upperRoof);

    const t1 = buildHoaBanTree(1.0);
    t1.position.set(-1.9, 0, 2.0);
    root.add(t1);
    const t2 = buildHoaBanTree(0.95);
    t2.position.set(1.9, 0, 2.0);
    root.add(t2);
  } else {
    // 'cuisine' — Mâm cơm ẩm thực Tây Bắc 3D (Mẹt tre, ép khẩu xôi, bát chẩm chéo, cá nướng)
    root.add(createTerrainBase(0x78350f, 0xd97706, 5.2));

    // Mẹt tre đan lớn
    const bambooMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.78, metalness: 0.04 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.55, metalness: 0.05 });

    const tray = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 2.9, 0.16, 36), bambooMat);
    tray.position.y = 0.08;
    tray.receiveShadow = true;
    tray.castShadow = true;
    root.add(tray);

    const bananaLeaf = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.03, 32), leafMat);
    bananaLeaf.position.y = 0.18;
    bananaLeaf.receiveShadow = true;
    root.add(bananaLeaf);

    // Giỏ ép khẩu đựng xôi ngũ sắc
    const epKhau = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.65, 0.85, 24), bambooMat);
    epKhau.position.set(-1.15, 0.6, -0.5);
    epKhau.castShadow = true;
    root.add(epKhau);

    const stickyRice = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.65 })
    );
    stickyRice.position.set(-1.15, 0.98, -0.5);
    root.add(stickyRice);

    // Bát chẩm chéo đỏ thơm
    const ceramicMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.2, clearcoat: 0.9 });
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.38, 0.36, 24), ceramicMat);
    bowl.position.set(1.25, 0.36, 0.85);
    bowl.castShadow = true;
    root.add(bowl);

    const sauce = new THREE.Mesh(
      new THREE.CylinderGeometry(0.47, 0.47, 0.06, 20),
      new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.4 })
    );
    sauce.position.set(1.25, 0.52, 0.85);
    root.add(sauce);

    // Cá nướng Pa Pỉnh Tộp / Thịt trâu gác bếp ở trung tâm
    const fishMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.62, metalness: 0.08 });
    const mainDish = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 1.55, 8, 16), fishMat);
    mainDish.rotation.z = Math.PI / 2;
    mainDish.rotation.y = 0.35;
    mainDish.scale.set(0.65, 1, 1.25);
    mainDish.position.set(0.45, 0.42, -0.45);
    mainDish.castShadow = true;
    root.add(mainDish);
  }

  return root;
}

interface Landmark3DViewerProps {
  sceneType: SceneType;
  caption: string;
}

export const Landmark3DViewer: React.FC<Landmark3DViewerProps> = ({ sceneType, caption }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [preset, setPreset] = useState<CameraPreset>('overview');
  const [autoRotate, setAutoRotate] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const transitionActiveRef = useRef(false);
  const targetPresetRef = useRef<CameraPreset>('overview');
  const autoRotateRef = useRef(true);
  const requestRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
      requestRenderRef.current?.();
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 260);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x162421);
    scene.fog = new THREE.FogExp2(0x162421, 0.032);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(...PRESET_VIEWS.overview.pos);
    cameraRef.current = camera;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Three-point warm/cool lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x292524, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.9);
    keyLight.position.set(6, 9, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x99f6e4, 0.7);
    rimLight.position.set(-6, 4, -6);
    scene.add(rimLight);

    const subject = buildSceneSubject(sceneType);
    scene.add(subject);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 14.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.target.set(...PRESET_VIEWS.overview.target);
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 1.3;
    controlsRef.current = controls;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        renderDirty = false;

        if (transitionActiveRef.current) {
          const p = PRESET_VIEWS[targetPresetRef.current];
          _targetPos.set(...p.pos);
          _targetLook.set(...p.target);
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 7, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 7, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 7, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 7, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 7, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 7, dt);

          if (camera.position.distanceTo(_targetPos) < 0.04) {
            transitionActiveRef.current = false;
          } else {
            renderDirty = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || (!isSoftwareGl && autoRotateRef.current))) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;

    const onControlsStart = () => {
      transitionActiveRef.current = false;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const onResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      envTex.dispose();
      renderer.dispose();
    };
  }, [sceneType]);

  const handleSelectPreset = (nextPreset: CameraPreset) => {
    setPreset(nextPreset);
    targetPresetRef.current = nextPreset;
    transitionActiveRef.current = true;
    requestRenderRef.current?.();
  };

  const handleReset = () => {
    handleSelectPreset('overview');
    setAutoRotate(true);
  };

  if (contextLost) {
    return (
      <div className="w-full h-72 sm:h-80 rounded-xl bg-[#162421] text-stone-100 flex flex-col items-center justify-center p-6 text-center border border-stone-800">
        <Eye className="w-8 h-8 mb-2 text-amber-300" />
        <p className="font-medium text-sm">{caption}</p>
        <p className="text-xs text-stone-400 mt-1">Trình duyệt đang tạm dừng ngữ cảnh 3D WebGL.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-72 sm:h-80 rounded-xl overflow-hidden bg-[#162421] border border-stone-800 select-none">
      {/* Isolated empty mount ref outside React HUD */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top minimal label (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-md bg-stone-950/80 text-stone-100 text-xs font-medium truncate max-w-[75%]">
          Góc nhìn 3D: {caption}
        </span>
        <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-stone-950/80 text-stone-300 text-xs whitespace-nowrap shrink-0">
          Kéo xoay 360° · Cuộn thu phóng
        </span>
      </div>

      {/* Unified bottom control dock (solid rgba surface, no backdrop-filter) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1 rounded-lg bg-stone-950/85 border border-white/15 max-w-[95%] overflow-x-auto">
        {(
          [
            ['overview', 'Toàn cảnh'],
            ['aerial', 'Trên cao'],
            ['closeup', 'Cận cảnh'],
          ] as Array<[CameraPreset, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => handleSelectPreset(key)}
            className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              preset === key
                ? 'bg-amber-500 text-stone-950'
                : 'text-stone-200 hover:bg-white/10'
            }`}
          >
            {label}
          </button>
        ))}

        <div className="w-px h-4 bg-white/15 mx-0.5 shrink-0" />

        <button
          type="button"
          onClick={() => setAutoRotate((prev) => !prev)}
          className="px-2.5 py-1.5 rounded-md text-xs font-medium text-stone-200 hover:bg-white/10 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          aria-label={autoRotate ? 'Tạm dừng xoay' : 'Tự động xoay'}
        >
          {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <RotateCw className="w-3.5 h-3.5" />}
          <span>{autoRotate ? 'Dừng xoay' : 'Tự xoay'}</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="p-1.5 rounded-md text-stone-300 hover:bg-white/10 hover:text-white transition-colors shrink-0"
          title="Đặt lại góc nhìn"
          aria-label="Đặt lại góc nhìn"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
