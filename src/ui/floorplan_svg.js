// ==============================================================
// SmartHome_IoT_Sim - UI: Realistic Single-Story Architectural House Floor Plan
// แปลนบ้านชั้นเดียว (2 ห้องนอน • 1 ห้องน้ำ • 1 ห้องนั่งเล่น • 1 ห้องครัว • ที่จอดรถ • สวนรอบบ้าน)
// แสดงผลการทำงานจริงของอุปกรณ์ IoT ทุกบทเรียน (01-08) แบบภาพตัดมองจากด้านบน
// ==============================================================

function fpTree(cx, cy, r, shade) {
    var col = shade || '#5d8f4f';
    return '<g class="fp-tree">' +
        '<circle cx="' + (cx + 4) + '" cy="' + (cy + 5) + '" r="' + r + '" fill="rgba(0,0,0,0.22)"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + col + '" stroke="#2f4d28" stroke-width="1.2"/>' +
        '<circle cx="' + (cx - r * 0.25) + '" cy="' + (cy - r * 0.22) + '" r="' + (r * 0.62) + '" fill="#7fb069" fill-opacity="0.72"/>' +
        '<circle cx="' + (cx + r * 0.24) + '" cy="' + (cy - r * 0.14) + '" r="' + (r * 0.44) + '" fill="#99c57e" fill-opacity="0.65"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.18) + '" fill="#3d6133" fill-opacity="0.55"/>' +
    '</g>';
}

function fpStepRow(x, y, count, dx, dy, w, h) {
    var s = '';
    for (var i = 0; i < count; i++) {
        s += '<rect x="' + (x + i * dx) + '" y="' + (y + i * dy) + '" width="' + w + '" height="' + h + '" rx="2" class="fp-stepstone"/>';
    }
    return s;
}

