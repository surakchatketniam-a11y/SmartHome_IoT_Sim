// ==============================================================
// SmartHome_IoT_Sim - UI: AC/DC Wiring Workbench SVG Renderer
// ==============================================================

function findTerminal(lesson, termId) {
    for (var i = 0; i < (lesson.terminals || []).length; i++) {
        if (lesson.terminals[i].id === termId) return lesson.terminals[i];
    }
    return null;
}

function buildWirePath(a, b, idx) {
    var topA = a.y < 180;
    var topB = b.y < 180;
    if (topA && topB) {
        var laneY = 166 + (idx % 6) * 10;
        return 'M ' + a.x + ' ' + a.y + ' L ' + a.x + ' ' + laneY + ' L ' + b.x + ' ' + laneY + ' L ' + b.x + ' ' + b.y;
    }
    if (!topA && !topB) {
        var lowY = 232 + (idx % 4) * 8;
        return 'M ' + a.x + ' ' + a.y + ' L ' + a.x + ' ' + lowY + ' L ' + b.x + ' ' + lowY + ' L ' + b.x + ' ' + b.y;
    }
    var midY = 186 + (idx % 6) * 9;
    return 'M ' + a.x + ' ' + a.y + ' L ' + a.x + ' ' + midY + ' L ' + b.x + ' ' + midY + ' L ' + b.x + ' ' + b.y;
}

function inferWireKind(fromTerm, toTerm) {
    var s = (fromTerm.id + ' ' + toTerm.id).toLowerCase();
    if (fromTerm.domain === 'DC' && toTerm.domain === 'DC') {
        if (/gnd|_g\b/.test(s)) return 'dc_gnd';
        if (/v5|5v|vcc|_v\b|vin/.test(s)) return 'dc_vcc';
        return 'signal';
    }
    if (/(\bn\b|_n\b|nin|_a2\b)/.test(s)) return 'ac_neutral';
    return 'ac_live';
}

