// ==============================================================
// SmartHome_IoT_Sim - Core: Pure AC/DC Mixed Circuit Solver & Grader
// ตรวจจับ L-N Short, 5V-GND Short, และ 220VAC ต่อข้ามเข้าฝั่ง DC/Arduino!
// ==============================================================

function isContactClosed(ct, inputs, coils, dcVccNodes) {
    var inp = inputs || {};
    var c = coils || {};
    var vcc = dcVccNodes || {};
    switch (ct.type) {
        case 'always': return true;
        case 'app_no': return Boolean(inp.appSwitchOn);
        case 'selector_man': return inp.selectorMode === 'MAN';
        case 'selector_auto': return inp.selectorMode === 'AUTO';
        case 'timer_no': return Boolean(inp.timerDone);
        case 'temp_high': return Number(inp.temperature != null ? inp.temperature : 24) >= Number(inp.tempThreshold != null ? inp.tempThreshold : 28);
        case 'ldr_dark': return Number(inp.lux != null ? inp.lux : 80) <= 30;
        case 'door_open': return Boolean(inp.doorOpen);
        case 'gas_high': return Number(inp.gasPpm != null ? inp.gasPpm : 0) >= 300;
        case 'soil_dry': return Number(inp.soilMoisture != null ? inp.soilMoisture : 60) <= 35;
        case 'pir_motion': return Boolean(inp.motionDetected);
        case 'tx_ch1': return Boolean(inp.txCh1 && (!ct.coil || c[ct.coil]));
        case 'tx_ch2': return Boolean(inp.txCh2 && (!ct.coil || c[ct.coil]));
        case 'tx_ch3': return Boolean(inp.txCh3 && (!ct.coil || c[ct.coil]));
        case 'app_no_coil': return Boolean(inp.appSwitchOn && (!ct.coil || c[ct.coil]));
        case 'minir4_out': return Boolean((inp.appSwitchOn || inp.wallSwitchOn) && (!ct.coil || c[ct.coil]));
        case 'wall_sw': return Boolean(inp.wallSwitchOn);
        case 'curtain_open': return Boolean(inp.curtainState === 'OPEN' && (!ct.coil || c[ct.coil]));
        case 'curtain_close': return Boolean(inp.curtainState === 'CLOSE' && (!ct.coil || c[ct.coil]));
        case 'leak_cut_nc': return Boolean(!inp.waterLeak && (!ct.coil || c[ct.coil]));
        case 'gate_no': return Boolean(inp.gateOpen && (!ct.coil || c[ct.coil]));
        case 'logic_gate_and': return Boolean(vcc[ct.inA] && vcc[ct.inB]);
        case 'coil_no': return Boolean(c[ct.coil]);
        case 'coil_nc': return !c[ct.coil];
        default: return false;
    }
}

function buildAdjacency(lesson, wires, inputs, coils, dcVccNodes) {
    var adj = {};
    function addEdge(a, b) {
        if (!adj[a]) adj[a] = [];
        if (!adj[b]) adj[b] = [];
        adj[a].push(b);
        adj[b].push(a);
    }
    (wires || []).forEach(function (w) {
        if (w && w.from && w.to) addEdge(w.from, w.to);
    });
    (lesson.contacts || []).forEach(function (ct) {
        if (isContactClosed(ct, inputs, coils, dcVccNodes)) {
            addEdge(ct.from, ct.to);
        }
    });
    return adj;
}

function bfsReachable(adj, startNode) {
    var visited = {};
    if (!startNode) return visited;
    var queue = [startNode];
    visited[startNode] = true;
    while (queue.length > 0) {
        var cur = queue.shift();
        var nexts = adj[cur] || [];
        for (var i = 0; i < nexts.length; i++) {
            var n = nexts[i];
            if (!visited[n]) {
                visited[n] = true;
                queue.push(n);
            }
        }
    }
    return visited;
}

function hasTerm(lesson, termId) {
    return (lesson.terminals || []).some(function (t) { return t.id === termId; });
}