function renderFloorPlanSvg(lesson, sim, ui) {
    var livingLampOn = Boolean(sim.loadsOn && sim.loadsOn.livingLamp);
    var kitchenLampOn = Boolean(sim.loadsOn && sim.loadsOn.kitchenLamp);
    var hallLampOn = Boolean(sim.loadsOn && sim.loadsOn.hallLamp);
    var bed1LampOn = Boolean(sim.loadsOn && sim.loadsOn.bed1Lamp);
    var curtainOpenOn = Boolean(sim.loadsOn && sim.loadsOn.curtainOpen);
    var curtainCloseOn = Boolean(sim.loadsOn && sim.loadsOn.curtainClose);
    var bathHeaterOn = Boolean(sim.loadsOn && sim.loadsOn.bathHeater);
    var laundryPowerOn = Boolean(sim.loadsOn && sim.loadsOn.laundryPower);
    var waterLeakOn = Boolean(lesson.controls && lesson.controls.waterLeakSensor && ui.waterLeak);
    var garageLampOn = Boolean(sim.loadsOn && sim.loadsOn.garageLamp);
    var garageGateOn = Boolean(sim.loadsOn && sim.loadsOn.garageGate);
    var livingAcOn = Boolean(sim.loadsOn && sim.loadsOn.livingAC);
    var livingFanOn = Boolean(sim.loadsOn && sim.loadsOn.livingFan);
    var alarmBuzzerOn = Boolean(sim.loadsOn && sim.loadsOn.alarmBuzzer);
    var gardenPumpOn = Boolean(sim.loadsOn && sim.loadsOn.gardenPump);
    var hasFanLesson = (lesson.loads || []).some(function (ld) { return ld.id === 'livingFan'; });
    var isDark = lesson.controls && lesson.controls.ldrSensor ? (Number(ui.lux != null ? ui.lux : 80) <= 30) : false;
    var temp = Number(ui.temperature != null ? ui.temperature : 24);
    var doorOpen = Boolean(lesson.controls && lesson.controls.doorSensor && ui.doorOpen);
    var gasPpm = Number(ui.gasPpm != null ? ui.gasPpm : 80);
    var gasLeak = Boolean(lesson.controls && lesson.controls.gasSensor && gasPpm >= 300);
    var soilVal = Number(ui.soilMoisture != null ? ui.soilMoisture : 60);
    var motionOn = Boolean(lesson.controls && lesson.controls.pirSensor && ui.motionDetected);
    var hasDanger = Boolean(sim.hasDanger);
    var dangerText = sim.crossDomainDanger
        ? 'อันตราย! ต่อไฟ 220VAC เข้าฝั่ง DC/Arduino!'
        : (sim.shortCircuitAC ? 'ลัดวงจร! สาย L ชน N!' : (sim.shortCircuitDC ? 'ลัดวงจรฝั่ง DC (5V ชน GND)!' : ''));

    var out = [];
    out.push('<svg class="fp-svg' + (isDark ? ' is-night' : '') + '" viewBox="0 0 760 560" role="img" aria-label="แปลนบ้านชั้นเดียว Smart Home ภาพตัดมองจากด้านบน">');
    out.push('<defs>' +
        '<radialGradient id="fpLampGlow" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#fef08a" stop-opacity="0.88"/>' +
            '<stop offset="55%" stop-color="#facc15" stop-opacity="0.34"/>' +
            '<stop offset="100%" stop-color="#facc15" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<radialGradient id="fpGasGlow" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#ef4444" stop-opacity="0.52"/>' +
            '<stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<pattern id="fpWood" width="12" height="48" patternUnits="userSpaceOnUse">' +
            '<rect width="12" height="48" fill="#d9be98"/>' +
            '<line x1="0" y1="0" x2="0" y2="48" stroke="#c0a177" stroke-width="0.9"/>' +
            '<line x1="0" y1="24" x2="12" y2="24" stroke="#c0a177" stroke-width="0.6" opacity="0.6"/>' +
        '</pattern>' +
        '<pattern id="fpTile" width="24" height="24" patternUnits="userSpaceOnUse">' +
            '<rect width="24" height="24" fill="#efe9dc"/>' +
            '<path d="M 24 0 L 0 0 0 24" fill="none" stroke="#d9d0be" stroke-width="0.8"/>' +
        '</pattern>' +
        '<pattern id="fpBathTile" width="16" height="16" patternUnits="userSpaceOnUse">' +
            '<rect width="16" height="16" fill="#cdd5d9"/>' +
            '<path d="M 16 0 L 0 0 0 16" fill="none" stroke="#b1bcc2" stroke-width="0.8"/>' +
        '</pattern>' +
        '<pattern id="fpPorchTile" width="20" height="12" patternUnits="userSpaceOnUse">' +
            '<rect width="20" height="12" fill="#c7c2b6"/>' +
            '<path d="M 20 0 L 0 0 0 12" fill="none" stroke="#a6a092" stroke-width="0.8"/>' +
        '</pattern>' +
        '<pattern id="fpGrassPat" width="28" height="28" patternUnits="userSpaceOnUse">' +
            '<rect width="28" height="28" fill="#89ad69"/>' +
            '<circle cx="6" cy="8" r="1.1" fill="#779c57" opacity="0.6"/>' +
            '<circle cx="20" cy="18" r="1.3" fill="#9bc07b" opacity="0.55"/>' +
            '<circle cx="14" cy="24" r="0.9" fill="#6f9250" opacity="0.5"/>' +
        '</pattern>' +
    '</defs>');

    // ============ 1. พื้นสนามหญ้า & รั้วรอบบ้าน ============
    out.push('<rect x="0" y="0" width="760" height="560" rx="14" class="fp-ground-bg"/>');
    out.push('<rect x="20" y="20" width="720" height="520" rx="4" fill="url(#fpGrassPat)" class="fp-lawn"/>');

    // พุ่มไม้แนวรั้ว (Hedges)
    out.push('<rect x="112" y="24" width="440" height="18" rx="8" fill="#4f7c3f" stroke="#315226" stroke-width="1"/>');
    out.push('<rect x="24" y="128" width="16" height="310" rx="8" fill="#4f7c3f" stroke="#315226" stroke-width="1"/>');
    out.push('<rect x="720" y="116" width="16" height="316" rx="8" fill="#4f7c3f" stroke="#315226" stroke-width="1"/>');
    out.push('<rect x="296" y="518" width="286" height="16" rx="8" fill="#4f7c3f" stroke="#315226" stroke-width="1"/>');

    // รั้วปูนสีขาวและเสารั้วรอบบ้าน
    out.push('<rect x="18" y="18" width="724" height="524" fill="none" stroke="#cbd5e1" stroke-width="5"/>');
    // เปิดช่องประตูรั้วหน้าบ้าน (ที่จอดรถ — แกว่งเปิดกว้างได้จริงในบท 14)
    out.push('<line x1="158" y1="542" x2="282" y2="542" stroke="#d4d4d0" stroke-width="7"/>');
    if (garageGateOn) {
        out.push('<line x1="160" y1="540" x2="160" y2="492" stroke="#0284c7" stroke-width="3.6"/>');
        out.push('<line x1="280" y1="540" x2="280" y2="492" stroke="#0284c7" stroke-width="3.6"/>');
    } else {
        out.push('<line x1="160" y1="540" x2="205" y2="516" stroke="#64748b" stroke-width="3"/>');
        out.push('<line x1="280" y1="540" x2="235" y2="516" stroke="#64748b" stroke-width="3"/>');
    }
    // เสารั้ว
    var pillars = [[18,18],[156,18],[376,18],[596,18],[742,18],[18,186],[18,370],[18,542],[156,542],[284,542],[512,542],[742,542],[742,186],[742,370]];
    pillars.forEach(function (p) {
        out.push('<rect x="' + (p[0] - 5) + '" y="' + (p[1] - 5) + '" width="10" height="10" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>');
    });

    // ============ 2. ทางเดินแผ่นหิน (Stepping Stones) ============
    out.push(fpStepRow(124, 62, 13, 20, 0, 12, 26)); // ทางเดินหลังบ้าน
    out.push(fpStepRow(84, 88, 9, 0, 22, 26, 12));  // ทางเดินซ้าย
    out.push(fpStepRow(636, 268, 9, 0, 22, 26, 12)); // ทางเดินขวา
    out.push(fpStepRow(296, 480, 9, 20, 0, 12, 26)); // ทางเดินหน้าบ้านซ้าย
    out.push(fpStepRow(488, 466, 8, 20, 0, 12, 26)); // ทางเดินหน้าบ้านขวา

    // มุมนั่งเล่นในสวน (ขวาบน)
    out.push('<g class="fp-patio-set">' +
        '<circle cx="654" cy="96" r="16" fill="#c4a47c" stroke="#7c5d3b" stroke-width="1.2"/>' +
        '<rect x="626" y="70" width="16" height="16" rx="3" fill="#d4b895" stroke="#7c5d3b" stroke-width="1" transform="rotate(-25 634 78)"/>' +
        '<rect x="670" y="72" width="16" height="16" rx="3" fill="#d4b895" stroke="#7c5d3b" stroke-width="1" transform="rotate(28 678 80)"/>' +
        '<rect x="668" y="106" width="16" height="16" rx="3" fill="#d4b895" stroke="#7c5d3b" stroke-width="1" transform="rotate(-18 676 114)"/>' +
    '</g>');

    // ============ 3. ที่จอดรถ & รถยนต์ ============
    out.push('<rect x="160" y="258" width="120" height="282" fill="#d4d4ce" stroke="#94a3b8" stroke-width="1"/>');
    out.push('<text x="220" y="276" text-anchor="middle" class="fp-arch-label">ที่จอดรถ</text>');
    // รถยนต์มองจากด้านบน
    out.push('<g class="fp-car" transform="translate(178 298)">' +
        '<rect x="5" y="6" width="84" height="148" rx="28" fill="rgba(0,0,0,0.2)"/>' +
        '<rect x="0" y="0" width="84" height="148" rx="26" fill="#e5dfd3" stroke="#52525b" stroke-width="1.8"/>' +
        '<path d="M 10 38 Q 42 26 74 38 L 69 60 Q 42 54 15 60 Z" fill="#334155"/>' + // กระจกหน้า
        '<rect x="14" y="58" width="56" height="44" rx="10" fill="#d6cfc2" stroke="#71717a" stroke-width="1"/>' + // หลังคา
        '<path d="M 15 102 Q 42 108 69 102 L 73 122 Q 42 132 11 122 Z" fill="#334155"/>' + // กระจกหลัง
        '<rect x="10" y="2" width="16" height="5" rx="2" fill="#fef9c3"/>' + // ไฟหน้า
        '<rect x="58" y="2" width="16" height="5" rx="2" fill="#fef9c3"/>' +
        '<rect x="12" y="141" width="16" height="4" rx="2" fill="#dc2626"/>' + // ไฟท้าย
        '<rect x="56" y="141" width="16" height="4" rx="2" fill="#dc2626"/>' +
        '<rect x="-6" y="42" width="8" height="12" rx="3" fill="#d6cfc2" stroke="#52525b" stroke-width="1"/>' + // กระจกมองข้าง
        '<rect x="82" y="42" width="8" height="12" rx="3" fill="#d6cfc2" stroke="#52525b" stroke-width="1"/>' +
    '</g>');

    // ============ 4. ลานซักล้าง & ระเบียงหน้าบ้าน ============
    out.push('<rect x="392" y="82" width="88" height="36" fill="url(#fpPorchTile)" stroke="#64748b" stroke-width="1.2"/>');
    out.push('<text x="436" y="102" text-anchor="middle" class="fp-arch-label-sm">ลานซักล้าง</text>');
    // ระเบียงหน้าบ้าน (Front Porch)
    out.push('<rect x="280" y="426" width="160" height="42" fill="url(#fpPorchTile)" stroke="#64748b" stroke-width="1.5"/>');
    out.push('<line x1="280" y1="458" x2="440" y2="458" stroke="#857f72" stroke-width="1.2"/>');
    out.push('<text x="360" y="451" text-anchor="middle" class="fp-arch-label">ระเบียงหน้าบ้าน</text>');

    // ============ 5. เงาตัวบ้าน & พื้นห้องทั้งหมด ============
    out.push('<rect x="166" y="124" width="450" height="308" rx="2" fill="rgba(0,0,0,0.22)"/>');
    // พื้นโถงกลาง / ห้องนั่งเล่น / ห้องครัว (กระเบื้องครีม)
    out.push('<rect x="160" y="118" width="450" height="308" fill="url(#fpTile)"/>');
    // พื้นห้องนอน 1 (ไม้)
    out.push('<rect x="160" y="118" width="142" height="140" fill="url(#fpWood)"/>');
    // พื้นห้องน้ำ (กระเบื้องเทาฟ้า)
    out.push('<rect x="302" y="118" width="82" height="110" fill="url(#fpBathTile)"/>');
    // พื้นห้องนอน 2 (ไม้)
    out.push('<rect x="440" y="282" width="170" height="144" fill="url(#fpWood)"/>');

    // Highlight ห้องเมื่อเปิดไฟหรือเปิดแอร์
    if (livingLampOn) {
        out.push('<rect x="280" y="282" width="160" height="144" fill="#fef08a" fill-opacity="0.22"/>');
    }
    if (kitchenLampOn) {
        out.push('<rect x="384" y="118" width="226" height="164" fill="#fef08a" fill-opacity="0.22"/>');
    }
    if (livingAcOn) {
        out.push('<rect x="280" y="282" width="160" height="144" fill="#38bdf8" fill-opacity="0.14"/>');
    }
    if (hallLampOn) {
        out.push('<rect x="280" y="426" width="160" height="42" fill="#fef08a" fill-opacity="0.28"/>');
    }
    if (bed1LampOn) {
        out.push('<rect x="160" y="118" width="142" height="140" fill="#fef08a" fill-opacity="0.22"/>');
    }
    if (garageLampOn) {
        out.push('<rect x="160" y="258" width="120" height="282" fill="#fef08a" fill-opacity="0.22"/>');
    }

    // ============ 6. เฟอร์นิเจอร์ภายในบ้าน (มองจากด้านบน) ============
    // --- ห้องนอน 1 (Bed, Rug, Wardrobe) ---
    out.push('<rect x="180" y="142" width="76" height="86" rx="3" fill="#e6d7c1" fill-opacity="0.65"/>'); // พรม
    out.push('<rect x="172" y="148" width="74" height="62" rx="4" fill="#c9b496" stroke="#7c5d3b" stroke-width="1.2"/>'); // เตียง
    out.push('<rect x="176" y="153" width="18" height="24" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.9"/>'); // หมอน
    out.push('<rect x="176" y="181" width="18" height="24" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.9"/>');
    out.push('<rect x="198" y="150" width="46" height="58" rx="3" fill="#f1ece1" stroke="#c0a177" stroke-width="1"/>'); // ผ้าห่ม
    out.push('<rect x="164" y="130" width="16" height="14" rx="2" fill="#9c7a54" stroke="#5b432a" stroke-width="1"/>'); // โต๊ะข้างเตียง
    out.push('<rect x="164" y="214" width="16" height="14" rx="2" fill="#9c7a54" stroke="#5b432a" stroke-width="1"/>');
    out.push('<rect x="274" y="128" width="22" height="88" rx="2" fill="#9e7b56" stroke="#5b432a" stroke-width="1.1"/>'); // ตู้เสื้อผ้า
    out.push('<rect x="188" y="242" width="60" height="10" rx="2" fill="#8b6946"/>'); // ชั้นทีวี
    out.push('<text x="228" y="184" text-anchor="middle" class="fp-arch-label">ห้องนอน 1</text>');

    // --- ห้องน้ำ (Shower, Toilet, Sink) ---
    out.push('<line x1="302" y1="164" x2="352" y2="164" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>'); // กั้นโซนเปียก
    out.push('<ellipse cx="364" cy="150" rx="11" ry="14" fill="#f8fafc" stroke="#64748b" stroke-width="1.1"/>'); // โถสุขภัณฑ์
    out.push('<rect x="368" y="140" width="10" height="20" rx="2" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>');
    out.push('<rect x="356" y="188" width="22" height="30" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>'); // อ่างล้างหน้า
    out.push('<circle cx="366" cy="203" r="7" fill="#f8fafc" stroke="#64748b" stroke-width="1"/>');
    out.push('<text x="334" y="196" text-anchor="middle" class="fp-arch-label-sm">ห้องน้ำ</text>');

    // --- ห้องครัว / ทานอาหาร (Counter, Stove, Sink, Fridge, Dining Table) ---
    out.push('<rect x="392" y="124" width="28" height="106" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>'); // เคาน์เตอร์เตา
    out.push('<rect x="420" y="124" width="184" height="28" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>'); // เคาน์เตอร์ซิงค์
    // เตาแก๊ส (4 หัว)
    out.push('<rect x="395" y="160" width="22" height="34" rx="2" fill="#334155"/>');
    out.push('<circle cx="401" cy="169" r="3.5" fill="#94a3b8"/><circle cx="411" cy="169" r="3.5" fill="#94a3b8"/>' +
             '<circle cx="401" cy="184" r="3.5" fill="#94a3b8"/><circle cx="411" cy="184" r="3.5" fill="#94a3b8"/>');
    // ซิงค์ล้างจาน
    out.push('<rect x="498" y="128" width="38" height="20" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>');
    out.push('<circle cx="517" cy="138" r="3" fill="#64748b"/>');
    // ตู้เย็น
    out.push('<rect x="392" y="204" width="28" height="28" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>');
    // โต๊ะทานอาหาร + เก้าอี้ 6 ตัว
    out.push('<rect x="488" y="196" width="84" height="44" rx="5" fill="#b48a5c" stroke="#6c4d2c" stroke-width="1.3"/>');
    [496, 524, 552].forEach(function (cx) {
        out.push('<rect x="' + cx + '" y="185" width="16" height="9" rx="2" fill="#c9a176" stroke="#6c4d2c" stroke-width="1"/>');
        out.push('<rect x="' + cx + '" y="242" width="16" height="9" rx="2" fill="#c9a176" stroke="#6c4d2c" stroke-width="1"/>');
    });
    out.push('<text x="530" y="176" text-anchor="middle" class="fp-arch-label">ห้องครัว / ทานอาหาร</text>');

    // --- ห้องนั่งเล่น (L-Shaped Sofa, Rug, Coffee Table, TV) ---
    out.push('<rect x="302" y="308" width="96" height="90" rx="3" fill="#e5d7c1" fill-opacity="0.7"/>'); // พรม
    out.push('<path d="M 288 308 L 316 308 L 316 378 L 354 378 L 354 402 L 288 402 Z" fill="#cbb9a1" stroke="#6f5e4b" stroke-width="1.2"/>'); // โซฟา L
    out.push('<rect x="336" y="334" width="32" height="36" rx="3" fill="#b48a5c" stroke="#6c4d2c" stroke-width="1.1"/>'); // โต๊ะกลาง
    out.push('<rect x="424" y="316" width="12" height="72" rx="2" fill="#8b6946"/>'); // ชั้นทีวี
    out.push('<text x="360" y="300" text-anchor="middle" class="fp-arch-label">ห้องนั่งเล่น</text>');

    // --- ห้องนอน 2 (Bed, Rug, Wardrobe, TV) ---
    out.push('<rect x="502" y="318" width="76" height="86" rx="3" fill="#e6d7c1" fill-opacity="0.65"/>'); // พรม
    out.push('<rect x="524" y="330" width="74" height="62" rx="4" fill="#c9b496" stroke="#7c5d3b" stroke-width="1.2"/>'); // เตียง
    out.push('<rect x="576" y="335" width="18" height="24" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.9"/>');
    out.push('<rect x="576" y="363" width="18" height="24" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.9"/>');
    out.push('<rect x="526" y="332" width="46" height="58" rx="3" fill="#f1ece1" stroke="#c0a177" stroke-width="1"/>');
    out.push('<rect x="498" y="288" width="96" height="20" rx="2" fill="#9e7b56" stroke="#5b432a" stroke-width="1.1"/>'); // ตู้เสื้อผ้า
    out.push('<rect x="446" y="328" width="12" height="64" rx="2" fill="#8b6946"/>'); // ชั้นทีวี
    out.push('<text x="536" y="364" text-anchor="middle" class="fp-arch-label">ห้องนอน 2</text>');

    // ============ 7. ผนังบ้าน, หน้าต่าง, ประตู ============
    // ผนังภายนอกหนา
    out.push('<path d="M 160 118 L 610 118 L 610 426 L 280 426 L 280 258 L 160 258 Z" fill="none" stroke="#334155" stroke-width="6"/>');
    // ผนังกั้นห้องภายใน
    out.push('<line x1="302" y1="118" x2="302" y2="258" stroke="#334155" stroke-width="4.5"/>');
    out.push('<line x1="384" y1="118" x2="384" y2="228" stroke="#334155" stroke-width="4.5"/>');
    out.push('<line x1="302" y1="228" x2="384" y2="228" stroke="#334155" stroke-width="4"/>');
    out.push('<line x1="440" y1="282" x2="610" y2="282" stroke="#334155" stroke-width="4.5"/>');
    out.push('<line x1="440" y1="282" x2="440" y2="426" stroke="#334155" stroke-width="4.5"/>');
    // ช่องประตูห้องนอน 1, ห้องน้ำ, ห้องนอน 2, ลานซักล้าง
    out.push('<line x1="274" y1="258" x2="300" y2="258" stroke="#efe9dc" stroke-width="6"/>');
    out.push('<line x1="322" y1="228" x2="348" y2="228" stroke="#efe9dc" stroke-width="6"/>');
    out.push('<line x1="452" y1="282" x2="478" y2="282" stroke="#efe9dc" stroke-width="6"/>');
    out.push('<line x1="422" y1="118" x2="454" y2="118" stroke="#e2e8f0" stroke-width="7"/>');
    // หน้าต่าง (กรอบกระจกสีฟ้าอ่อน)
    out.push('<rect x="206" y="115" width="48" height="6" fill="#bae6fd" stroke="#475569" stroke-width="1"/>');
    out.push('<rect x="518" y="115" width="48" height="6" fill="#bae6fd" stroke="#475569" stroke-width="1"/>');
    out.push('<rect x="506" y="423" width="54" height="6" fill="#bae6fd" stroke="#475569" stroke-width="1"/>');
    out.push('<rect x="157" y="160" width="6" height="46" fill="#bae6fd" stroke="#475569" stroke-width="1"/>');

    // ประตูบานเลื่อนหน้าบ้าน (เชื่อมห้องนั่งเล่น ↔ ระเบียงหน้าบ้าน, เปิดได้จริงในบท 06)
    if (doorOpen) {
        out.push('<line x1="330" y1="426" x2="394" y2="426" class="fp-door-open-gap" stroke-width="8"/>');
        out.push('<rect x="330" y="394" width="8" height="36" rx="2" class="fp-door is-open"/>');
    } else {
        out.push('<rect x="328" y="422" width="66" height="8" rx="2" class="fp-door"/>');
    }

    // ============ 8. ต้นไม้และพุ่มไม้รอบบ้าน ============
    out.push(fpTree(64, 62, 34, '#568746'));
    out.push(fpTree(692, 62, 36, '#4f7f40'));
    out.push(fpTree(56, 488, 36, '#4e7c3e'));
    out.push(fpTree(690, 486, 38, '#4e7c3e'));
    out.push(fpTree(48, 224, 22, '#699953'));
    out.push(fpTree(688, 174, 22, '#73a35a'));
    out.push(fpTree(468, 444, 16, '#659650'));

    // ============ 9. ตู้ควบคุมไฟฟ้า Smart Home (DB Panel) ============
    out.push('<rect x="312" y="236" width="66" height="42" rx="5" class="fp-db-panel"/>');
    out.push('<text x="345" y="248" text-anchor="middle" class="fp-db-title">ตู้ DB</text>');
    out.push('<circle cx="322" cy="259" r="3.8" class="fp-led' + (sim.powerOn && !hasDanger ? ' is-green' : (hasDanger ? ' is-red' : '')) + '"/>');
    out.push('<text x="329" y="262" class="fp-db-item">PWR</text>');
    out.push('<circle cx="322" cy="271" r="3.8" class="fp-led' + (sim.coils && (sim.coils.RLY1 || sim.coils.MOD1 || sim.coils.CH1) ? ' is-amber' : '') + '"/>');
    out.push('<text x="329" y="274" class="fp-db-item">' + (lesson.id === 'smart_hub' ? 'C1' : 'RLY') + '</text>');
    out.push('<circle cx="352" cy="271" r="3.8" class="fp-led' + (sim.coils && (sim.coils.K1 || sim.coils.T1 || sim.coils.CH2) ? ' is-cyan' : (alarmBuzzerOn ? ' is-red' : '')) + '"/>');
    out.push('<text x="359" y="274" class="fp-db-item">' + (lesson.id === 'smart_timer' ? 'T1' : (lesson.id === 'smart_hub' ? 'C2' : (lesson.id === 'smart_security' ? 'ALM' : 'K1'))) + '</text>');

    // ============ 10. ชั้นกลางคืน (Night Overlay) ก่อนวาดแสงไฟ ============
    if (isDark) {
        out.push('<rect x="18" y="18" width="724" height="524" fill="#09131f" fill-opacity="0.56" pointer-events="none"/>');
    }

    // ============ 11. อุปกรณ์ IoT & แสดงผลสดในแต่ละห้อง ============
    // --- ห้องนั่งเล่น: โคมไฟเพดาน ---
    if (livingLampOn) {
        out.push('<circle cx="358" cy="356" r="82" fill="url(#fpLampGlow)" class="fp-glow"/>');
    }
    out.push('<circle cx="358" cy="356" r="12" class="fp-lamp' + (livingLampOn ? ' is-on' : '') + '"/>');
    out.push('<text x="358" y="359.5" text-anchor="middle" class="fp-lamp-icon">' + (livingLampOn ? 'ON' : '•') + '</text>');

    // --- ห้องครัว / ทานอาหาร: โคมไฟเพดาน (บท 09 TX Gen2 L2) ---
    if ((lesson.loads || []).some(function (ld) { return ld.id === 'kitchenLamp'; }) || kitchenLampOn) {
        if (kitchenLampOn) {
            out.push('<circle cx="530" cy="216" r="88" fill="url(#fpLampGlow)" class="fp-glow"/>');
        }
        out.push('<circle cx="530" cy="216" r="12" class="fp-lamp' + (kitchenLampOn ? ' is-on' : '') + '"/>');
        out.push('<text x="530" y="219.5" text-anchor="middle" class="fp-lamp-icon">' + (kitchenLampOn ? 'ON' : '•') + '</text>');
    }

    // --- ห้องนอน 1: โคมไฟเพดาน (บท 10 SONOFF MINIR4) ---
    if ((lesson.loads || []).some(function (ld) { return ld.id === 'bed1Lamp'; }) || bed1LampOn) {
        if (bed1LampOn) {
            out.push('<circle cx="222" cy="188" r="82" fill="url(#fpLampGlow)" class="fp-glow"/>');
        }
        out.push('<circle cx="222" cy="188" r="12" class="fp-lamp' + (bed1LampOn ? ' is-on' : '') + '"/>');
        out.push('<text x="222" y="191.5" text-anchor="middle" class="fp-lamp-icon">' + (bed1LampOn ? 'ON' : '•') + '</text>');
    }

    // --- ห้องนอน 2: ม่านไฟฟ้าหน้าต่าง (บท 11 Tuya Curtain Switch) ---
    if (lesson.controls && lesson.controls.curtainCtrl) {
        var curLabel = curtainOpenOn ? 'ม่าน: เปิด' : (curtainCloseOn ? 'ม่าน: ปิด' : 'ม่าน: หยุด');
        var cw = curtainOpenOn ? 9 : (curtainCloseOn ? 27 : 18);
        out.push('<rect x="506" y="420" width="' + cw + '" height="11" rx="2" fill="#f59e0b" stroke="#78350f" stroke-width="1"/>');
        out.push('<rect x="' + (560 - cw) + '" y="420" width="' + cw + '" height="11" rx="2" fill="#f59e0b" stroke="#78350f" stroke-width="1"/>');
        out.push('<rect x="492" y="388" width="84" height="24" rx="7" class="fp-badge-box' + (curtainOpenOn || curtainCloseOn ? ' is-motion' : '') + '"/>');
        out.push('<text x="534" y="404" text-anchor="middle" class="fp-badge-text">' + curLabel + '</text>');
    }

    // --- ห้องน้ำ: เครื่องทำน้ำอุ่น POWR320D (บท 12) ---
    if ((lesson.loads || []).some(function (ld) { return ld.id === 'bathHeater'; }) || bathHeaterOn) {
        out.push('<rect x="306" y="124" width="74" height="26" rx="7" class="fp-badge-box' + (bathHeaterOn ? ' is-alarm' : '') + '"/>');
        out.push('<text x="343" y="141" text-anchor="middle" class="fp-badge-text">' + (bathHeaterOn ? '3,500W' : '0 W') + '</text>');
        if (bathHeaterOn) {
            out.push('<path d="M 318 164 Q 324 156 318 148 M 332 164 Q 338 156 332 148 M 346 164 Q 352 156 346 148" class="fp-cool-wave"/>');
        }
    }

    // --- ลานซักล้าง: เซนเซอร์น้ำรั่ว + Smart Plug (บท 13) ---
    if (lesson.controls && lesson.controls.waterLeakSensor) {
        if (waterLeakOn) {
            out.push('<ellipse cx="436" cy="100" rx="34" ry="13" fill="#38bdf8" fill-opacity="0.65" stroke="#0284c7" stroke-width="1.2"/>');
        }
        out.push('<rect x="382" y="48" width="110" height="26" rx="7" class="fp-badge-box' + (waterLeakOn ? ' is-alarm' : (laundryPowerOn ? ' is-motion' : '')) + '"/>');
        out.push('<text x="437" y="65" text-anchor="middle" class="fp-badge-text">' + (waterLeakOn ? 'น้ำรั่ว! ตัดไฟ' : (laundryPowerOn ? 'ซักล้าง ON' : 'OFF')) + '</text>');
    }

    // --- ที่จอดรถ: ไฟโรงรถ & ประตูรั้วไฟฟ้า (บท 14) ---
    if ((lesson.loads || []).some(function (ld) { return ld.id === 'garageLamp'; }) || garageLampOn) {
        if (garageLampOn) {
            out.push('<circle cx="220" cy="368" r="82" fill="url(#fpLampGlow)" class="fp-glow"/>');
        }
        out.push('<circle cx="220" cy="368" r="12" class="fp-lamp' + (garageLampOn ? ' is-on' : '') + '"/>');
        out.push('<text x="220" y="371.5" text-anchor="middle" class="fp-lamp-icon">' + (garageLampOn ? 'ON' : '•') + '</text>');
    }
    if (lesson.controls && lesson.controls.gateCtrl) {
        out.push('<rect x="172" y="468" width="96" height="24" rx="7" class="fp-badge-box' + (garageGateOn ? ' is-motion' : '') + '"/>');
        out.push('<text x="220" y="484" text-anchor="middle" class="fp-badge-text">' + (garageGateOn ? 'ประตูเปิด' : 'ประตูปิด') + '</text>');
    }

    // --- ห้องนั่งเล่น: แอร์ติดผนัง + ลมเย็น ---
    if ((lesson.loads || []).some(function (ld) { return ld.id === 'livingAC'; }) || livingAcOn) {
        out.push('<rect x="372" y="284" width="60" height="16" rx="3" class="fp-ac-unit' + (livingAcOn ? ' is-on' : '') + '"/>');
        out.push('<text x="402" y="295" text-anchor="middle" class="fp-ac-label">' + (livingAcOn ? 'AC ON' : 'AC OFF') + '</text>');
        if (livingAcOn) {
            out.push('<path d="M 384 304 Q 390 318 384 332 M 402 304 Q 408 320 402 338 M 420 304 Q 426 318 420 332" class="fp-cool-wave"/>');
        }
    }

    // --- ห้องนั่งเล่น: พัดลมอัตโนมัติ (บท 05) ---
    if (hasFanLesson || livingFanOn) {
        out.push('<g class="fp-fan-wrap' + (livingFanOn ? ' is-on' : '') + '" transform="translate(398 356)">' +
            '<circle cx="0" cy="0" r="22" class="fp-fan-ring"/>' +
            '<g class="fp-fan-blades">' +
                '<ellipse cx="0" cy="-11" rx="4.2" ry="8.5" class="fp-fan-blade"/>' +
                '<ellipse cx="9.5" cy="5.5" rx="4.2" ry="8.5" transform="rotate(120 9.5 5.5)" class="fp-fan-blade"/>' +
                '<ellipse cx="-9.5" cy="5.5" rx="4.2" ry="8.5" transform="rotate(240 -9.5 5.5)" class="fp-fan-blade"/>' +
            '</g>' +
            '<circle cx="0" cy="0" r="3.6" class="fp-fan-hub"/>' +
            '<text x="0" y="32" text-anchor="middle" class="fp-fan-label">' + (livingFanOn ? 'FAN ON' : 'FAN OFF') + '</text>' +
        '</g>');
    }

    // --- ห้องนั่งเล่น: ป้ายอุณหภูมิ ---
    if (lesson.controls && lesson.controls.tempSensor) {
        out.push('<rect x="366" y="394" width="62" height="24" rx="7" class="fp-badge-box"/>');
        out.push('<text x="397" y="410" text-anchor="middle" class="fp-badge-text mono">' + temp + '°C</text>');
    }

    // --- ระเบียงหน้าบ้าน / ทางเดิน: โคมไฟหน้าบ้าน ---
    if (hallLampOn) {
        out.push('<circle cx="360" cy="444" r="96" fill="url(#fpLampGlow)" class="fp-glow"/>');
    }
    out.push('<circle cx="360" cy="444" r="12" class="fp-lamp' + (hallLampOn ? ' is-on' : '') + '"/>');
    out.push('<text x="360" y="447.5" text-anchor="middle" class="fp-lamp-icon">' + (hallLampOn ? 'ON' : '•') + '</text>');

    // --- ห้องครัว: เซนเซอร์แก๊ส MQ-2 ข้างเตาแก๊ส (บท 06) ---
    if (lesson.controls && lesson.controls.gasSensor) {
        if (gasLeak) {
            out.push('<circle cx="408" cy="176" r="56" fill="url(#fpGasGlow)"/>');
        }
        out.push('<rect x="392" y="238" width="90" height="24" rx="7" class="fp-badge-box' + (gasLeak ? ' is-alarm' : '') + '"/>');
        out.push('<text x="437" y="254" text-anchor="middle" class="fp-badge-text mono">' + (gasLeak ? 'GAS ' + gasPpm + '!' : 'MQ-2 ' + gasPpm) + '</text>');
    }

    // --- ระเบียงหน้าบ้าน: แจ้งเตือนไซเรน/Buzzer (บท 06) ---
    if (lesson.controls && (lesson.controls.doorSensor || lesson.controls.gasSensor)) {
        out.push('<rect x="448" y="432" width="112" height="26" rx="7" class="fp-badge-box' + (alarmBuzzerOn ? ' is-alarm' : '') + '"/>');
        out.push('<text x="504" y="449" text-anchor="middle" class="fp-badge-text">' + (alarmBuzzerOn ? 'ไซเรนดัง!' : 'ปกติ (เงียบ)') + '</text>');
        if (alarmBuzzerOn) {
            out.push('<circle cx="436" cy="445" r="9" class="fp-alarm-dot"/>');
        }
    }

    // --- ทางเดินหน้าบ้าน: ป้าย LDR กลางวัน/กลางคืน & PIR Motion ---
    if (lesson.controls && lesson.controls.ldrSensor) {
        out.push('<rect x="572" y="432" width="96" height="26" rx="7" class="fp-badge-box"/>');
        out.push('<text x="620" y="449" text-anchor="middle" class="fp-badge-text">' + (isDark ? 'กลางคืน' : 'กลางวัน') + '</text>');
    }
    if (lesson.controls && lesson.controls.pirSensor) {
        out.push('<rect x="284" y="432" width="60" height="26" rx="7" class="fp-badge-box' + (motionOn ? ' is-motion' : '') + '"/>');
        out.push('<text x="314" y="449" text-anchor="middle" class="fp-badge-text">' + (motionOn ? 'พบคน' : 'นิ่ง') + '</text>');
    }

    // --- สวนรอบบ้าน (ขวา & หน้าบ้านขวา): ปั๊มน้ำ / สปริงเกอร์ (บท 07) ---
    var sprinklerPts = [[648, 224], [648, 356], [588, 492]];
    sprinklerPts.forEach(function (pt) {
        if (gardenPumpOn) {
            out.push('<path d="M ' + pt[0] + ' ' + pt[1] + ' Q ' + (pt[0] - 20) + ' ' + (pt[1] - 22) + ' ' + (pt[0] - 34) + ' ' + (pt[1] - 4) +
                     ' M ' + pt[0] + ' ' + pt[1] + ' Q ' + (pt[0] + 20) + ' ' + (pt[1] - 22) + ' ' + (pt[0] + 34) + ' ' + (pt[1] - 4) +
                     ' M ' + pt[0] + ' ' + pt[1] + ' Q ' + (pt[0] - 18) + ' ' + (pt[1] + 22) + ' ' + (pt[0] - 30) + ' ' + (pt[1] + 10) +
                     ' M ' + pt[0] + ' ' + pt[1] + ' Q ' + (pt[0] + 18) + ' ' + (pt[1] + 22) + ' ' + (pt[0] + 30) + ' ' + (pt[1] + 10) + '" class="fp-water-arc"/>');
        }
        out.push('<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + (gardenPumpOn ? '5.5' : '4') + '" class="fp-sprinkler' + (gardenPumpOn ? ' is-on' : '') + '"/>');
    });
    if (lesson.controls && lesson.controls.soilSensor) {
        out.push('<rect x="598" y="294" width="124" height="28" rx="8" class="fp-badge-box' + (gardenPumpOn ? ' is-water' : '') + '"/>');
        out.push('<text x="660" y="312" text-anchor="middle" class="fp-badge-text">' + (gardenPumpOn ? 'สปริงเกอร์ ON' : 'ดิน ' + soilVal + '% OFF') + '</text>');
    } else {
        out.push('<text x="678" y="246" text-anchor="middle" class="fp-arch-label-garden">สวนรอบบ้าน</text>');
    }

    // ============ 12. แถบแจ้งเตือนอันตรายทับด้านบนแปลนบ้าน ============
    if (hasDanger) {
        out.push('<rect x="92" y="242" width="576" height="68" rx="12" class="fp-danger-banner"/>');
        out.push('<text x="380" y="283" text-anchor="middle" class="fp-danger-text">' + escapeHtml(dangerText) + '</text>');
    }

    out.push('</svg>');
    return out.join('');
}