function renderWorkbenchSvg(lesson, wires, sim, ui) {
    var parts = [];
    var selTerm = ui && ui.selectedTerminal ? ui.selectedTerminal : null;
    var selWire = (ui && typeof ui.selectedWireIndex === 'number' && wires[ui.selectedWireIndex]) ? ui.selectedWireIndex : null;

    parts.push('<svg class="wb-svg" viewBox="0 0 880 416" role="img" aria-label="แผงฝึกต่อสายวงจร Smart Home">');
    parts.push('<rect x="6" y="6" width="868" height="404" rx="12" class="wb-board" data-clear-sel="1"/>');
    // Wire duct
    parts.push('<rect x="18" y="152" width="844" height="96" rx="8" class="wb-duct" data-clear-sel="1"/>');
    parts.push('<text x="30" y="170" class="wb-duct-label">รางเดินสายไฟ (Wire Duct) — คลิกขั้วต้นทาง → ปลายทางเพื่อต่อสาย · คลิกที่เส้นสายเพื่อเลือก/ลบ</text>');

    // Components
    (lesson.components || []).forEach(function (c) {
        var isDC = c.kind === 'power_dc' || c.kind === 'ldr_sensor' || c.kind === 'arduino' ||
            c.kind === 'dht_sensor' || c.kind === 'esp32' || c.kind === 'door_sensor' ||
            c.kind === 'gas_sensor' || c.kind === 'soil_sensor' || c.kind === 'pir_sensor' ||
            c.kind === 'load_buzzer';
        var isMixed = c.kind === 'relay_module' || c.kind === 'relay_module_2ch';
        var isActive = Boolean(
            (sim.coils && sim.coils[c.id]) ||
            (c.kind === 'relay_module_2ch' && sim.coils && (sim.coils.CH1 || sim.coils.CH2)) ||
            (c.kind === 'load_lamp' && (
                (c.id === 'LAMP_LIV' && sim.loadsOn && sim.loadsOn.livingLamp) ||
                (c.id === 'LAMP_KIT' && sim.loadsOn && sim.loadsOn.kitchenLamp) ||
                (c.id === 'LAMP_POR' && sim.loadsOn && sim.loadsOn.hallLamp) ||
                (c.id === 'LAMP_B1' && sim.loadsOn && sim.loadsOn.bed1Lamp) ||
                (c.id === 'LAMP_G' && sim.loadsOn && sim.loadsOn.garageLamp) ||
                (c.id === 'LAMP1' && ((sim.loadsOn && sim.loadsOn.livingLamp) || (sim.loadsOn && sim.loadsOn.hallLamp)))
            )) ||
            (c.kind === 'load_curtain' && sim.loadsOn && (sim.loadsOn.curtainOpen || sim.loadsOn.curtainClose)) ||
            (c.kind === 'load_heater' && sim.loadsOn && sim.loadsOn.bathHeater) ||
            (c.kind === 'load_washer' && sim.loadsOn && sim.loadsOn.laundryPower) ||
            (c.kind === 'load_gate' && sim.loadsOn && sim.loadsOn.garageGate) ||
            (c.kind === 'load_ac' && sim.loadsOn && sim.loadsOn.livingAC) ||
            (c.kind === 'load_fan' && sim.loadsOn && sim.loadsOn.livingFan) ||
            (c.kind === 'load_pump' && sim.loadsOn && sim.loadsOn.gardenPump) ||
            (c.kind === 'load_buzzer' && sim.loadsOn && sim.loadsOn.alarmBuzzer)
        );
        var cls = 'wb-comp' + (isDC ? ' is-dc' : '') + (isActive ? ' is-active' : '');
        var subText = c.sub || '';
        if (c.kind === 'selector') subText = 'C / MAN / AUTO · [' + (ui.selectorMode || 'OFF') + ']';
        if (c.kind === 'temp_sensor') subText = 'อุณหภูมิ ' + (ui.temperature || 24) + '°C (ตั้ง ≥ ' + (ui.tempThreshold || 28) + '°C)';
        if (c.kind === 'dht_sensor') subText = (ui.temperature || 24) + '°C (' + ((ui.temperature || 24) >= (lesson.tempThreshold || 28) ? 'ร้อน · ON' : 'ปกติ · OFF') + ')';
        if (c.kind === 'ldr_sensor') subText = (ui.lux != null ? ui.lux : 80) + ' Lux (' + ((ui.lux != null ? ui.lux : 80) <= 30 ? 'มืด · ON' : 'สว่าง · OFF') + ')';
        if (c.kind === 'door_sensor') subText = ui.doorOpen ? 'เปิดประตู! (ON)' : 'ประตูปิด (OFF)';
        if (c.kind === 'gas_sensor') subText = (ui.gasPpm != null ? ui.gasPpm : 80) + ' ppm (' + ((ui.gasPpm != null ? ui.gasPpm : 80) >= 300 ? 'รั่ว! ON' : 'ปกติ') + ')';
        if (c.kind === 'soil_sensor') subText = 'ความชื้น ' + (ui.soilMoisture != null ? ui.soilMoisture : 60) + '% (' + ((ui.soilMoisture != null ? ui.soilMoisture : 60) <= 35 ? 'แห้ง · ON' : 'ชื้น · OFF') + ')';
        if (c.kind === 'pir_sensor') subText = ui.motionDetected ? 'พบคน (ON)' : 'นิ่ง (OFF)';
        if (c.kind === 'load_buzzer') subText = (sim.loadsOn && sim.loadsOn.alarmBuzzer) ? 'ALARM! ดังเตือนภัย' : 'เงียบ (Standby)';
        if (c.kind === 'smart_relay') subText = ui.appSwitchOn ? 'APP: ON (เปิด)' : 'APP: OFF (ปิด)';
        if (c.kind === 'tx_switch_3g') {
            subText = (sim.coils && sim.coils.TX1)
                ? ('L1:' + (ui.txCh1 ? 'ON' : 'OFF') + ' · L2:' + (ui.txCh2 ? 'ON' : 'OFF') + ' · L3:' + (ui.txCh3 ? 'ON' : 'OFF'))
                : 'ไม่มีไฟเลี้ยง (เช็ค L/N)';
        }
        if (c.kind === 'powr320d') subText = (sim.loadsOn && sim.loadsOn.bathHeater) ? 'LCD: 220V • 3,500W • 15.9A' : 'LCD: 220V • 0W • 0.0A';
        if (c.kind === 'curtain_switch') subText = 'สถานะ: ' + (ui.curtainState || 'STOP');
        if (c.kind === 'smart_plug') subText = ui.waterLeak ? 'LEAK! ตัดไฟอัตโนมัติ' : 'ปกติ (จ่ายไฟเครื่องซักผ้า)';
        if (c.kind === 'wall_switch') subText = ui.wallSwitchOn ? 'กดเปิด (ON)' : 'กดปิด (OFF)';
        if (c.kind === 'timer') subText = sim.coils && sim.coils.T1 ? (ui.timerDone ? 'TIME UP (ON)' : 'COUNTING...') : 'STANDBY';

        var isBottomRow = c.y >= 200;
        var titleY = isBottomRow ? (c.y + 68) : (c.y + 26);
        var subY = isBottomRow ? (c.y + 84) : (c.y + 43);
        var pillY = isBottomRow ? (c.y + 92) : (c.y + 52);

        parts.push('<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="9" class="' + cls + '"/>');
        parts.push('<text x="' + (c.x + c.w / 2) + '" y="' + titleY + '" text-anchor="middle" class="wb-comp-title">' + escapeHtml(c.label) + '</text>');
        parts.push('<text x="' + (c.x + c.w / 2) + '" y="' + subY + '" text-anchor="middle" class="wb-comp-sub">' + escapeHtml(subText) + '</text>');
        // AC / DC pill badge
        var badge = isDC ? 'DC 5V' : (isMixed ? 'DC ↔ AC' : 'AC 220V');
        parts.push('<rect x="' + (c.x + c.w / 2 - 28) + '" y="' + pillY + '" width="56" height="18" rx="9" class="wb-domain-pill' + (isDC ? ' is-dc' : '') + '"/>');
        parts.push('<text x="' + (c.x + c.w / 2) + '" y="' + (pillY + 12.5) + '" text-anchor="middle" class="wb-domain-text">' + badge + '</text>');
    });

    // Wires
    (wires || []).forEach(function (w, idx) {
        var a = findTerminal(lesson, w.from);
        var b = findTerminal(lesson, w.to);
        if (!a || !b) return;
        var d = buildWirePath(a, b, idx);
        var isTraced = selWire === idx;
        var isLiveAC = sim.powerOn && (sim.acLiveNodes[w.from] || sim.acLiveNodes[w.to]);
        var isDCV = sim.powerOn && (sim.dcVccNodes[w.from] || sim.dcVccNodes[w.to]);
        var cls = 'wb-wire kind-' + escapeHtml(w.kind || 'ac_live');
        if (sim.hasDanger && (isLiveAC || isDCV)) cls += ' is-danger';
        else if (isLiveAC) cls += ' is-live-ac';
        else if (isDCV) cls += ' is-live-dc';
        if (isTraced) cls += ' is-traced';
        var flowPath = '';
        if (sim.powerOn && !sim.hasDanger) {
            if (isLiveAC && w.kind !== 'ac_neutral') {
                flowPath = '<path d="' + d + '" class="wb-flow flow-ac"/>';
            } else if (isDCV && w.kind !== 'dc_gnd') {
                flowPath = '<path d="' + d + '" class="wb-flow ' + (w.kind === 'signal' ? 'flow-sig' : 'flow-dc') + '"/>';
            }
        }
        parts.push('<g class="wb-wire-group" data-select-wire="' + idx + '">' +
            '<path d="' + d + '" class="wb-wire-hit"/>' +
            (isTraced ? '<path d="' + d + '" class="wb-wire-halo"/>' : '') +
            '<path d="' + d + '" class="' + cls + '"/>' +
            flowPath +
            '<title>' + escapeHtml(w.from) + ' ↔ ' + escapeHtml(w.to) + '</title>' +
        '</g>');
    });

    // Terminals
    (lesson.terminals || []).forEach(function (t) {
        var isSel = selTerm === t.id;
        var isLive = Boolean(sim.powerOn && sim.acLiveNodes[t.id]);
        var isNeut = Boolean(sim.powerOn && !isLive && sim.acNeutralNodes[t.id]);
        var isVcc = Boolean(sim.powerOn && sim.dcVccNodes[t.id]);
        var pinCls = 'wb-pin domain-' + (t.domain || 'AC').toLowerCase();
        if (isSel) pinCls += ' is-selected';
        else if (isLive) pinCls += ' is-live-ac';
        else if (isVcc) pinCls += ' is-live-dc';
        else if (isNeut) pinCls += ' is-neutral';
        var labelY = t.y < 200 ? t.y - 12 : t.y + 20;
        parts.push('<g class="wb-term" data-term="' + escapeHtml(t.id) + '" role="button" tabindex="0" aria-label="ขั้วต่อ ' + escapeHtml(t.id) + '">' +
            '<circle cx="' + t.x + '" cy="' + t.y + '" r="14" class="wb-pin-hit"/>' +
            (isSel ? '<circle cx="' + t.x + '" cy="' + t.y + '" r="12" class="wb-pin-ring"/>' : '') +
            '<circle cx="' + t.x + '" cy="' + t.y + '" r="6.5" class="' + pinCls + '"/>' +
            '<text x="' + t.x + '" y="' + labelY + '" text-anchor="middle" class="wb-term-label">' + escapeHtml(t.label) + '</text>' +
        '</g>');
    });

    parts.push('</svg>');
    return parts.join('');
}
