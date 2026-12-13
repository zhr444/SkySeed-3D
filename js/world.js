// 2. BIOME & BLOCK CONFIGURATIONS
    // =========================================================
    const BIOMES = {
      earth: {
        name: 'Земля', waterColor: 0x1d70b8, skyDay: 0x7dd3fc, skyDusk: 0xf97316, skyNight: 0x060b18,
        treeTrunk: 0x5c3d2e, treeLeaf: [0x2d6a4f, 0x40916c, 0x52b788], rockColor: 0x64748b, crystalColor: 0xfbbf24, ridgeWeight: 0.35
      },
      alpine: {
        name: 'Альпы', waterColor: 0x0284c7, skyDay: 0x93c5fd, skyDusk: 0xe879f9, skyNight: 0x050814,
        treeTrunk: 0x4a3222, treeLeaf: [0x1b4332, 0x2d6a4f, 0x1e3a2f], rockColor: 0x475569, crystalColor: 0x38bdf8, ridgeWeight: 0.72
      },
      archipelago: {
        name: 'Острова', waterColor: 0x06b6d4, skyDay: 0x67e8f9, skyDusk: 0xfb7185, skyNight: 0x07101f,
        treeTrunk: 0x7c5836, treeLeaf: [0x65a30d, 0x84cc16, 0x4d7c0f], rockColor: 0x78716c, crystalColor: 0xf43f5e, ridgeWeight: 0.2
      },
      neon: {
        name: 'Кибер-мир', waterColor: 0x7c3aed, skyDay: 0x1e1b4b, skyDusk: 0x4c1d95, skyNight: 0x05030f,
        treeTrunk: 0x312e81, treeLeaf: [0xec4899, 0x22d3ee, 0xa855f7], rockColor: 0x1e293b, crystalColor: 0x22d3ee, ridgeWeight: 0.55
      }
    };

    const BLOCK_TYPES = [
      { name: 'Трава', color: 0x22c55e, emissive: 0x000000 },
      { name: 'Дерево', color: 0x92400e, emissive: 0x000000 },
      { name: 'Камень', color: 0x64748b, emissive: 0x000000 },
      { name: 'Золото', color: 0xfbbf24, emissive: 0x451a03 },
      { name: 'Неон', color: 0x22d3ee, emissive: 0x0891b2 }
    ];
    const VOXEL_SIZE = 2.0;

    // =========================================================