function solveCircuit(lesson, wires, inputs, prevCoils) {
    var inp = inputs || {};
    var powerOn = inp.powerOn !== false;
    var coils = {};
    var loadsOn = {};
    (lesson.coils || []).forEach(function (c) { coils[c.id] = false; });
    (lesson.loads || []).forEach(function (ld) { loadsOn[ld.id] = false; });

    if (!powerOn) {
        return {
            powerOn: false,
            shortCircuitAC: false,
            shortCircuitDC: false,
            crossDomainDanger: false,
            hasDanger: false,
            coils: coils,
            loadsOn: loadsOn,
            acLiveNodes: {},
            acNeutralNodes: {},
            dcVccNodes: {},
            dcGndNodes: {}
        };
    }

    // ตรวจจับการต่อข้ามฝั่ง AC (220V) <-> DC (5V/Arduino) จากสายไฟโดยตรง
    var rawAdj = buildAdjacency(lesson, wires, {}, {});
    var hasAC = hasTerm(lesson, 'L') && hasTerm(lesson, 'N');
    var hasDC = hasTerm(lesson, 'V5') && hasTerm(lesson, 'GND');
    var crossDomainDanger = false;
    if (hasAC && hasDC) {
        var fromL = bfsReachable(rawAdj, 'L');
        var fromN = bfsReachable(rawAdj, 'N');
        (lesson.terminals || []).forEach(function (t) {
            if (t.domain === 'DC' && (fromL[t.id] || fromN[t.id])) {
                crossDomainDanger = true;
            }
        });
    }

    (lesson.coils || []).forEach(function (c) {
        coils[c.id] = Boolean(prevCoils && prevCoils[c.id]);
    });

    var acLiveNodes = {};
    var acNeutralNodes = {};
    var dcVccNodes = {};
    var dcGndNodes = {};
    var shortCircuitAC = false;
    var shortCircuitDC = false;

    for (var pass = 0; pass < 8; pass++) {
        var adj = buildAdjacency(lesson, wires, inp, coils, dcVccNodes);
        var nextAcLive = hasAC ? bfsReachable(adj, 'L') : {};
        var nextAcNeutral = hasAC ? bfsReachable(adj, 'N') : {};
        var nextDcVcc = hasDC ? bfsReachable(adj, 'V5') : {};
        var nextDcGnd = hasDC ? bfsReachable(adj, 'GND') : {};

        var dcChanged = Object.keys(nextDcVcc).length !== Object.keys(dcVccNodes).length;
        if (!dcChanged) {
            for (var k in nextDcVcc) {
                if (!dcVccNodes[k]) { dcChanged = true; break; }
            }
        }

        acLiveNodes = nextAcLive;
        acNeutralNodes = nextAcNeutral;
        dcVccNodes = nextDcVcc;
        dcGndNodes = nextDcGnd;

        if (hasAC && acLiveNodes['N']) {
            shortCircuitAC = true;
            break;
        }
        if (hasDC && dcVccNodes['GND']) {
            shortCircuitDC = true;
            break;
        }

        var nextCoils = {};
        var changed = dcChanged;
        (lesson.coils || []).forEach(function (c) {
            var on = false;
            if (c.domain === 'DC') {
                on = Boolean(dcVccNodes[c.a1] && dcGndNodes[c.a2]);
            } else {
                on = Boolean((acLiveNodes[c.a1] && acNeutralNodes[c.a2]) || (acLiveNodes[c.a2] && acNeutralNodes[c.a1]));
            }
            nextCoils[c.id] = on;
            if (nextCoils[c.id] !== coils[c.id]) changed = true;
        });
        coils = nextCoils;
        if (!changed) break;
    }

    var hasDanger = shortCircuitAC || shortCircuitDC || crossDomainDanger;
    if (hasDanger) {
        (lesson.coils || []).forEach(function (c) { coils[c.id] = false; });
    } else {
        (lesson.loads || []).forEach(function (ld) {
            if (ld.domain === 'DC') {
                loadsOn[ld.id] = Boolean(dcVccNodes[ld.vccTerm] && dcGndNodes[ld.gndTerm]);
            } else {
                loadsOn[ld.id] = Boolean(
                    (acLiveNodes[ld.lTerm] && acNeutralNodes[ld.nTerm]) ||
                    (acLiveNodes[ld.nTerm] && acNeutralNodes[ld.lTerm])
                );
            }
        });
    }

    return {
        powerOn: true,
        shortCircuitAC: shortCircuitAC,
        shortCircuitDC: shortCircuitDC,
        crossDomainDanger: crossDomainDanger,
        hasDanger: hasDanger,
        coils: coils,
        loadsOn: loadsOn,
        acLiveNodes: acLiveNodes,
        acNeutralNodes: acNeutralNodes,
        dcVccNodes: dcVccNodes,
        dcGndNodes: dcGndNodes
    };
}

