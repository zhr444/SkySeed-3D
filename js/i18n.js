// 1B. MULTILINGUAL (i18n) — 10 LANGUAGES + FLAGS
    // =========================================================
    const LANGUAGES = [
      { code: 'RU', name: 'Русский', flag: '🇷🇺' },
      { code: 'EN', name: 'English', flag: '🇬🇧' },
      { code: 'ES', name: 'Español', flag: '🇪🇸' },
      { code: 'FR', name: 'Français', flag: '🇫🇷' },
      { code: 'ZH-CN', name: '简体中文', flag: '🇨🇳' },
      { code: 'ZH-TW', name: '繁體中文', flag: '🇹🇼' },
      { code: 'KK', name: 'Қазақша', flag: '🇰🇿' },
      { code: 'BY', name: 'Беларуская', flag: '🇧🇾' },
      { code: 'UK', name: 'Українська', flag: '🇺🇦' },
      { code: 'UZ', name: "O'zbekcha", flag: '🇺🇿' }
    ];

    const TRANSLATIONS = {
      RU: {
        biomePrefix: 'Биом', modeFly: 'Камера', modeExplore: 'Игрок', modeJet: 'Истребитель',
        btnWorld: 'Мир', jetSpeed: 'Скорость', jetRing: 'Кольцо', panelTitle: 'Генератор мира',
        seedLabel: 'Сид (Seed)', biomeLabel: 'Биом', biome_earth: 'Земля', biome_alpine: 'Альпы',
        biome_archipelago: 'Острова', biome_neon: 'Кибер-мир', lblHeight: 'Высота гор',
        lblWater: 'Уровень воды', lblScale: 'Масштаб рельефа', lblTrees: 'Плотность леса',
        lblTime: 'Время суток', lblAuto: 'Авто', btnNewWorld: 'Новый мир',
        ctrlTitle: 'Управление:', ctrlMouse: '• Мышь / палец: поворот / курс',
        ctrlMove: '• WASD / Стрелки: движение', ctrlPlace: '• Клик по земле: поставить блок',
        ctrlBreak: '• ПКМ / ⛏️: сломать блок', jumpUp: 'Вверх', jumpJump: 'Прыжок', jumpBoost: 'Ускорение',
        toastExplore: '🏃 Игрок: собирай кристаллы и строй блоки (клик)',
        toastJet: '✈️ Лети сквозь золотое кольцо! Пробел — форсаж',
        toastBreak: '⛏️ Режим разрушения блоков', toastClear: '🗑️ Все блоки очищены',
        toastCrystals: '🏆 Все кристаллы собраны!', toastRings: '🔥 Трасса пройдена! Новые кольца!'
      },
      EN: {
        biomePrefix: 'Biome', modeFly: 'Camera', modeExplore: 'Player', modeJet: 'Fighter Jet',
        btnWorld: 'World', jetSpeed: 'Speed', jetRing: 'Ring', panelTitle: 'World Generator',
        seedLabel: 'Seed', biomeLabel: 'Biome', biome_earth: 'Earth', biome_alpine: 'Alpine',
        biome_archipelago: 'Islands', biome_neon: 'Cyber World', lblHeight: 'Mountain Height',
        lblWater: 'Water Level', lblScale: 'Terrain Scale', lblTrees: 'Forest Density',
        lblTime: 'Time of Day', lblAuto: 'Auto', btnNewWorld: 'New World',
        ctrlTitle: 'Controls:', ctrlMouse: '• Mouse / touch: look / steer',
        ctrlMove: '• WASD / Arrows: move', ctrlPlace: '• Click ground: place block',
        ctrlBreak: '• Right-click / ⛏️: break block', jumpUp: 'Up', jumpJump: 'Jump', jumpBoost: 'Boost',
        toastExplore: '🏃 Player: collect crystals & build blocks (click)',
        toastJet: '✈️ Fly through the gold ring! Space — boost',
        toastBreak: '⛏️ Block break mode', toastClear: '🗑️ All blocks cleared',
        toastCrystals: '🏆 All crystals collected!', toastRings: '🔥 Course cleared! New rings!'
      },
      ES: {
        biomePrefix: 'Bioma', modeFly: 'Cámara', modeExplore: 'Jugador', modeJet: 'Caza',
        btnWorld: 'Mundo', jetSpeed: 'Velocidad', jetRing: 'Anillo', panelTitle: 'Generador',
        seedLabel: 'Semilla (Seed)', biomeLabel: 'Bioma', biome_earth: 'Tierra', biome_alpine: 'Alpes',
        biome_archipelago: 'Islas', biome_neon: 'Ciber-mundo', lblHeight: 'Altura montañas',
        lblWater: 'Nivel del agua', lblScale: 'Escala terreno', lblTrees: 'Densidad bosque',
        lblTime: 'Hora del día', lblAuto: 'Auto', btnNewWorld: 'Nuevo mundo',
        ctrlTitle: 'Controles:', ctrlMouse: '• Ratón / táctil: girar / rumbo',
        ctrlMove: '• WASD / Flechas: mover', ctrlPlace: '• Clic en suelo: poner bloque',
        ctrlBreak: '• Clic der. / ⛏️: romper', jumpUp: 'Subir', jumpJump: 'Saltar', jumpBoost: 'Turbo',
        toastExplore: '🏃 Jugador: ¡recoge cristales y construye!',
        toastJet: '✈️ ¡Cruza el anillo dorado! Espacio — turbo',
        toastBreak: '⛏️ Modo romper bloques', toastClear: '🗑️ Bloques eliminados',
        toastCrystals: '🏆 ¡Todos los cristales recogidos!', toastRings: '🔥 ¡Circuito completado!'
      },
      FR: {
        biomePrefix: 'Biome', modeFly: 'Caméra', modeExplore: 'Joueur', modeJet: 'Chasseur',
        btnWorld: 'Monde', jetSpeed: 'Vitesse', jetRing: 'Anneau', panelTitle: 'Générateur',
        seedLabel: 'Graine (Seed)', biomeLabel: 'Biome', biome_earth: 'Terre', biome_alpine: 'Alpes',
        biome_archipelago: 'Îles', biome_neon: 'Cyber-monde', lblHeight: 'Hauteur monts',
        lblWater: "Niveau d'eau", lblScale: 'Échelle terrain', lblTrees: 'Densité forêt',
        lblTime: 'Heure du jour', lblAuto: 'Auto', btnNewWorld: 'Nouveau monde',
        ctrlTitle: 'Commandes:', ctrlMouse: '• Souris / tactile: vue / cap',
        ctrlMove: '• WASD / Flèches: bouger', ctrlPlace: '• Clic sol: poser bloc',
        ctrlBreak: '• Clic droit / ⛏️: casser', jumpUp: 'Monter', jumpJump: 'Sauter', jumpBoost: 'Turbo',
        toastExplore: '🏃 Joueur: récoltez des cristaux et bâtissez !',
        toastJet: '✈️ Traversez l’anneau doré ! Espace — turbo',
        toastBreak: '⛏️ Mode destruction', toastClear: '🗑️ Blocs effacés',
        toastCrystals: '🏆 Tous les cristaux récoltés !', toastRings: '🔥 Parcours terminé !'
      },
      'ZH-CN': {
        biomePrefix: '群系', modeFly: '视角', modeExplore: '玩家', modeJet: '战机',
        btnWorld: '世界', jetSpeed: '速度', jetRing: '光环', panelTitle: '世界生成器',
        seedLabel: '种子 (Seed)', biomeLabel: '生物群系', biome_earth: '地球', biome_alpine: '雪山',
        biome_archipelago: '群岛', biome_neon: '赛博世界', lblHeight: '山脉高度',
        lblWater: '水位', lblScale: '地形缩放', lblTrees: '森林密度',
        lblTime: '时间', lblAuto: '自动', btnNewWorld: '生成新世界',
        ctrlTitle: '操作说明:', ctrlMouse: '• 鼠标/触控: 旋转/转向',
        ctrlMove: '• WASD / 方向键: 移动', ctrlPlace: '• 点击地面: 放置方块',
        ctrlBreak: '• 右键 / ⛏️: 破坏方块', jumpUp: '上升', jumpJump: '跳跃', jumpBoost: '加速',
        toastExplore: '🏃 玩家模式: 收集水晶并建造方块',
        toastJet: '✈️ 穿过金色光环！空格键加速',
        toastBreak: '⛏️ 破坏方块模式', toastClear: '🗑️ 已清除所有方块',
        toastCrystals: '🏆 已收集全部水晶！', toastRings: '🔥 赛道完成！新光环已生成'
      },
      'ZH-TW': {
        biomePrefix: '群系', modeFly: '視角', modeExplore: '玩家', modeJet: '戰機',
        btnWorld: '世界', jetSpeed: '速度', jetRing: '光環', panelTitle: '世界生成器',
        seedLabel: '種子 (Seed)', biomeLabel: '生物群系', biome_earth: '地球', biome_alpine: '雪山',
        biome_archipelago: '群島', biome_neon: '賽博世界', lblHeight: '山脈高度',
        lblWater: '水位', lblScale: '地形縮放', lblTrees: '森林密度',
        lblTime: '時間', lblAuto: '自動', btnNewWorld: '生成新世界',
        ctrlTitle: '操作說明:', ctrlMouse: '• 滑鼠/觸控: 旋轉/轉向',
        ctrlMove: '• WASD / 方向鍵: 移動', ctrlPlace: '• 點擊地面: 放置方塊',
        ctrlBreak: '• 右鍵 / ⛏️: 破壞方塊', jumpUp: '上升', jumpJump: '跳躍', jumpBoost: '加速',
        toastExplore: '🏃 玩家模式: 收集水晶並建造方塊',
        toastJet: '✈️ 穿過金色光環！空白鍵加速',
        toastBreak: '⛏️ 破壞方塊模式', toastClear: '🗑️ 已清除所有方塊',
        toastCrystals: '🏆 已收集全部水晶！', toastRings: '🔥 賽道完成！新光環已生成'
      },
      KK: {
        biomePrefix: 'Биом', modeFly: 'Камера', modeExplore: 'Ойыншы', modeJet: 'Ұшақ',
        btnWorld: 'Әлем', jetSpeed: 'Жылдамдық', jetRing: 'Сақина', panelTitle: 'Әлем генераторы',
        seedLabel: 'Сид (Seed)', biomeLabel: 'Биом', biome_earth: 'Жер', biome_alpine: 'Альпі',
        biome_archipelago: 'Аралдар', biome_neon: 'Кибер-әлем', lblHeight: 'Тау биіктігі',
        lblWater: 'Су деңгейі', lblScale: 'Рельеф масштабы', lblTrees: 'Орман тығыздығы',
        lblTime: 'Тәулік уақыты', lblAuto: 'Авто', btnNewWorld: 'Жаңа әлем',
        ctrlTitle: 'Басқару:', ctrlMouse: '• Тінтуір / саусақ: бұру / бағыт',
        ctrlMove: '• WASD / Бағыттауыш: қозғалыс', ctrlPlace: '• Жерді басу: блок қою',
        ctrlBreak: '• Оң батырма / ⛏️: блок бұзу', jumpUp: 'Жоғары', jumpJump: 'Секіру', jumpBoost: 'Үдету',
        toastExplore: '🏃 Ойыншы: кристалдар жинап, блок қой!',
        toastJet: '✈️ Алтын сақинадан өт! Пробел — үдету',
        toastBreak: '⛏️ Блок бұзу режимі', toastClear: '🗑️ Барлық блоктар өшірілді',
        toastCrystals: '🏆 Барлық кристалдар жиналды!', toastRings: '🔥 Трасса өтілді! Жаңа сақиналар!'
      },
      BY: {
        biomePrefix: 'Біём', modeFly: 'Камера', modeExplore: 'Гулец', modeJet: 'Знішчальнік',
        btnWorld: 'Свет', jetSpeed: 'Хуткасць', jetRing: 'Кальцо', panelTitle: 'Генератар свету',
        seedLabel: 'Сід (Seed)', biomeLabel: 'Біём', biome_earth: 'Зямля', biome_alpine: 'Альпы',
        biome_archipelago: 'Астравы', biome_neon: 'Кібер-свет', lblHeight: 'Вышыня гор',
        lblWater: 'Узровень вады', lblScale: 'Маштаб рэльефу', lblTrees: 'Шчыльнасць лесу',
        lblTime: 'Час сутак', lblAuto: 'Аўта', btnNewWorld: 'Новы свет',
        ctrlTitle: 'Кіраванне:', ctrlMouse: '• Мыш / палец: паварот / курс',
        ctrlMove: '• WASD / Стрэлкі: рух', ctrlPlace: '• Клік па зямлі: паставіць блок',
        ctrlBreak: '• ПКМ / ⛏️: зламаць блок', jumpUp: 'Уверх', jumpJump: 'Скачок', jumpBoost: 'Фарсаж',
        toastExplore: '🏃 Гулец: збірай крышталі і будуй блокі!',
        toastJet: '✈️ Ляці скрозь залатое кальцо! Прабел — фарсаж',
        toastBreak: '⛏️ Рэжым разбурэння блокаў', toastClear: '🗑️ Усе блокі ачышчаны',
        toastCrystals: '🏆 Усе крышталі сабраны!', toastRings: '🔥 Траса пройдзена! Новыя кольцы!'
      },
      UK: {
        biomePrefix: 'Біом', modeFly: 'Камера', modeExplore: 'Гравець', modeJet: 'Винищувач',
        btnWorld: 'Світ', jetSpeed: 'Швидкість', jetRing: 'Кільце', panelTitle: 'Генератор світу',
        seedLabel: 'Сід (Seed)', biomeLabel: 'Біом', biome_earth: 'Земля', biome_alpine: 'Альпи',
        biome_archipelago: 'Острови', biome_neon: 'Кібер-світ', lblHeight: 'Висота гір',
        lblWater: 'Рівень води', lblScale: 'Масштаб рельєфу', lblTrees: 'Щільність лісу',
        lblTime: 'Час доби', lblAuto: 'Авто', btnNewWorld: 'Новий світ',
        ctrlTitle: 'Керування:', ctrlMouse: '• Миша / палець: поворот / курс',
        ctrlMove: '• WASD / Стрілки: рух', ctrlPlace: '• Клік по землі: поставити блок',
        ctrlBreak: '• ПКМ / ⛏️: зламати блок', jumpUp: 'Вгору', jumpJump: 'Стрибок', jumpBoost: 'Форсаж',
        toastExplore: '🏃 Гравець: збирай кристали та будуй блоки!',
        toastJet: '✈️ Лети крізь золоте кільце! Пробіл — форсаж',
        toastBreak: '⛏️ Режим руйнування блоків', toastClear: '🗑️ Усі блоки очищено',
        toastCrystals: '🏆 Усі кристали зібрано!', toastRings: '🔥 Трасу пройдено! Нові кільця!'
      },
      UZ: {
        biomePrefix: 'Biom', modeFly: 'Kamera', modeExplore: "O'yinchi", modeJet: 'Qiruvchi',
        btnWorld: 'Dunyo', jetSpeed: 'Tezlik', jetRing: 'Halqa', panelTitle: 'Dunyo generatori',
        seedLabel: 'Sid (Seed)', biomeLabel: 'Biom', biome_earth: 'Yer', biome_alpine: 'Alp',
        biome_archipelago: 'Orollar', biome_neon: 'Kiber-dunyo', lblHeight: "Tog' balandligi",
        lblWater: 'Suv sathi', lblScale: 'Relyef masshtabi', lblTrees: "O'rmon zichligi",
        lblTime: 'Sutka vaqti', lblAuto: 'Avto', btnNewWorld: 'Yangi dunyo',
        ctrlTitle: 'Boshqaruv:', ctrlMouse: '• Sichqoncha / barmoq: burilish',
        ctrlMove: '• WASD / Strelkalar: harakat', ctrlPlace: '• Yerga bosish: blok qo‘yish',
        ctrlBreak: '• O‘ng tugma / ⛏️: blok buzish', jumpUp: 'Yuqoriga', jumpJump: 'Sakrash', jumpBoost: 'Tezlash',
        toastExplore: "🏃 O'yinchi: kristallarni yig' va bloklar qur!",
        toastJet: "✈️ Oltin halqadan uchib o't! Probel — tezlik",
        toastBreak: '⛏️ Blok buzish rejimi', toastClear: '🗑️ Barcha bloklar tozalandi',
        toastCrystals: '🏆 Barcha kristallar yig‘ildi!', toastRings: '🔥 Trassa o‘tildi! Yangi halqalar!'
      }
    };

    let currentLang = 'RU';
    try {
      const savedLang = localStorage.getItem('aerovoxel_lang');
      if (savedLang && TRANSLATIONS[savedLang]) currentLang = savedLang;
    } catch (e) {}

    function t(key) {
      return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.RU[key] || key;
    }

    function applyLanguage(code) {
      if (!TRANSLATIONS[code]) return;
      currentLang = code;
      try { localStorage.setItem('aerovoxel_lang', code); } catch (e) {}
      const langObj = LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
      document.getElementById('lang-current-flag').textContent = langObj.flag;
      document.getElementById('lang-current-code').textContent = langObj.code;

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const k = el.getAttribute('data-i18n');
        el.textContent = t(k);
      });

      document.getElementById('biome-badge').textContent = `${t('biomePrefix')}: ${t('biome_' + state.biome)}`;
      const jumpKey = state.mode === 'explore' ? 'jumpJump' : (state.mode === 'jet' ? 'jumpBoost' : 'jumpUp');
      document.getElementById('jump-label').textContent = t(jumpKey);
      renderLangMenu();
    }

    function renderLangMenu() {
      const list = document.getElementById('lang-options-list');
      if (!list) return;
      list.innerHTML = '';
      LANGUAGES.forEach((lang) => {
        const btn = document.createElement('button');
        const active = lang.code === currentLang;
        btn.className = 'macos-lang-item w-full text-left px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between text-slate-100';
        btn.innerHTML = `<span class="flex items-center gap-2"><span class="w-4 text-center text-sky-400 font-bold">${active ? '✓' : ''}</span><span>${lang.flag}</span><span>${lang.name} (${lang.code})</span></span>`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          applyLanguage(lang.code);
          document.getElementById('lang-dropdown').classList.add('hidden');
        });
        list.appendChild(btn);
      });
    }

    // =========================================================
