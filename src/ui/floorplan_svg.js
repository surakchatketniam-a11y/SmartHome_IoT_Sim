// ==============================================================
// SmartHome_IoT_Sim - UI: Top-Down House Floor Plan Live Simulator
// แปลนบ้านภาพตัดมองจากข้างบนลงมา แสดงผลการทำงานจริงของไฟ แอร์ ตู้ควบคุม และกลางวัน/กลางคืน
// ==============================================================

function renderFloorPlanSvg(lesson, sim, ui) {
    var livingLampOn = Boolean(sim.loadsOn && sim.loadsOn.livingLamp);
    var hallLampOn = Boolean(sim.loadsOn && sim.loadsOn.hallLamp);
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
    out.push('<svg class="fp-svg' + (isDark ? ' is-night' : '') + '" viewBox="0 0 640 360" role="img" aria-label="แปลนบ้าน Smart Home ภาพตัดมองจากด้านบน">');
    out.push('<defs>' +
        '<radialGradient id="fpLampGlow" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#fde047" stop-opacity="0.78"/>' +
            '<stop offset="65%" stop-color="#facc15" stop-opacity="0.24"/>' +
            '<stop offset="100%" stop-color="#facc15" stop-opacity="0"/>' +
        '</radialGradient>' +
    '</defs>');

    // พื้นสนามหญ้ารอบบ้าน
    out.push('<rect x="0" y="0" width="640" height="360" rx="14" class="fp-grass"/>');

    // ผนังภายนอกตัวบ้าน (Top-Down Cutaway)
    out.push('<rect x="34" y="28" width="572" height="278" rx="6" class="fp-house-shell"/>');

    // ห้องนั่งเล่น (Living Room: x=42..330, y=36..210)
    out.push('<rect x="42" y="36" width="288" height="174" class="fp-room fp-living' + (livingLampOn ? ' is-lit' : '') + (livingAcOn ? ' is-cooled' : '') + '"/>');
    out.push('<text x="58" y="58" class="fp-room-title">ห้องนั่งเล่น (Living Room)</text>');
    // โซฟา & โต๊ะกลาง (มองจากด้านบน)
    out.push('<rect x="78" y="138" width="112" height="44" rx="8" class="fp-furniture"/>');
    out.push('<rect x="78" y="138" width="112" height="14" rx="5" class="fp-furniture-back"/>');
    out.push('<rect x="96" y="96" width="76" height="28" rx="5" class="fp-table"/>');
    // แอร์ติดผนังด้านบนห้องนั่งเล่น + คลื่นลมเย็นเมื่อเปิด
    out.push('<rect x="206" y="38" width="96" height="22" rx="4" class="fp-ac-unit' + (livingAcOn ? ' is-on' : '') + '"/>');
    out.push('<text x="254" y="53" text-anchor="middle" class="fp-ac-label">' + (livingAcOn ? 'AC ON' : 'AC OFF') + '</text>');
    if (livingAcOn) {
        out.push('<path d="M 224 68 Q 230 82 224 96 M 254 68 Q 260 88 254 108 M 284 68 Q 290 82 284 96" class="fp-cool-wave"/>');
    }
    // โคมไฟเพดานห้องนั่งเล่น
    if (livingLampOn) {
        out.push('<circle cx="134" cy="112" r="88" fill="url(#fpLampGlow)" class="fp-glow"/>');
    }
    out.push('<circle cx="134" cy="112" r="14" class="fp-lamp' + (livingLampOn ? ' is-on' : '') + '"/>');
    out.push('<text x="134" y="116" text-anchor="middle" class="fp-lamp-icon">' + (livingLampOn ? 'ON' : '•') + '</text>');
    // พัดลมห้องนั่งเล่น (แสดงเด่นเมื่ออยู่ในบทพัดลม DHT22 หรือเมื่อเปิด)
    if (hasFanLesson || livingFanOn) {
        out.push('<g class="fp-fan-wrap' + (livingFanOn ? ' is-on' : '') + '" transform="translate(262 112)">' +
            '<circle cx="0" cy="0" r="24" class="fp-fan-ring"/>' +
            '<g class="fp-fan-blades">' +
                '<ellipse cx="0" cy="-12" rx="4.5" ry="9" class="fp-fan-blade"/>' +
                '<ellipse cx="10.4" cy="6" rx="4.5" ry="9" transform="rotate(120 10.4 6)" class="fp-fan-blade"/>' +
                '<ellipse cx="-10.4" cy="6" rx="4.5" ry="9" transform="rotate(240 -10.4 6)" class="fp-fan-blade"/>' +
            '</g>' +
            '<circle cx="0" cy="0" r="4" class="fp-fan-hub"/>' +
            '<text x="0" y="34" text-anchor="middle" class="fp-fan-label">' + (livingFanOn ? 'FAN ON' : 'FAN OFF') + '</text>' +
        '</g>');
    }
    // ป้ายอุณหภูมิห้องนั่งเล่น
    out.push('<rect x="234" y="164" width="84" height="32" rx="8" class="fp-badge-box"/>');
    out.push('<text x="276" y="184" text-anchor="middle" class="fp-badge-text mono">' + temp + '°C</text>');

    // ห้องนอน (Bedroom: x=336..598, y=36..210)
    out.push('<rect x="336" y="36" width="262" height="174" class="fp-room fp-bed"/>');
    out.push('<text x="352" y="58" class="fp-room-title">ห้องนอน (Bedroom)</text>');
    // เตียงนอนมองจากด้านบน
    out.push('<rect x="444" y="76" width="126" height="106" rx="8" class="fp-bed-frame"/>');
    out.push('<rect x="454" y="84" width="46" height="24" rx="5" class="fp-pillow"/>');
    out.push('<rect x="514" y="84" width="46" height="24" rx="5" class="fp-pillow"/>');
    out.push('<rect x="450" y="118" width="114" height="58" rx="4" class="fp-blanket"/>');
    // ตู้ควบคุมไฟฟ้า Smart Home (DB Panel) ข้างผนังห้องนอน
    out.push('<rect x="348" y="80" width="76" height="96" rx="6" class="fp-db-panel"/>');
    out.push('<text x="386" y="99" text-anchor="middle" class="fp-db-title">ตู้ควบคุม</text>');
    out.push('<circle cx="366" cy="118" r="5" class="fp-led' + (sim.powerOn && !hasDanger ? ' is-green' : (hasDanger ? ' is-red' : '')) + '"/>');
    out.push('<text x="376" y="122" class="fp-db-item">PWR</text>');
    out.push('<circle cx="366" cy="138" r="5" class="fp-led' + (sim.coils && (sim.coils.RLY1 || sim.coils.MOD1 || sim.coils.CH1) ? ' is-amber' : '') + '"/>');
    out.push('<text x="376" y="142" class="fp-db-item">' + (lesson.id === 'smart_hub' ? 'CH1' : 'RLY') + '</text>');
    out.push('<circle cx="366" cy="158" r="5" class="fp-led' + (sim.coils && (sim.coils.K1 || sim.coils.T1 || sim.coils.CH2) ? ' is-cyan' : (alarmBuzzerOn ? ' is-red' : '')) + '"/>');
    out.push('<text x="376" y="162" class="fp-db-item">' + (lesson.id === 'smart_timer' ? 'T1' : (lesson.id === 'smart_hub' ? 'CH2' : (lesson.id === 'smart_security' ? 'ALM' : 'K1'))) + '</text>');

    // ทางเดิน / หน้าบ้าน (Hallway / Porch: x=42..598, y=216..298)
    out.push('<rect x="42" y="216" width="556" height="82" class="fp-room fp-hall' + (hallLampOn ? ' is-lit' : '') + (alarmBuzzerOn ? ' is-alarm' : '') + '"/>');
    out.push('<text x="58" y="238" class="fp-room-title">โถงทางเดิน / หน้าบ้าน (Hallway &amp; Porch)</text>');
    if (hallLampOn) {
        out.push('<circle cx="320" cy="258" r="110" fill="url(#fpLampGlow)" class="fp-glow"/>');
    }
    out.push('<circle cx="320" cy="258" r="14" class="fp-lamp' + (hallLampOn ? ' is-on' : '') + '"/>');
    out.push('<text x="320" y="262" text-anchor="middle" class="fp-lamp-icon">' + (hallLampOn ? 'ON' : '•') + '</text>');

    // แจ้งเตือน Buzzer / แก๊สรั่ว / ประตูเปิด ในโถงทางเดิน (บท 06)
    if (lesson.controls && lesson.controls.gasSensor) {
        out.push('<rect x="58" y="248" width="128" height="32" rx="8" class="fp-badge-box' + (gasLeak ? ' is-alarm' : '') + '"/>');
        out.push('<text x="122" y="268" text-anchor="middle" class="fp-badge-text mono">' + (gasLeak ? 'GAS ' + gasPpm + '!' : 'MQ-2 ' + gasPpm) + '</text>');
    }
    if (lesson.controls && (lesson.controls.doorSensor || lesson.controls.gasSensor)) {
        out.push('<rect x="462" y="248" width="122" height="32" rx="8" class="fp-badge-box' + (alarmBuzzerOn ? ' is-alarm' : '') + '"/>');
        out.push('<text x="523" y="268" text-anchor="middle" class="fp-badge-text">' + (alarmBuzzerOn ? 'ไซเรนดัง!' : 'ปกติ (เงียบ)') + '</text>');
        if (alarmBuzzerOn) {
            out.push('<circle cx="446" cy="264" r="10" class="fp-alarm-dot"/>');
        }
    }

    // ไอคอน PIR Motion สำหรับบท 08
    if (lesson.controls && lesson.controls.pirSensor) {
        out.push('<rect x="58" y="248" width="122" height="32" rx="8" class="fp-badge-box' + (motionOn ? ' is-motion' : '') + '"/>');
        out.push('<text x="119" y="268" text-anchor="middle" class="fp-badge-text">' + (motionOn ? 'PIR: พบคน' : 'PIR: นิ่ง') + '</text>');
    }

    // ประตูหน้าบ้าน (หมุนเปิดได้ในบท 06)
    if (doorOpen) {
        out.push('<rect x="282" y="294" width="76" height="12" rx="2" class="fp-door-open-gap"/>');
        out.push('<rect x="282" y="262" width="10" height="44" rx="2" class="fp-door is-open"/>');
    } else {
        out.push('<rect x="282" y="294" width="76" height="14" rx="2" class="fp-door"/>');
    }

    // โซนสวนหน้าบ้าน & ระบบรดน้ำต้นไม้ (บท 07)
    out.push('<rect x="42" y="314" width="180" height="34" rx="8" class="fp-garden-bed' + (gardenPumpOn ? ' is-watered' : '') + '"/>');
    out.push('<rect x="418" y="314" width="180" height="34" rx="8" class="fp-garden-bed' + (gardenPumpOn ? ' is-watered' : '') + '"/>');
    if (gardenPumpOn) {
        out.push('<path d="M 132 331 Q 112 316 92 331 M 132 331 Q 152 316 172 331 M 508 331 Q 488 316 468 331 M 508 331 Q 528 316 548 331" class="fp-water-arc"/>');
        out.push('<circle cx="132" cy="331" r="5" class="fp-sprinkler is-on"/>');
        out.push('<circle cx="508" cy="331" r="5" class="fp-sprinkler is-on"/>');
    } else {
        out.push('<circle cx="132" cy="331" r="4" class="fp-sprinkler"/>');
        out.push('<circle cx="508" cy="331" r="4" class="fp-sprinkler"/>');
    }
    if (lesson.controls && lesson.controls.soilSensor) {
        out.push('<text x="320" y="335" text-anchor="middle" class="fp-garden-label">ดิน ' + soilVal + '% · ' + (gardenPumpOn ? 'สปริงเกอร์ ON' : 'สปริงเกอร์ OFF') + '</text>');
    } else {
        out.push('<text x="320" y="335" text-anchor="middle" class="fp-garden-label">' + (doorOpen ? 'ประตูเปิดอยู่!' : 'ประตูหน้าบ้าน · โซนสวน') + '</text>');
    }

    // ไอคอนพระอาทิตย์ / พระจันทร์ สำหรับบท LDR
    if (lesson.controls && lesson.controls.ldrSensor) {
        out.push('<rect x="488" y="240" width="96" height="32" rx="8" class="fp-badge-box"/>');
        out.push('<text x="536" y="260" text-anchor="middle" class="fp-badge-text">' + (isDark ? 'กลางคืน (มืด)' : 'กลางวัน (สว่าง)') + '</text>');
    }

    // ผนังกั้นห้อง & ช่องประตูภายใน
    out.push('<line x1="333" y1="36" x2="333" y2="210" class="fp-wall"/>');
    out.push('<line x1="42" y1="213" x2="598" y2="213" class="fp-wall"/>');
    out.push('<line x1="190" y1="213" x2="250" y2="213" class="fp-door-gap"/>');

    // แถบแจ้งเตือนอันตรายทับด้านบนแปลนบ้านถ้ามีลัดวงจรหรือต่อ AC ข้าม DC
    if (hasDanger) {
        out.push('<rect x="52" y="138" width="536" height="58" rx="10" class="fp-danger-banner"/>');
        out.push('<text x="320" y="173" text-anchor="middle" class="fp-danger-text">' + escapeHtml(dangerText) + '</text>');
    }

    out.push('</svg>');
    return out.join('');
}