function gradeWiring(lesson, wires) {
    var checks = [];
    var s0 = solveCircuit(lesson, wires, { powerOn: true, selectorMode: 'OFF', appSwitchOn: false, timerDone: false, temperature: 24, tempThreshold: 28, lux: 80 }, {});
    var safe = !s0.hasDanger;
    checks.push({
        label: '1. ความปลอดภัย: ไม่ลัดวงจร L-N / 5V-GND และไม่ต่อไฟ 220VAC ข้ามเข้าฝั่ง DC',
        pass: safe,
        detail: s0.crossDomainDanger
            ? 'อันตราย! พบสายไฟ 220VAC เชื่อมเข้าฝั่ง DC / Arduino'
            : (s0.shortCircuitAC ? 'พบการลัดวงจร L ชน N โดยตรง!' : (s0.shortCircuitDC ? 'พบการลัดวงจร 5V ชน GND!' : 'ผ่าน'))
    });

    if (lesson.id === 'smart_lamp') {
        var rOff = solveCircuit(lesson, wires, { powerOn: true, appSwitchOn: false }, s0.coils);
        var rOn = solveCircuit(lesson, wires, { powerOn: true, appSwitchOn: true }, rOff.coils);
        checks.push({ label: '2. Smart Relay ได้รับไฟเลี้ยง 220VAC (L IN / N IN) และปิดหลอดไฟเมื่อยังไม่สั่งเปิด', pass: rOff.coils.RLY1 && !rOff.loadsOn.livingLamp, detail: (rOff.coils.RLY1 && !rOff.loadsOn.livingLamp) ? 'ผ่าน' : 'ตรวจสาย L → RLY_LIN และ N → RLY_NIN' });
        checks.push({ label: '3. กดเปิดผ่านแอปมือถือแล้วหลอดไฟห้องนั่งเล่นติดสว่างจริง', pass: Boolean(rOn.loadsOn.livingLamp), detail: rOn.loadsOn.livingLamp ? 'ผ่าน' : 'ตรวจสาย RLY_LOUT → หลอดไฟ(L) และ N → หลอดไฟ(N)' });
    } else if (lesson.id === 'smart_timer') {
        var mOff = solveCircuit(lesson, wires, { powerOn: true, selectorMode: 'MAN', appSwitchOn: false, timerDone: false }, {});
        var mOn = solveCircuit(lesson, wires, { powerOn: true, selectorMode: 'MAN', appSwitchOn: true, timerDone: false }, mOff.coils);
        var aWait = solveCircuit(lesson, wires, { powerOn: true, selectorMode: 'AUTO', appSwitchOn: false, timerDone: false }, {});
        var aDone = solveCircuit(lesson, wires, { powerOn: true, selectorMode: 'AUTO', appSwitchOn: false, timerDone: true }, aWait.coils);
        checks.push({ label: '2. โหมด MAN: กดเปิดจากแอปแล้วไฟทางเดินติด และปิดได้', pass: !mOff.loadsOn.hallLamp && mOn.loadsOn.hallLamp, detail: (!mOff.loadsOn.hallLamp && mOn.loadsOn.hallLamp) ? 'ผ่าน' : 'ตรวจแขนง MAN: SE(MAN) → RLY_LIN / RLY_NIN → N / RLY_LOUT → หลอดไฟ(L)' });
        checks.push({ label: '3. โหมด AUTO: Timer T1 ทำงานและเปิดไฟเมื่อนับครบเวลา', pass: aWait.coils.T1 && !aWait.loadsOn.hallLamp && aDone.loadsOn.hallLamp, detail: (aWait.coils.T1 && aDone.loadsOn.hallLamp) ? 'ผ่าน' : 'ตรวจแขนง AUTO: SE(AUTO) → T1(A1) & T1(15), T1(A2) → N, T1(18) → หลอดไฟ(L)' });
    } else if (lesson.id === 'smart_ac_mag') {
        var acManOff = solveCircuit(lesson, wires, { powerOn: true, selectorMode: 'MAN', appSwitchOn: false, temperature: 24, tempThreshold: 28 }, {});
        var acManOn = solveCircuit(lesson, wires, { powerOn: true, selectorMode: 'MAN', appSwitchOn: true, temperature: 24, tempThreshold: 28 }, acManOff.coils);
        var acCool = solveCircuit(lesson, wires, { powerOn: true, selectorMode: 'AUTO', appSwitchOn: false, temperature: 24, tempThreshold: 28 }, {});
        var acHot = solveCircuit(lesson, wires, { powerOn: true, selectorMode: 'AUTO', appSwitchOn: false, temperature: 31, tempThreshold: 28 }, acCool.coils);
        checks.push({ label: '2. โหมด MAN: สั่งเปิดจากแอป → Magnetic K1 ดูด → แอร์ห้องนั่งเล่นทำงาน', pass: !acManOff.loadsOn.livingAC && acManOn.coils.K1 && acManOn.loadsOn.livingAC, detail: (acManOn.coils.K1 && acManOn.loadsOn.livingAC) ? 'ผ่าน' : 'ตรวจ SE(MAN) → Smart Relay → K1(A1), K1(A2)→N และวงจรกำลัง L→K1(L1)/K1(T1)→AC_L' });
        checks.push({ label: '3. โหมด AUTO: อุณหภูมิสูงเกินเกณฑ์ → Temp Sensor สั่ง K1 เปิดแอร์อัตโนมัติ', pass: !acCool.loadsOn.livingAC && acHot.coils.K1 && acHot.loadsOn.livingAC, detail: (!acCool.loadsOn.livingAC && acHot.loadsOn.livingAC) ? 'ผ่าน' : 'ตรวจ SE(AUTO) → TS1(1-2) → K1(A1)' });
    } else if (lesson.id === 'smart_fan_auto') {
        var day = solveCircuit(lesson, wires, { powerOn: true, lux: 80 }, {});
        var night = solveCircuit(lesson, wires, { powerOn: true, lux: 10 }, day.coils);
        checks.push({ label: '2. กลางวัน (แสงสว่างเพียงพอ): Relay Module ไม่ทำงานและไฟทางเดินดับ', pass: !day.hasDanger && !day.coils.MOD1 && !day.loadsOn.hallLamp, detail: (!day.coils.MOD1 && !day.loadsOn.hallLamp) ? 'ผ่าน' : 'ตรวจสายฝั่ง DC 5V/GND และสัญญาณ LDR → D2 / D7 → IN' });
        checks.push({ label: '3. กลางคืน (มืด): LDR สั่ง Arduino → Relay Module เปิดไฟทางเดิน 220VAC', pass: !night.hasDanger && night.coils.MOD1 && night.loadsOn.hallLamp, detail: (night.coils.MOD1 && night.loadsOn.hallLamp) ? 'ผ่าน' : 'ตรวจสาย AC: L → MOD_COM, MOD_NO → LP_L และ N → LP_N' });
    } else if (lesson.id === 'smart_dht_fan') {
        var cool = solveCircuit(lesson, wires, { powerOn: true, temperature: 25, tempThreshold: lesson.tempThreshold || 30 }, {});
        var hot = solveCircuit(lesson, wires, { powerOn: true, temperature: 33, tempThreshold: lesson.tempThreshold || 30 }, cool.coils);
        checks.push({ label: '2. อุณหภูมิปกติ (25°C): พัดลมห้องนั่งเล่นยังไม่ทำงาน', pass: !cool.hasDanger && !cool.coils.MOD1 && !cool.loadsOn.livingFan, detail: (!cool.coils.MOD1 && !cool.loadsOn.livingFan) ? 'ผ่าน' : 'ตรวจสายฝั่ง DC 5V/GND และสัญญาณ DHT22 → D2 / D7 → IN' });
        checks.push({ label: '3. อุณหภูมิสูง (33°C ≥ 30°C): DHT22 สั่ง Arduino → Relay เปิดพัดลม 220VAC', pass: !hot.hasDanger && hot.coils.MOD1 && hot.loadsOn.livingFan, detail: (hot.coils.MOD1 && hot.loadsOn.livingFan) ? 'ผ่าน' : 'ตรวจสาย AC: L → MOD_COM, MOD_NO → FAN_L และ N → FAN_N' });
    } else if (lesson.id === 'smart_security') {
        var secSafe = solveCircuit(lesson, wires, { powerOn: true, doorOpen: false, gasPpm: 80 }, {});
        var secDoor = solveCircuit(lesson, wires, { powerOn: true, doorOpen: true, gasPpm: 80 }, secSafe.coils);
        var secGas = solveCircuit(lesson, wires, { powerOn: true, doorOpen: false, gasPpm: 450 }, secSafe.coils);
        checks.push({ label: '2. ภาวะปกติ (ประตูปิด & แก๊สต่ำ): Buzzer เงียบไม่แจ้งเตือน', pass: !secSafe.hasDanger && !secSafe.loadsOn.alarmBuzzer, detail: !secSafe.loadsOn.alarmBuzzer ? 'ผ่าน' : 'ตรวจการต่อเซนเซอร์ประตู (DR_V/DR_S) และ MQ-2 (MQ_DO)' });
        checks.push({ label: '3. ประตูถูกเปิด: Magnetic Door สั่ง ESP32 → Buzzer แจ้งเตือนดัง', pass: !secDoor.hasDanger && Boolean(secDoor.loadsOn.alarmBuzzer), detail: secDoor.loadsOn.alarmBuzzer ? 'ผ่าน' : 'ตรวจสาย DR_V → 5V, DR_S → ESP32(D12), ESP32(D25) → BZ_V, BZ_G → GND' });
        checks.push({ label: '4. แก๊สรั่ว (≥ 300 ppm): MQ-2 สั่ง ESP32 → Buzzer แจ้งเตือนดัง', pass: !secGas.hasDanger && Boolean(secGas.loadsOn.alarmBuzzer), detail: secGas.loadsOn.alarmBuzzer ? 'ผ่าน' : 'ตรวจสาย MQ_V → 5V, MQ_G → GND และ MQ_DO → ESP32(D14)' });
    } else if (lesson.id === 'smart_garden') {
        var wet = solveCircuit(lesson, wires, { powerOn: true, soilMoisture: 70 }, {});
        var dry = solveCircuit(lesson, wires, { powerOn: true, soilMoisture: 20 }, wet.coils);
        checks.push({ label: '2. ดินชื้น (70%): ปั๊มน้ำ/สปริงเกอร์หยุดทำงาน', pass: !wet.hasDanger && !wet.coils.MOD1 && !wet.loadsOn.gardenPump, detail: (!wet.coils.MOD1 && !wet.loadsOn.gardenPump) ? 'ผ่าน' : 'ตรวจสายฝั่ง DC 5V/GND และสัญญาณ Soil Moisture → ESP32(D34)' });
        checks.push({ label: '3. ดินแห้ง (20% ≤ 35%): Soil Sensor สั่ง ESP32 → Relay เปิดปั๊มน้ำรดสวน', pass: !dry.hasDanger && dry.coils.MOD1 && dry.loadsOn.gardenPump, detail: (dry.coils.MOD1 && dry.loadsOn.gardenPump) ? 'ผ่าน' : 'ตรวจสาย AC: L → MOD_COM, MOD_NO → PM_L และ N → PM_N' });
    } else if (lesson.id === 'smart_hub') {
        var hBase = solveCircuit(lesson, wires, { powerOn: true, temperature: 24, tempThreshold: lesson.tempThreshold || 28, lux: 80, motionDetected: false }, {});
        var hHot = solveCircuit(lesson, wires, { powerOn: true, temperature: 31, tempThreshold: lesson.tempThreshold || 28, lux: 80, motionDetected: false }, hBase.coils);
        var hDarkNoMove = solveCircuit(lesson, wires, { powerOn: true, temperature: 24, tempThreshold: lesson.tempThreshold || 28, lux: 10, motionDetected: false }, hBase.coils);
        var hDayMove = solveCircuit(lesson, wires, { powerOn: true, temperature: 24, tempThreshold: lesson.tempThreshold || 28, lux: 80, motionDetected: true }, hBase.coils);
        var hDarkMove = solveCircuit(lesson, wires, { powerOn: true, temperature: 24, tempThreshold: lesson.tempThreshold || 28, lux: 10, motionDetected: true }, hBase.coils);
        checks.push({ label: '2. CH1 แอร์อัตโนมัติ: อุณหภูมิสูง (31°C) เปิดแอร์ห้องนั่งเล่นโดยไม่กวนไฟทางเดิน', pass: !hHot.hasDanger && hHot.loadsOn.livingAC && !hHot.loadsOn.hallLamp && !hBase.loadsOn.livingAC, detail: (hHot.loadsOn.livingAC && !hHot.loadsOn.hallLamp) ? 'ผ่าน' : 'ตรวจ CH1: DHT_D → ESP(D4), ESP(D26) → CH1(IN1), L → COM1 / NO1 → AC_L' });
        checks.push({ label: '3. CH2 ไฟทางเดินอัจฉริยะ: ต้องทั้ง "มืด (≤30 Lux)" และ "มีความเคลื่อนไหว (PIR)"', pass: !hDarkNoMove.loadsOn.hallLamp && !hDayMove.loadsOn.hallLamp && hDarkMove.loadsOn.hallLamp, detail: (!hDarkNoMove.loadsOn.hallLamp && !hDayMove.loadsOn.hallLamp && hDarkMove.loadsOn.hallLamp) ? 'ผ่าน' : 'ตรวจ CH2: LDR_DO → ESP(D18), PIR_OUT → ESP(D5), ESP(D27) → CH2(IN2), L → COM2 / NO2 → LP_L' });
    } else if (lesson.id === 'smart_tx_3gang') {
        var txOff = solveCircuit(lesson, wires, { powerOn: true, txCh1: false, txCh2: false, txCh3: false }, {});
        var tx1 = solveCircuit(lesson, wires, { powerOn: true, txCh1: true, txCh2: false, txCh3: false }, txOff.coils);
        var tx2 = solveCircuit(lesson, wires, { powerOn: true, txCh1: false, txCh2: true, txCh3: false }, txOff.coils);
        var tx3 = solveCircuit(lesson, wires, { powerOn: true, txCh1: false, txCh2: false, txCh3: true }, txOff.coils);
        checks.push({ label: '2. ไฟเลี้ยงสวิตช์ TX Gen2 (L IN / N IN) ครบ และปิดหลอดไฟทั้ง 3 โซนเมื่อยังไม่กดปุ่ม', pass: !txOff.hasDanger && txOff.coils.TX1 && !txOff.loadsOn.livingLamp && !txOff.loadsOn.kitchenLamp && !txOff.loadsOn.hallLamp, detail: txOff.coils.TX1 ? 'ผ่าน' : 'ตรวจสายไฟเลี้ยง L → TX_L และ N → TX_N (สวิตช์ต้องใช้สาย N)' });
        checks.push({ label: '3. ปุ่ม 1 (L1): เปิดเฉพาะไฟห้องนั่งเล่น', pass: tx1.loadsOn.livingLamp && !tx1.loadsOn.kitchenLamp && !tx1.loadsOn.hallLamp, detail: (tx1.loadsOn.livingLamp && !tx1.loadsOn.kitchenLamp && !tx1.loadsOn.hallLamp) ? 'ผ่าน' : 'ตรวจสาย TX_L1 → LIV_L และ N → LIV_N' });
        checks.push({ label: '4. ปุ่ม 2 (L2): เปิดเฉพาะไฟห้องครัว / ทานอาหาร', pass: !tx2.loadsOn.livingLamp && tx2.loadsOn.kitchenLamp && !tx2.loadsOn.hallLamp, detail: (tx2.loadsOn.kitchenLamp && !tx2.loadsOn.livingLamp && !tx2.loadsOn.hallLamp) ? 'ผ่าน' : 'ตรวจสาย TX_L2 → KIT_L และ N → KIT_N' });
        checks.push({ label: '5. ปุ่ม 3 (L3): เปิดเฉพาะไฟระเบียงหน้าบ้าน', pass: !tx3.loadsOn.livingLamp && !tx3.loadsOn.kitchenLamp && tx3.loadsOn.hallLamp, detail: (tx3.loadsOn.hallLamp && !tx3.loadsOn.livingLamp && !tx3.loadsOn.kitchenLamp) ? 'ผ่าน' : 'ตรวจสาย TX_L3 → POR_L และ N → POR_N' });
    } else if (lesson.id === 'sonoff_minir4_bed') {
        var mrOff = solveCircuit(lesson, wires, { powerOn: true, appSwitchOn: false, wallSwitchOn: false }, {});
        var mrApp = solveCircuit(lesson, wires, { powerOn: true, appSwitchOn: true, wallSwitchOn: false }, mrOff.coils);
        var rawMr = buildAdjacency({ contacts: [] }, wires, {}, {});
        var s1Linked = Boolean(bfsReachable(rawMr, 'MR_S1')['SW_1'] || bfsReachable(rawMr, 'MR_S1')['SW_2']);
        var s2Linked = Boolean(bfsReachable(rawMr, 'MR_S2')['SW_1'] || bfsReachable(rawMr, 'MR_S2')['SW_2']);
        checks.push({ label: '2. MINIR4 ได้รับไฟเลี้ยง (L IN / N IN) และเปิดไฟห้องนอน 1 ผ่านแอปได้', pass: !mrOff.hasDanger && mrOff.coils.MR1 && !mrOff.loadsOn.bed1Lamp && mrApp.loadsOn.bed1Lamp, detail: (mrOff.coils.MR1 && mrApp.loadsOn.bed1Lamp) ? 'ผ่าน' : 'ตรวจสาย L → MR_LIN, N → MR_NIN, MR_LOUT → B1_L และ N → B1_N' });
        checks.push({ label: '3. ต่อสวิตช์ผนังเดิมเข้าขั้ว Dry-Contact (S1/S2 ↔ SW_1/SW_2) ครบทั้ง 2 เส้น', pass: s1Linked && s2Linked, detail: (s1Linked && s2Linked) ? 'ผ่าน' : 'ตรวจสาย MR_S1 → SW_1 และ MR_S2 → SW_2 (ไม่นำ L/N เข้า S1/S2)' });
    } else if (lesson.id === 'tuya_curtain_bed2') {
        var cStop = solveCircuit(lesson, wires, { powerOn: true, curtainState: 'STOP' }, {});
        var cOpen = solveCircuit(lesson, wires, { powerOn: true, curtainState: 'OPEN' }, cStop.coils);
        var cClose = solveCircuit(lesson, wires, { powerOn: true, curtainState: 'CLOSE' }, cStop.coils);
        checks.push({ label: '2. สวิตช์ม่าน Tuya ได้รับไฟเลี้ยง (L IN / N IN) และหยุดนิ่งที่สถานะ STOP', pass: !cStop.hasDanger && cStop.coils.CUR1 && !cStop.loadsOn.curtainOpen && !cStop.loadsOn.curtainClose, detail: cStop.coils.CUR1 ? 'ผ่าน' : 'ตรวจสาย L → CUR_L และ N → CUR_N' });
        checks.push({ label: '3. คำสั่ง OPEN จ่ายไฟเฉพาะขาเปิดม่าน (M_OP)', pass: cOpen.loadsOn.curtainOpen && !cOpen.loadsOn.curtainClose, detail: cOpen.loadsOn.curtainOpen ? 'ผ่าน' : 'ตรวจสาย CUR_OP → M_OP และ N → M_N' });
        checks.push({ label: '4. คำสั่ง CLOSE จ่ายไฟเฉพาะขาปิดม่าน (M_CL)', pass: !cClose.loadsOn.curtainOpen && cClose.loadsOn.curtainClose, detail: cClose.loadsOn.curtainClose ? 'ผ่าน' : 'ตรวจสาย CUR_CL → M_CL และ N → M_N' });
    } else if (lesson.id === 'sonoff_pow_bath') {
        var pOff = solveCircuit(lesson, wires, { powerOn: true, appSwitchOn: false }, {});
        var pOn = solveCircuit(lesson, wires, { powerOn: true, appSwitchOn: true }, pOff.coils);
        checks.push({ label: '2. SONOFF POWR320D ได้รับไฟเลี้ยง (L IN / N IN) และปิดน้ำอุ่นเมื่อสั่ง OFF', pass: !pOff.hasDanger && pOff.coils.POW1 && !pOff.loadsOn.bathHeater, detail: pOff.coils.POW1 ? 'ผ่าน' : 'ตรวจสาย L → PW_LIN และ N → PW_NIN' });
        checks.push({ label: '3. เปิดผ่านแอปแล้วจ่ายทั้ง L OUT และ N OUT ให้เครื่องทำน้ำอุ่นห้องน้ำ (3,500W)', pass: Boolean(pOn.loadsOn.bathHeater), detail: pOn.loadsOn.bathHeater ? 'ผ่าน' : 'ตรวจสาย PW_LOUT → HT_L และ PW_NOUT → HT_N' });
    } else if (lesson.id === 'tuya_leak_laundry') {
        var dryOn = solveCircuit(lesson, wires, { powerOn: true, waterLeak: false }, {});
        var wetOff = solveCircuit(lesson, wires, { powerOn: true, waterLeak: true }, dryOn.coils);
        checks.push({ label: '2. ภาวะปกติ (พื้นแห้ง): Smart Plug จ่ายไฟให้เครื่องซักผ้าลานซักล้างทำงานได้', pass: !dryOn.hasDanger && dryOn.coils.PLUG1 && dryOn.loadsOn.laundryPower, detail: dryOn.loadsOn.laundryPower ? 'ผ่าน' : 'ตรวจสาย L → PL_LIN, N → PL_NIN, PL_LOUT → WM_L และ N → WM_N' });
        checks.push({ label: '3. ตรวจพบน้ำรั่ว: ระบบสั่งปลั๊กอัจฉริยะตัดไฟเครื่องซักผ้าอัตโนมัติ', pass: !wetOff.hasDanger && !wetOff.loadsOn.laundryPower, detail: !wetOff.loadsOn.laundryPower ? 'ผ่าน' : 'ต้องไม่ต่อไฟ L ตรงเข้า WM_L ข้ามปลั๊กอัจฉริยะ' });
    } else if (lesson.id === 'sonoff_garage_gate') {
        var gOff = solveCircuit(lesson, wires, { powerOn: true, appSwitchOn: false, gateOpen: false }, {});
        var gLamp = solveCircuit(lesson, wires, { powerOn: true, appSwitchOn: true, gateOpen: false }, gOff.coils);
        var gGate = solveCircuit(lesson, wires, { powerOn: true, appSwitchOn: false, gateOpen: true }, gOff.coils);
        checks.push({ label: '2. CH1 (O1): เปิด-ปิดไฟที่จอดรถได้อิสระ', pass: !gOff.hasDanger && gOff.coils.DUAL1 && gLamp.loadsOn.garageLamp && !gLamp.loadsOn.garageGate, detail: gLamp.loadsOn.garageLamp ? 'ผ่าน' : 'ตรวจสาย DL_O1 → GL_L และ N → GL_N' });
        checks.push({ label: '3. CH2 (O2): สั่งเปิด-ปิดประตูรั้วไฟฟ้าหน้าบ้านได้อิสระ', pass: !gGate.loadsOn.garageLamp && gGate.loadsOn.garageGate, detail: gGate.loadsOn.garageGate ? 'ผ่าน' : 'ตรวจสาย DL_O2 → GT_L และ N → GT_N' });
    }

    return {
        allPassed: checks.every(function (c) { return c.pass; }),
        checks: checks
    };
}