// 4. GLOBAL STATE & THREE.JS SETUP
    // =========================================================
    const WORLD_SIZE = 600;
    const SEGMENTS = 180;

    const state = {
      seed: 'zhr444',
      biome: 'earth',
      mountainHeight: 22,
      waterLevel: 0,
      terrainScale: 34,
      treeDensity: 0.65,
      timeOfDay: 12,
      autoCycle: true,
      mode: 'fly', // 'fly' | 'explore' | 'jet'
      collected: 0,
      totalCrystals: 30,
      ringScore: 0,
      selectedBlock: 0,
      breakMode: false
    };

    let scene, camera, renderer;
    let sunLight, hemiLight, moonLight;
    let sunMesh, starField;
    let terrainMesh, waterMesh;
    let worldGroup = null;
    let blocksGroup = null;
    let ringsGroup = null;
    let placedBlocks = [];
    let crystals = [];
    let rings = [];
    let currentRingIndex = 0;
    let particles = [];
    let noiseGen = null;

    const raycaster = new THREE.Raycaster();
    const keys = {};
    const camState = { yaw: 0.65, pitch: -0.45, distance: 48, target: new THREE.Vector3(0, 6, 0) };
    const player = { mesh: null, pos: new THREE.Vector3(0, 15, 0), velY: 0, onGround: false, speed: 22 };
    const jet = {
      mesh: null,
      pos: new THREE.Vector3(0, 28, 30),
      yaw: 0,
      pitch: 0,
      roll: 0,
      speed: 56
    };

    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPointer = { x: 0, y: 0 };
    let animFrameId = null;
    let clock = null;

    // =========================================================
    // 5. TERRAIN HEIGHT & VOXEL COLLISION
    // =========================================================
    function getTerrainHeight(x, z) {
      const s = state.terrainScale;
      const nx = x / s;
      const nz = z / s;
      const base = noiseGen.fbm(nx, nz, 5, 2.05, 0.5);
      const ridge = 1.0 - Math.abs(noiseGen.fbm(nx * 1.4 + 13.7, nz * 1.4 - 7.2, 4, 2.1, 0.5));
      const rw = BIOMES[state.biome].ridgeWeight;
      let h = base * (1 - rw) + (ridge * ridge - 0.35) * rw * 1.8;

      if (state.biome === 'archipelago') {
        const dist = Math.sqrt(x * x + z * z) / (WORLD_SIZE * 0.52);
        const falloff = Math.max(0, 1 - Math.pow(dist, 2.2));
        h = (h + 0.15) * falloff - 0.35 * (1 - falloff);
      }
      return h * state.mountainHeight;
    }

    function getGroundHeightWithBlocks(x, z, currentY) {
      let maxH = Math.max(getTerrainHeight(x, z), state.waterLevel - 0.5);
      const half = VOXEL_SIZE * 0.55;
      for (let i = 0; i < placedBlocks.length; i++) {
        const b = placedBlocks[i];
        if (Math.abs(x - b.position.x) <= half && Math.abs(z - b.position.z) <= half) {
          const topY = b.position.y + VOXEL_SIZE * 0.5;
          if (currentY >= topY - 1.2 && topY > maxH) {
            maxH = topY;
          }
        }
      }
      return maxH;
    }

    function getBiomeVertexColor(y) {
      const wl = state.waterLevel;
      const c = new THREE.Color();
      if (state.biome === 'neon') {
        if (y < wl + 0.6) return c.setHex(0x312e81);
        if (y < wl + 5) return c.setHex(0x1e1b4b);
        if (y < wl + 13) return c.setHex(0x4c1d95);
        return c.setHex(0x22d3ee);
      }
      if (state.biome === 'alpine') {
        if (y < wl + 0.5) return c.setHex(0x64748b);
        if (y < wl + 4.5) return c.setHex(0x2d6a4f);
        if (y < wl + 11) return c.setHex(0x475569);
        return c.setHex(0xf1f5f9);
      }
      if (state.biome === 'archipelago') {
        if (y < wl + 1.3) return c.setHex(0xfde68a);
        if (y < wl + 6) return c.setHex(0x4ade80);
        if (y < wl + 12) return c.setHex(0x16a34a);
        return c.setHex(0x94a3b8);
      }
      if (y < wl + 1.1) return c.setHex(0xe9c46a);
      if (y < wl + 6.5) return c.setHex(0x52b788);
      if (y < wl + 12.5) return c.setHex(0x40916c);
      if (y < wl + 17) return c.setHex(0x64748b);
      return c.setHex(0xf8fafc);
    }

    // =========================================================
    // 6. WORLD BUILDER & ARCADE RINGS
    // =========================================================
    function disposeGroup(group) {
      if (!group) return;
      group.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      scene.remove(group);
    }

    function spawnRingsCourse() {
      disposeGroup(ringsGroup);
      ringsGroup = new THREE.Group();
      rings = [];
      currentRingIndex = 0;

      const totalRings = 15;
      const rand = createPRNG(hashString(state.seed + '_rings_' + state.ringScore));
      let angle = rand() * Math.PI * 2;

      for (let i = 0; i < totalRings; i++) {
        angle += 0.55 + (rand() - 0.3) * 0.4;
        const radius = 75 + Math.sin(i * 0.85) * 55 + rand() * 55;
        const rx = Math.cos(angle) * radius;
        const rz = Math.sin(angle) * radius;
        const terrainH = Math.max(getTerrainHeight(rx, rz), state.waterLevel);
        const ry = terrainH + 12 + rand() * 18;

        const torusGeo = new THREE.TorusGeometry(4.6, 0.42, 10, 28);
        const isFirst = i === 0;
        const torusMat = new THREE.MeshStandardMaterial({
          color: isFirst ? 0xfbbf24 : 0x22d3ee,
          emissive: isFirst ? 0xf59e0b : 0x0891b2,
          emissiveIntensity: isFirst ? 0.9 : 0.45,
          roughness: 0.2,
          metalness: 0.4
        });
        const ring = new THREE.Mesh(torusGeo, torusMat);
        ring.position.set(rx, ry, rz);
        ring.rotation.y = -angle + Math.PI / 2;
        ring.userData = { index: i, passed: false, baseScale: 1 };
        ringsGroup.add(ring);
        rings.push(ring);
      }

      scene.add(ringsGroup);
      updateJetHUD();
    }

    function buildWorld() {
      disposeGroup(worldGroup);
      worldGroup = new THREE.Group();
      crystals = [];
      state.collected = 0;
      updateCrystalUI();

      noiseGen = new Noise2D(state.seed);
      const rand = createPRNG(hashString(state.seed + '_props'));
      const biomeCfg = BIOMES[state.biome];

      const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, SEGMENTS, SEGMENTS);
      geo.rotateX(-Math.PI / 2);

      const posAttr = geo.attributes.position;
      const colors = new Float32Array(posAttr.count * 3);

      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        const y = getTerrainHeight(x, z);
        posAttr.setY(i, y);

        const col = getBiomeVertexColor(y);
        const jitter = (rand() - 0.5) * 0.04;
        colors[i * 3] = Math.min(1, Math.max(0, col.r + jitter));
        colors[i * 3 + 1] = Math.min(1, Math.max(0, col.g + jitter));
        colors[i * 3 + 2] = Math.min(1, Math.max(0, col.b + jitter));
      }

      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.computeVertexNormals();

      const terrainMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        flatShading: true,
        roughness: state.biome === 'neon' ? 0.55 : 0.88,
        metalness: state.biome === 'neon' ? 0.25 : 0.04
      });

      terrainMesh = new THREE.Mesh(geo, terrainMat);
      terrainMesh.receiveShadow = true;
      terrainMesh.castShadow = true;
      worldGroup.add(terrainMesh);

      const waterGeo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, 36, 36);
      waterGeo.rotateX(-Math.PI / 2);
      const waterMat = new THREE.MeshStandardMaterial({
        color: biomeCfg.waterColor,
        transparent: true,
        opacity: 0.74,
        flatShading: true,
        roughness: 0.18,
        metalness: 0.15
      });
      waterMesh = new THREE.Mesh(waterGeo, waterMat);
      waterMesh.position.y = state.waterLevel;
      worldGroup.add(waterMesh);

      // Trees
      const trunkGeo = new THREE.CylinderGeometry(0.22, 0.34, 1.8, 5);
      const trunkMat = new THREE.MeshStandardMaterial({ color: biomeCfg.treeTrunk, flatShading: true, roughness: 0.9 });
      const crownGeo = new THREE.ConeGeometry(1.35, 2.9, 6);
      const crownMats = biomeCfg.treeLeaf.map(
        (hex) => new THREE.MeshStandardMaterial({
          color: hex,
          flatShading: true,
          roughness: 0.8,
          emissive: state.biome === 'neon' ? hex : 0x000000,
          emissiveIntensity: state.biome === 'neon' ? 0.25 : 0
        })
      );

      const maxTrees = Math.floor(850 * state.treeDensity);
      const halfBound = WORLD_SIZE * 0.45;
      let placedTrees = 0;
      let attempts = 0;

      while (placedTrees < maxTrees && attempts < maxTrees * 5) {
        attempts++;
        const tx = (rand() - 0.5) * 2 * halfBound;
        const tz = (rand() - 0.5) * 2 * halfBound;
        const ty = getTerrainHeight(tx, tz);

        if (ty > state.waterLevel + 1.2 && ty < state.waterLevel + 13) {
          const tree = new THREE.Group();
          const scale = 0.7 + rand() * 0.85;
          const trunk = new THREE.Mesh(trunkGeo, trunkMat);
          trunk.position.y = 0.9;
          trunk.castShadow = true;
          tree.add(trunk);

          const crown = new THREE.Mesh(crownGeo, crownMats[Math.floor(rand() * crownMats.length)]);
          crown.position.y = 2.6;
          crown.castShadow = true;
          tree.add(crown);

          if (rand() > 0.45) {
            const crown2 = new THREE.Mesh(crownGeo, crownMats[Math.floor(rand() * crownMats.length)]);
            crown2.position.y = 3.7;
            crown2.scale.set(0.7, 0.75, 0.7);
            crown2.castShadow = true;
            tree.add(crown2);
          }

          tree.position.set(tx, ty - 0.15, tz);
          tree.rotation.y = rand() * Math.PI * 2;
          tree.scale.setScalar(scale);
          worldGroup.add(tree);
          placedTrees++;
        }
      }

      // Rocks
      const rockGeo = new THREE.DodecahedronGeometry(0.85, 0);
      const rockMat = new THREE.MeshStandardMaterial({ color: biomeCfg.rockColor, flatShading: true, roughness: 0.92 });
      for (let i = 0; i < 140; i++) {
        const rx = (rand() - 0.5) * 2 * halfBound;
        const rz = (rand() - 0.5) * 2 * halfBound;
        const ry = getTerrainHeight(rx, rz);
        if (ry > state.waterLevel + 0.4) {
          const rock = new THREE.Mesh(rockGeo, rockMat);
          rock.position.set(rx, ry + 0.1, rz);
          rock.scale.set(0.6 + rand() * 1.4, 0.5 + rand() * 0.9, 0.6 + rand() * 1.4);
          rock.rotation.set(rand() * 3, rand() * 3, rand() * 3);
          rock.castShadow = true;
          rock.receiveShadow = true;
          worldGroup.add(rock);
        }
      }

      // Crystals
      const crysGeo = new THREE.OctahedronGeometry(0.9, 0);
      const crysMat = new THREE.MeshStandardMaterial({
        color: biomeCfg.crystalColor,
        emissive: biomeCfg.crystalColor,
        emissiveIntensity: 0.65,
        flatShading: true,
        roughness: 0.2,
        metalness: 0.3
      });

      let placedCrystals = 0;
      let crysAttempts = 0;
      while (placedCrystals < state.totalCrystals && crysAttempts < 800) {
        crysAttempts++;
        const cx = (rand() - 0.5) * 2 * (WORLD_SIZE * 0.42);
        const cz = (rand() - 0.5) * 2 * (WORLD_SIZE * 0.42);
        const cy = getTerrainHeight(cx, cz);
        if (cy > state.waterLevel + 0.8) {
          const mesh = new THREE.Mesh(crysGeo, crysMat.clone());
          mesh.position.set(cx, cy + 1.8, cz);
          mesh.userData = { baseY: cy + 1.8, phase: rand() * Math.PI * 2, collected: false };
          worldGroup.add(mesh);
          crystals.push(mesh);
          placedCrystals++;
        }
      }

      scene.add(worldGroup);

      spawnRingsCourse();

      const spawnY = Math.max(getTerrainHeight(0, 0), state.waterLevel) + 2.5;
      player.pos.set(0, spawnY, 0);
      player.velY = 0;
      if (player.mesh) player.mesh.position.copy(player.pos);

      document.getElementById('biome-badge').textContent = `${t('biomePrefix')}: ${t('biome_' + state.biome)}`;
    }

    // =========================================================
    // 7. MINECRAFT VOXEL BUILDING
    // =========================================================
    function clearAllBlocks() {
      placedBlocks.forEach((b) => {
        blocksGroup.remove(b);
        b.geometry.dispose();
        b.material.dispose();
      });
      placedBlocks = [];
    }

    function handleBlockInteraction(clientX, clientY, forceBreak = false) {
      if (state.mode === 'jet') return;

      const mouse = new THREE.Vector2(
        (clientX / window.innerWidth) * 2 - 1,
        -(clientY / window.innerHeight) * 2 + 1
      );
      raycaster.setFromCamera(mouse, camera);

      const isBreak = forceBreak || state.breakMode;

      if (isBreak) {
        const hits = raycaster.intersectObjects(placedBlocks, false);
        if (hits.length > 0) {
          const block = hits[0].object;
          spawnBurst(block.position, block.material.color.getHex());
          blocksGroup.remove(block);
          block.geometry.dispose();
          block.material.dispose();
          placedBlocks = placedBlocks.filter((b) => b !== block);
          AudioEngine.playBreak();
        }
        return;
      }

      // Place block on terrain or existing block
      const targets = [terrainMesh, ...placedBlocks];
      const hits = raycaster.intersectObjects(targets, false);
      if (hits.length > 0) {
        const hit = hits[0];
        const point = hit.point.clone();
        if (hit.object === terrainMesh) {
          point.y += VOXEL_SIZE * 0.5;
        } else {
          const normal = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
          point.addScaledVector(normal, VOXEL_SIZE * 0.55);
        }

        const gx = Math.round(point.x / VOXEL_SIZE) * VOXEL_SIZE;
        const gy = Math.round(point.y / VOXEL_SIZE) * VOXEL_SIZE;
        const gz = Math.round(point.z / VOXEL_SIZE) * VOXEL_SIZE;

        // Avoid duplicate block at same grid cell
        const exists = placedBlocks.some(
          (b) => Math.abs(b.position.x - gx) < 0.1 && Math.abs(b.position.y - gy) < 0.1 && Math.abs(b.position.z - gz) < 0.1
        );
        if (exists) return;

        const bt = BLOCK_TYPES[state.selectedBlock];
        const geo = new THREE.BoxGeometry(VOXEL_SIZE, VOXEL_SIZE, VOXEL_SIZE);
        const mat = new THREE.MeshStandardMaterial({
          color: bt.color,
          emissive: bt.emissive,
          emissiveIntensity: state.selectedBlock === 4 ? 0.65 : 0.2,
          roughness: 0.7,
          flatShading: true
        });
        const block = new THREE.Mesh(geo, mat);
        block.position.set(gx, gy, gz);
        block.castShadow = true;
        block.receiveShadow = true;

        blocksGroup.add(block);
        placedBlocks.push(block);
        AudioEngine.playPlace();
      }
    }

    // =========================================================
