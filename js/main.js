// 8. AVATARS (PLAYER & ARCADE JET) + PARTICLES
    // =========================================================
    function createAvatars() {
      // Explorer Avatar
      const pGroup = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.55, 1.3, 8),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, flatShading: true, roughness: 0.4 })
      );
      body.position.y = 0.7;
      body.castShadow = true;
      pGroup.add(body);

      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0x38bdf8, emissiveIntensity: 0.25, flatShading: true })
      );
      head.position.y = 1.6;
      head.castShadow = true;
      pGroup.add(head);
      pGroup.visible = false;
      scene.add(pGroup);
      player.mesh = pGroup;

      // Arcade Fighter Jet
      const jGroup = new THREE.Group();
      const hullMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, flatShading: true, metalness: 0.45, roughness: 0.35 });
      const accentMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.4, flatShading: true });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });

      const fuselage = new THREE.Mesh(new THREE.ConeGeometry(0.65, 3.8, 6), hullMat);
      fuselage.rotation.x = Math.PI / 2;
      fuselage.castShadow = true;
      jGroup.add(fuselage);

      const wingGeo = new THREE.BoxGeometry(4.4, 0.14, 1.3);
      const wings = new THREE.Mesh(wingGeo, accentMat);
      wings.position.set(0, 0, 0.3);
      wings.castShadow = true;
      jGroup.add(wings);

      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.1, 0.9), accentMat);
      tail.position.set(0, 0.55, 1.3);
      jGroup.add(tail);

      const thruster = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), glowMat);
      thruster.position.set(0, 0, 1.9);
      jGroup.add(thruster);

      jGroup.visible = false;
      scene.add(jGroup);
      jet.mesh = jGroup;
    }

    function spawnBurst(pos, colorHex) {
      const geo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
      for (let i = 0; i < 14; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
        const p = new THREE.Mesh(geo, mat);
        p.position.copy(pos);
        p.userData = {
          vel: new THREE.Vector3((Math.random() - 0.5) * 11, 3 + Math.random() * 7, (Math.random() - 0.5) * 11),
          life: 1.0
        };
        scene.add(p);
        particles.push(p);
      }
    }

    // =========================================================
    // 9. SKY & DAY/NIGHT CYCLE
    // =========================================================
    function updateAtmosphere(dt) {
      if (state.autoCycle) {
        state.timeOfDay = (state.timeOfDay + dt * 0.35) % 24;
        document.getElementById('slider-time').value = state.timeOfDay.toFixed(1);
      }

      const t = state.timeOfDay;
      const hrs = Math.floor(t);
      const mins = Math.floor((t - hrs) * 60);
      const timeStr = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
      document.getElementById('time-readout').textContent = timeStr;
      document.getElementById('time-readout-sm').textContent = timeStr;

      const angle = ((t - 6) / 24) * Math.PI * 2;
      const radius = 260;
      const sx = Math.cos(angle) * radius;
      const sy = Math.sin(angle) * radius;
      const sz = -35;

      sunLight.position.set(sx, sy, sz);
      sunMesh.position.set(sx, sy, sz);

      const elevation = Math.sin(angle);
      const biomeCfg = BIOMES[state.biome];

      const cDay = new THREE.Color(biomeCfg.skyDay);
      const cDusk = new THREE.Color(biomeCfg.skyDusk);
      const cNight = new THREE.Color(biomeCfg.skyNight);
      const skyColor = new THREE.Color();

      if (elevation > 0.2) {
        skyColor.copy(cDusk).lerp(cDay, Math.min(1, (elevation - 0.2) / 0.5));
      } else if (elevation > -0.15) {
        skyColor.copy(cNight).lerp(cDusk, (elevation + 0.15) / 0.35);
      } else {
        skyColor.copy(cNight);
      }

      scene.background = skyColor;
      scene.fog.color.copy(skyColor);

      const dayFactor = Math.max(0, elevation);
      sunLight.intensity = dayFactor * 1.25;
      sunMesh.visible = elevation > -0.1;
      hemiLight.intensity = 0.22 + dayFactor * 0.65;
      moonLight.intensity = elevation < 0 ? 0.32 : 0.0;
      starField.material.opacity = Math.max(0, Math.min(0.95, -elevation * 1.4));
    }

    // =========================================================
    // 10. MOVEMENT FOR ALL 3 MODES
    // =========================================================
    function updateMovement(dt) {
      if (state.mode === 'jet') {
        // Arcade Fighter Controls
        let turnInput = 0;
        let pitchInput = 0;
        if (keys['KeyA'] || keys['ArrowLeft']) turnInput += 1;
        if (keys['KeyD'] || keys['ArrowRight']) turnInput -= 1;
        if (keys['KeyW'] || keys['ArrowUp']) pitchInput -= 1;
        if (keys['KeyS'] || keys['ArrowDown']) pitchInput += 1;

        jet.yaw += turnInput * 1.9 * dt;
        jet.pitch = Math.max(-0.65, Math.min(0.65, jet.pitch + pitchInput * 1.4 * dt));
        if (pitchInput === 0) jet.pitch *= Math.pow(0.25, dt);

        const targetRoll = turnInput * 0.65;
        jet.roll += (targetRoll - jet.roll) * Math.min(1, dt * 7);

        const boost = keys['Space'] ? 96 : 56;
        jet.speed += (boost - jet.speed) * Math.min(1, dt * 5);
        document.getElementById('jet-speed-val').textContent = Math.round(jet.speed);

        const dir = new THREE.Vector3(
          -Math.sin(jet.yaw) * Math.cos(jet.pitch),
          Math.sin(jet.pitch),
          -Math.cos(jet.yaw) * Math.cos(jet.pitch)
        ).normalize();

        jet.pos.addScaledVector(dir, jet.speed * dt);

        // Soft arena wrap/turnback
        const limit = WORLD_SIZE * 0.48;
        if (Math.abs(jet.pos.x) > limit || Math.abs(jet.pos.z) > limit) {
          jet.yaw += Math.PI * 0.85 * dt;
          jet.pos.x = Math.max(-limit, Math.min(limit, jet.pos.x));
          jet.pos.z = Math.max(-limit, Math.min(limit, jet.pos.z));
        }

        // Ground collision safety bounce
        const minH = Math.max(getTerrainHeight(jet.pos.x, jet.pos.z), state.waterLevel) + 3.0;
        if (jet.pos.y < minH) {
          jet.pos.y = minH;
          jet.pitch = Math.max(0.15, jet.pitch);
        }
        jet.pos.y = Math.min(115, jet.pos.y);

        jet.mesh.position.copy(jet.pos);
        jet.mesh.rotation.order = 'YXZ';
        jet.mesh.rotation.y = jet.yaw;
        jet.mesh.rotation.x = jet.pitch;
        jet.mesh.rotation.z = jet.roll;

        // Follow cam behind jet
        const backOffset = dir.clone().multiplyScalar(-12).add(new THREE.Vector3(0, 4.2, 0));
        const desiredCam = jet.pos.clone().add(backOffset);
        camera.position.lerp(desiredCam, Math.min(1, dt * 8));
        camera.lookAt(jet.pos.clone().addScaledVector(dir, 14));
        return;
      }

      const forward = new THREE.Vector3(-Math.sin(camState.yaw), 0, -Math.cos(camState.yaw));
      const right = new THREE.Vector3(Math.cos(camState.yaw), 0, -Math.sin(camState.yaw));
      let moveX = 0, moveZ = 0;
      if (keys['KeyW'] || keys['ArrowUp']) moveZ += 1;
      if (keys['KeyS'] || keys['ArrowDown']) moveZ -= 1;
      if (keys['KeyA'] || keys['ArrowLeft']) moveX -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) moveX += 1;

      if (state.mode === 'fly') {
        const flySpeed = 80 * dt;
        const moveVec = new THREE.Vector3();
        moveVec.addScaledVector(forward, moveZ);
        moveVec.addScaledVector(right, moveX);
        if (moveVec.lengthSq() > 0) moveVec.normalize();

        camState.target.addScaledVector(moveVec, flySpeed);
        if (keys['Space']) camState.target.y += flySpeed * 0.8;
        if (keys['ShiftLeft'] || keys['ShiftRight']) camState.target.y -= flySpeed * 0.8;

        const bound = WORLD_SIZE * 0.55;
        camState.target.x = Math.max(-bound, Math.min(bound, camState.target.x));
        camState.target.z = Math.max(-bound, Math.min(bound, camState.target.z));
        camState.target.y = Math.max(-10, Math.min(130, camState.target.y));

        const cx = camState.target.x + camState.distance * Math.sin(camState.yaw) * Math.cos(camState.pitch);
        const cy = camState.target.y - camState.distance * Math.sin(camState.pitch);
        const cz = camState.target.z + camState.distance * Math.cos(camState.yaw) * Math.cos(camState.pitch);

        camera.position.set(cx, cy, cz);
        camera.lookAt(camState.target);
      } else {
        // Explorer Mode with Voxel Block Collision
        const moveVec = new THREE.Vector3();
        moveVec.addScaledVector(forward, moveZ);
        moveVec.addScaledVector(right, moveX);
        if (moveVec.lengthSq() > 0) {
          moveVec.normalize();
          player.pos.x += moveVec.x * player.speed * dt;
          player.pos.z += moveVec.z * player.speed * dt;
          player.mesh.rotation.y = Math.atan2(moveVec.x, moveVec.z);
        }

        const bound = WORLD_SIZE * 0.47;
        player.pos.x = Math.max(-bound, Math.min(bound, player.pos.x));
        player.pos.z = Math.max(-bound, Math.min(bound, player.pos.z));

        const groundY = getGroundHeightWithBlocks(player.pos.x, player.pos.z, player.pos.y);
        player.velY -= 32 * dt;
        player.pos.y += player.velY * dt;

        if (player.pos.y <= groundY) {
          player.pos.y = groundY;
          player.velY = 0;
          player.onGround = true;
        } else {
          player.onGround = false;
        }

        if (keys['Space'] && player.onGround) {
          player.velY = 14.5;
          player.onGround = false;
          AudioEngine.playJump();
        }

        player.mesh.position.copy(player.pos);

        const lookTarget = new THREE.Vector3(player.pos.x, player.pos.y + 2.2, player.pos.z);
        const dist = Math.min(26, Math.max(8, camState.distance * 0.45));
        const cx = lookTarget.x + dist * Math.sin(camState.yaw) * Math.cos(camState.pitch);
        const cy = Math.max(groundY + 1.5, lookTarget.y - dist * Math.sin(camState.pitch));
        const cz = lookTarget.z + dist * Math.cos(camState.yaw) * Math.cos(camState.pitch);

        camera.position.lerp(new THREE.Vector3(cx, cy, cz), Math.min(1, dt * 10));
        camera.lookAt(lookTarget);
      }
    }

    // =========================================================
    // 11. UI & EVENTS
    // =========================================================
    function updateCrystalUI() {
      document.getElementById('crystal-count').textContent = `${state.collected} / ${state.totalCrystals}`;
      document.getElementById('crystal-count-sm').textContent = `${state.collected}/${state.totalCrystals}`;
    }

    function updateJetHUD() {
      document.getElementById('ring-score').textContent = state.ringScore;
      document.getElementById('ring-score-sm').textContent = state.ringScore;
      document.getElementById('jet-ring-idx').textContent = `${Math.min(currentRingIndex + 1, rings.length)} / ${rings.length}`;
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('opacity-0', '-translate-y-2');
      setTimeout(() => {
        el.classList.add('opacity-0', '-translate-y-2');
      }, 2800);
    }

    function selectBlock(idx) {
      state.selectedBlock = idx;
      state.breakMode = false;
      document.querySelectorAll('.hotbar-btn').forEach((b, i) => {
        b.className = i === idx
          ? 'hotbar-btn w-10 h-10 rounded-xl flex flex-col items-center justify-center text-sm border transition bg-sky-500/30 border-sky-400/70'
          : 'hotbar-btn w-10 h-10 rounded-xl flex flex-col items-center justify-center text-sm border border-transparent hover:bg-slate-800/70 transition';
      });
      document.getElementById('btn-break-tool').className = 'w-10 h-10 rounded-xl flex flex-col items-center justify-center text-sm border border-transparent hover:bg-rose-500/20 transition';
    }

    function setMode(newMode) {
      state.mode = newMode;
      document.querySelectorAll('.mode-btn').forEach((b) => {
        b.className = b.dataset.mode === newMode
          ? 'mode-btn px-2.5 py-1.5 rounded-lg text-xs font-medium transition bg-sky-500/30 text-sky-200 border border-sky-400/50'
          : 'mode-btn px-2.5 py-1.5 rounded-lg text-xs font-medium transition text-slate-300 hover:bg-slate-800/70 border border-transparent';
      });

      player.mesh.visible = newMode === 'explore';
      jet.mesh.visible = newMode === 'jet';
      document.getElementById('jet-hud').classList.toggle('hidden', newMode !== 'jet');
      document.getElementById('build-hotbar').classList.toggle('hidden', newMode === 'jet');

      if (newMode === 'explore') {
        const gy = getGroundHeightWithBlocks(player.pos.x, player.pos.z, player.pos.y) + 2;
        player.pos.y = gy;
        player.velY = 0;
        camState.pitch = -0.32;
        document.getElementById('jump-label').textContent = t('jumpJump');
        showToast(t('toastExplore'));
      } else if (newMode === 'jet') {
        if (rings.length > 0) {
          const targetRing = rings[currentRingIndex] || rings[0];
          jet.pos.set(0, Math.max(getTerrainHeight(0, 20), state.waterLevel) + 16, 20);
          jet.yaw = Math.atan2(jet.pos.x - targetRing.position.x, jet.pos.z - targetRing.position.z);
          jet.pitch = 0;
          jet.roll = 0;
        }
        document.getElementById('jump-label').textContent = t('jumpBoost');
        showToast(t('toastJet'));
      } else {
        document.getElementById('jump-label').textContent = t('jumpUp');
      }
    }

    function setupUI() {
      const langBtn = document.getElementById('btn-lang-toggle');
      const langDropdown = document.getElementById('lang-dropdown');
      langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('hidden');
      });
      document.addEventListener('click', (e) => {
        if (!document.getElementById('lang-switcher-wrap').contains(e.target)) {
          langDropdown.classList.add('hidden');
        }
      });
      applyLanguage(currentLang);

      const panel = document.getElementById('control-panel');
      document.getElementById('btn-toggle-panel').addEventListener('click', () => panel.classList.toggle('hidden'));
      document.getElementById('btn-close-panel').addEventListener('click', () => panel.classList.add('hidden'));

      document.getElementById('btn-sound').addEventListener('click', (e) => {
        AudioEngine.muted = !AudioEngine.muted;
        e.currentTarget.textContent = AudioEngine.muted ? '🔇' : '🔊';
      });

      document.querySelectorAll('.mode-btn').forEach((btn) => {
        btn.addEventListener('click', () => setMode(btn.dataset.mode));
      });

      document.querySelectorAll('.hotbar-btn').forEach((btn) => {
        btn.addEventListener('click', () => selectBlock(parseInt(btn.dataset.block, 10)));
      });

      document.getElementById('btn-break-tool').addEventListener('click', () => {
        state.breakMode = !state.breakMode;
        if (state.breakMode) {
          document.querySelectorAll('.hotbar-btn').forEach((b) => {
            b.className = 'hotbar-btn w-10 h-10 rounded-xl flex flex-col items-center justify-center text-sm border border-transparent hover:bg-slate-800/70 transition';
          });
          document.getElementById('btn-break-tool').className = 'w-10 h-10 rounded-xl flex flex-col items-center justify-center text-sm border transition bg-rose-500/35 border-rose-400/70';
          showToast(t('toastBreak'));
        } else {
          selectBlock(state.selectedBlock);
        }
      });

      document.getElementById('btn-clear-blocks').addEventListener('click', () => {
        clearAllBlocks();
        AudioEngine.playBreak();
        showToast(t('toastClear'));
      });

      document.getElementById('btn-random-seed').addEventListener('click', () => {
        const words = ['aurora', 'nebula', 'valhalla', 'kronos', 'zenith', 'atlas', 'oasis', 'cyber', 'vortex'];
        const nextSeed = words[Math.floor(Math.random() * words.length)] + '-' + Math.floor(100 + Math.random() * 899);
        document.getElementById('input-seed').value = nextSeed;
        state.seed = nextSeed;
        AudioEngine.playGenerate();
        buildWorld();
      });

      document.getElementById('btn-regenerate').addEventListener('click', () => {
        state.seed = document.getElementById('input-seed').value.trim() || 'terra';
        AudioEngine.playGenerate();
        buildWorld();
      });

      document.querySelectorAll('.biome-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.biome = btn.dataset.biome;
          document.querySelectorAll('.biome-btn').forEach((b) => {
            b.className = 'biome-btn px-2 py-1.5 rounded-lg text-xs font-medium border transition bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800';
          });
          btn.className = 'biome-btn px-2 py-1.5 rounded-lg text-xs font-medium border transition bg-sky-500/25 border-sky-400/60 text-sky-200';
          AudioEngine.playGenerate();
          buildWorld();
        });
      });

      const bindSlider = (id, valId, key, fmt) => {
        const el = document.getElementById(id);
        el.addEventListener('input', () => {
          const v = parseFloat(el.value);
          state[key] = v;
          document.getElementById(valId).textContent = fmt(v);
          buildWorld();
        });
      };

      bindSlider('slider-height', 'val-height', 'mountainHeight', (v) => v);
      bindSlider('slider-water', 'val-water', 'waterLevel', (v) => v.toFixed(1));
      bindSlider('slider-scale', 'val-scale', 'terrainScale', (v) => v);
      document.getElementById('slider-trees').addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        state.treeDensity = v / 100;
        document.getElementById('val-trees').textContent = `${v}%`;
        buildWorld();
      });

      document.getElementById('slider-time').addEventListener('input', (e) => {
        state.timeOfDay = parseFloat(e.target.value);
        state.autoCycle = false;
        document.getElementById('chk-autocycle').checked = false;
      });

      document.getElementById('chk-autocycle').addEventListener('change', (e) => {
        state.autoCycle = e.target.checked;
      });

      document.querySelectorAll('.dpad-btn').forEach((btn) => {
        const k = btn.dataset.key;
        const press = (e) => { e.preventDefault(); keys[k] = true; };
        const release = (e) => { e.preventDefault(); keys[k] = false; };
        btn.addEventListener('mousedown', press);
        btn.addEventListener('mouseup', release);
        btn.addEventListener('mouseleave', release);
        btn.addEventListener('touchstart', press, { passive: false });
        btn.addEventListener('touchend', release);
      });

      const jumpBtn = document.getElementById('btn-jump');
      const jumpDown = (e) => { e.preventDefault(); keys['Space'] = true; };
      const jumpUp = (e) => { e.preventDefault(); keys['Space'] = false; };
      jumpBtn.addEventListener('mousedown', jumpDown);
      jumpBtn.addEventListener('mouseup', jumpUp);
      jumpBtn.addEventListener('mouseleave', jumpUp);
      jumpBtn.addEventListener('touchstart', jumpDown, { passive: false });
      jumpBtn.addEventListener('touchend', jumpUp);
    }

    // =========================================================
    // 12. MAIN INIT & RENDER LOOP
    // =========================================================
    function initScene() {
      const container = document.getElementById('canvas-container');
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x7dd3fc);
      scene.fog = new THREE.FogExp2(0x7dd3fc, 0.0024);

      camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.3, 950);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);

      hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.7);
      scene.add(hemiLight);

      sunLight = new THREE.DirectionalLight(0xfffbeb, 1.15);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = 1024;
      sunLight.shadow.mapSize.height = 1024;
      sunLight.shadow.camera.near = 10;
      sunLight.shadow.camera.far = 650;
      const d = 220;
      sunLight.shadow.camera.left = -d;
      sunLight.shadow.camera.right = d;
      sunLight.shadow.camera.top = d;
      sunLight.shadow.camera.bottom = -d;
      scene.add(sunLight);

      moonLight = new THREE.DirectionalLight(0x60a5fa, 0.0);
      moonLight.position.set(-50, 70, 50);
      scene.add(moonLight);

      sunMesh = new THREE.Mesh(
        new THREE.SphereGeometry(5.5, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      scene.add(sunMesh);

      const starGeo = new THREE.BufferGeometry();
      const starVerts = [];
      for (let i = 0; i < 600; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random());
        const r = 420;
        starVerts.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
      }
      starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVerts, 3));
      starField = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, transparent: true, opacity: 0 }));
      scene.add(starField);

      blocksGroup = new THREE.Group();
      scene.add(blocksGroup);

      createAvatars();
      buildWorld();

      const dom = renderer.domElement;
      dom.addEventListener('contextmenu', (e) => e.preventDefault());

      dom.addEventListener('pointerdown', (e) => {
        isDragging = true;
        pointerDownPos.x = e.clientX;
        pointerDownPos.y = e.clientY;
        lastPointer.x = e.clientX;
        lastPointer.y = e.clientY;
        AudioEngine.init();
      });

      window.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - lastPointer.x;
        const dy = e.clientY - lastPointer.y;
        lastPointer.x = e.clientX;
        lastPointer.y = e.clientY;

        if (state.mode === 'jet') {
          jet.yaw -= dx * 0.0045;
          jet.pitch = Math.max(-0.65, Math.min(0.65, jet.pitch - dy * 0.0045));
        } else {
          camState.yaw -= dx * 0.0055;
          camState.pitch = Math.max(-1.35, Math.min(-0.08, camState.pitch - dy * 0.0055));
        }
      });

      window.addEventListener('pointerup', (e) => {
        if (isDragging) {
          const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
          if (moved < 6 && e.target === dom) {
            handleBlockInteraction(e.clientX, e.clientY, e.button === 2);
          }
        }
        isDragging = false;
      });

      dom.addEventListener('wheel', (e) => {
        e.preventDefault();
        camState.distance = Math.max(12, Math.min(240, camState.distance + e.deltaY * 0.08));
      }, { passive: false });

      window.addEventListener('keydown', (e) => {
        if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
        keys[e.code] = true;
        if (e.key >= '1' && e.key <= '5') selectBlock(parseInt(e.key, 10) - 1);
        if (e.code === 'KeyB') document.getElementById('btn-break-tool').click();
      });
      window.addEventListener('keyup', (e) => { keys[e.code] = false; });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      clock = new THREE.Clock();
      if (animFrameId) cancelAnimationFrame(animFrameId);
      animate();
    }

    function animate() {
      animFrameId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;

      updateAtmosphere(dt);
      updateMovement(dt);

      // Water ripples
      if (waterMesh) {
        const pos = waterMesh.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const z = pos.getZ(i);
          pos.setY(i, Math.sin(x * 0.18 + elapsed * 1.8) * 0.18 + Math.cos(z * 0.18 + elapsed * 1.4) * 0.18);
        }
        pos.needsUpdate = true;
      }

      // Crystals
      crystals.forEach((c) => {
        if (c.userData.collected) return;
        c.rotation.y += dt * 1.8;
        c.position.y = c.userData.baseY + Math.sin(elapsed * 2.5 + c.userData.phase) * 0.35;

        if (state.mode === 'explore') {
          const dx = c.position.x - player.pos.x;
          const dz = c.position.z - player.pos.z;
          const dy = c.position.y - (player.pos.y + 1.0);
          if (dx * dx + dz * dz + dy * dy < 6.5) {
            c.userData.collected = true;
            c.visible = false;
            state.collected++;
            updateCrystalUI();
            AudioEngine.playChime(520 + state.collected * 35);
            spawnBurst(c.position, BIOMES[state.biome].crystalColor);
            if (state.collected >= state.totalCrystals) {
              showToast(t('toastCrystals'));
            }
          }
        }
      });

      // Arcade Rings pulse & Jet collision
      rings.forEach((r, idx) => {
        if (r.userData.passed) return;
        const isTarget = idx === currentRingIndex;
        const pulse = isTarget ? 1.15 + Math.sin(elapsed * 5) * 0.08 : 1.0;
        r.scale.setScalar(pulse);
        r.rotation.z += dt * (isTarget ? 1.2 : 0.4);

        if (state.mode === 'jet' && isTarget) {
          if (jet.pos.distanceTo(r.position) < 5.6) {
            r.userData.passed = true;
            r.visible = false;
            state.ringScore += 100;
            AudioEngine.playRing();
            spawnBurst(r.position, 0xfbbf24);
            currentRingIndex++;

            if (currentRingIndex < rings.length) {
              const nextR = rings[currentRingIndex];
              nextR.material.color.setHex(0xfbbf24);
              nextR.material.emissive.setHex(0xf59e0b);
              nextR.material.emissiveIntensity = 0.9;
            } else {
              showToast(t('toastRings'));
              spawnRingsCourse();
            }
            updateJetHUD();
          }
        }
      });

      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.userData.life -= dt * 1.4;
        if (p.userData.life <= 0) {
          scene.remove(p);
          p.geometry.dispose();
          p.material.dispose();
          particles.splice(i, 1);
        } else {
          p.userData.vel.y -= 18 * dt;
          p.position.addScaledVector(p.userData.vel, dt);
          p.material.opacity = p.userData.life;
          p.scale.setScalar(p.userData.life);
        }
      }

      renderer.render(scene, camera);
    }

    window.onload = () => {
      setupUI();
      initScene();
    };
