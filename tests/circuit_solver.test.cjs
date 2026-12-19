const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadSim() {
    const bundlePath = path.join(__dirname, '..', 'src', 'bundle.js');
    const code = fs.readFileSync(bundlePath, 'utf8');
    const ctx = { console };
    vm.createContext(ctx);
    vm.runInContext(code, ctx, { filename: bundlePath });
    return ctx;
}

const sim = loadSim();
const plain = (x) => JSON.parse(JSON.stringify(x));

test('ทุกบทเรียน (01-14): สายเฉลยผ่านเกณฑ์ตรวจวงจร 100% และมีคู่มือความรู้พื้นฐานครบ', () => {
    assert.equal(plain(sim.LESSONS).length, 14);
    for (const lesson of plain(sim.LESSONS)) {
        const res = plain(sim.gradeWiring(lesson, lesson.solutionWires));
        assert.equal(res.allPassed, true, lesson.id + ': ' + JSON.stringify(res.checks));
        const guide = plain(sim.getLessonGuide(lesson.id));
        assert.ok(guide && guide.overview && guide.keyParts.length >= 2 && guide.stepByStep.length >= 3, lesson.id + ' guide');
    }
});

test('Safety Checks: ตรวจจับ L-N Short, 5V-GND Short และต่อ 220VAC ข้ามเข้า Arduino', () => {
    const ac = plain(sim.getLessonById('smart_lamp'));
    const shortAC = plain(sim.solveCircuit(ac, [{ from: 'L', to: 'N' }], { powerOn: true }, {}));
    assert.equal(shortAC.shortCircuitAC, true);
    assert.equal(shortAC.hasDanger, true);

    const mix = plain(sim.getLessonById('smart_fan_auto'));
    const shortDC = plain(sim.solveCircuit(mix, [{ from: 'V5', to: 'GND' }], { powerOn: true }, {}));
    assert.equal(shortDC.shortCircuitDC, true);
    assert.equal(shortDC.hasDanger, true);

    const cross = plain(sim.solveCircuit(mix, [{ from: 'L', to: 'MCU_5V' }], { powerOn: true }, {}));
    assert.equal(cross.crossDomainDanger, true);
    assert.equal(cross.hasDanger, true);
});

test('Smart AC + Magnetic (บทที่ 03): โหมด MAN สั่งผ่านแอป และโหมด AUTO สั่งเปิดแอร์เมื่ออุณหภูมิสูงเกินเกณฑ์', () => {
    const l = plain(sim.getLessonById('smart_ac_mag'));
    const w = l.solutionWires;

    const manOff = plain(sim.solveCircuit(l, w, { powerOn: true, selectorMode: 'MAN', appSwitchOn: false, temperature: 24, tempThreshold: 28 }, {}));
    assert.equal(manOff.loadsOn.livingAC, false);
    const manOn = plain(sim.solveCircuit(l, w, { powerOn: true, selectorMode: 'MAN', appSwitchOn: true, temperature: 24, tempThreshold: 28 }, manOff.coils));
    assert.equal(manOn.coils.K1, true);
    assert.equal(manOn.loadsOn.livingAC, true);

    const autoCool = plain(sim.solveCircuit(l, w, { powerOn: true, selectorMode: 'AUTO', appSwitchOn: false, temperature: 25, tempThreshold: 28 }, {}));
    assert.equal(autoCool.loadsOn.livingAC, false);
    const autoHot = plain(sim.solveCircuit(l, w, { powerOn: true, selectorMode: 'AUTO', appSwitchOn: false, temperature: 30, tempThreshold: 28 }, autoCool.coils));
    assert.equal(autoHot.coils.K1, true);
    assert.equal(autoHot.loadsOn.livingAC, true);
});

test('Arduino + LDR (บทที่ 04): กลางวันดับ, กลางคืนเปิดไฟทางเดิน 220VAC และเรนเดอร์แปลนบ้าน + Modal ได้', () => {
    const l = plain(sim.getLessonById('smart_fan_auto'));
    const day = plain(sim.solveCircuit(l, l.solutionWires, { powerOn: true, lux: 80 }, {}));
    assert.equal(day.loadsOn.hallLamp, false);
    const night = plain(sim.solveCircuit(l, l.solutionWires, { powerOn: true, lux: 10 }, day.coils));
    assert.equal(night.coils.MOD1, true);
    assert.equal(night.loadsOn.hallLamp, true);

    // Top-Down Floor Plan SVG & Home/Lab UI
    sim.appState.view = 'home';
    const homeHtml = sim.renderAppHtml();
    assert.match(homeHtml, /อ่านความรู้พื้นฐาน/);

    sim.switchLesson('smart_ac_mag');
    sim.appState.wiresByLesson.smart_ac_mag = plain(sim.getLessonById('smart_ac_mag')).solutionWires;
    sim.appState.powerOn = true;
    sim.appState.selectorMode = 'AUTO';
    sim.appState.temperature = 32;
    const labHtml = sim.renderAppHtml();
    assert.match(labHtml, /fp-svg/);
    assert.match(labHtml, /AC ON/);
    assert.match(labHtml, /fp-cool-wave/);
});

test('DHT22 Fan (บทที่ 05): อุณหภูมิปกติพัดลมดับ, ร้อน >= 30°C เปิดพัดลม 220VAC และเรนเดอร์ใบพัด', () => {
    const l = plain(sim.getLessonById('smart_dht_fan'));
    const cool = plain(sim.solveCircuit(l, l.solutionWires, { powerOn: true, temperature: 25, tempThreshold: 30 }, {}));
    assert.equal(cool.loadsOn.livingFan, false);
    const hot = plain(sim.solveCircuit(l, l.solutionWires, { powerOn: true, temperature: 32, tempThreshold: 30 }, cool.coils));
    assert.equal(hot.coils.MOD1, true);
    assert.equal(hot.loadsOn.livingFan, true);

    sim.switchLesson('smart_dht_fan');
    sim.appState.wiresByLesson.smart_dht_fan = l.solutionWires;
    sim.appState.powerOn = true;
    sim.appState.temperature = 32;
    const html = sim.renderAppHtml();
    assert.match(html, /FAN ON/);
    assert.match(html, /fp-fan-blades/);
});

test('ESP32 Security (บทที่ 06): ประตูเปิดหรือแก๊สรั่วสั่ง Buzzer ดัง และแจ้งเตือนบนแปลนบ้าน/แอป', () => {
    const l = plain(sim.getLessonById('smart_security'));
    const safe = plain(sim.solveCircuit(l, l.solutionWires, { powerOn: true, doorOpen: false, gasPpm: 80 }, {}));
    assert.equal(safe.loadsOn.alarmBuzzer, false);

    const door = plain(sim.solveCircuit(l, l.solutionWires, { powerOn: true, doorOpen: true, gasPpm: 80 }, safe.coils));
    assert.equal(door.loadsOn.alarmBuzzer, true);

    const gas = plain(sim.solveCircuit(l, l.solutionWires, { powerOn: true, doorOpen: false, gasPpm: 420 }, safe.coils));
    assert.equal(gas.loadsOn.alarmBuzzer, true);

    sim.switchLesson('smart_security');
    sim.appState.wiresByLesson.smart_security = l.solutionWires;
    sim.appState.powerOn = true;
    sim.appState.doorOpen = true;
    const html = sim.renderAppHtml();
    assert.match(html, /ไซเรนดัง!/);
    assert.match(html, /ประตูหน้าบ้านถูกเปิด!/);
});

test('ESP32 Garden (บทที่ 07): ดินชื้นปั๊มดับ, ดินแห้ง <= 35% เปิดสปริงเกอร์โซนสวน', () => {
    const l = plain(sim.getLessonById('smart_garden'));
    const wet = plain(sim.solveCircuit(l, l.solutionWires, { powerOn: true, soilMoisture: 70 }, {}));
    assert.equal(wet.loadsOn.gardenPump, false);
    const dry = plain(sim.solveCircuit(l, l.solutionWires, { powerOn: true, soilMoisture: 25 }, wet.coils));
    assert.equal(dry.coils.MOD1, true);
    assert.equal(dry.loadsOn.gardenPump, true);

    sim.switchLesson('smart_garden');
    sim.appState.wiresByLesson.smart_garden = l.solutionWires;
    sim.appState.powerOn = true;
    sim.appState.soilMoisture = 25;
    const html = sim.renderAppHtml();
    assert.match(html, /สปริงเกอร์ ON/);
    assert.match(html, /fp-water-arc/);
});

test('Smart Home Hub (บทที่ 08): CH1 แอร์ทำงานตาม DHT22, CH2 ไฟทางเดินต้องมืด AND มีคนผ่าน (PIR)', () => {
    const l = plain(sim.getLessonById('smart_hub'));
    const w = l.solutionWires;
    const base = plain(sim.solveCircuit(l, w, { powerOn: true, temperature: 24, tempThreshold: 28, lux: 80, motionDetected: false }, {}));
    assert.equal(base.loadsOn.livingAC, false);
    assert.equal(base.loadsOn.hallLamp, false);

    const hotOnly = plain(sim.solveCircuit(l, w, { powerOn: true, temperature: 31, tempThreshold: 28, lux: 80, motionDetected: false }, base.coils));
    assert.equal(hotOnly.loadsOn.livingAC, true);
    assert.equal(hotOnly.loadsOn.hallLamp, false);

    const darkNoMove = plain(sim.solveCircuit(l, w, { powerOn: true, temperature: 24, tempThreshold: 28, lux: 10, motionDetected: false }, base.coils));
    assert.equal(darkNoMove.loadsOn.hallLamp, false);

    const dayMove = plain(sim.solveCircuit(l, w, { powerOn: true, temperature: 24, tempThreshold: 28, lux: 80, motionDetected: true }, base.coils));
    assert.equal(dayMove.loadsOn.hallLamp, false);

    const darkMove = plain(sim.solveCircuit(l, w, { powerOn: true, temperature: 24, tempThreshold: 28, lux: 10, motionDetected: true }, base.coils));
    assert.equal(darkMove.loadsOn.hallLamp, true);

    // ถ้าดึงสาย LDR หรือ PIR ออก ไฟทางเดินต้องไม่ติด
    const noPir = w.filter((x) => !(x.from === 'PIR_OUT' && x.to === 'MCU_D5'));
    const broken = plain(sim.solveCircuit(l, noPir, { powerOn: true, temperature: 24, tempThreshold: 28, lux: 10, motionDetected: true }, {}));
    assert.equal(broken.loadsOn.hallLamp, false);

    // ตรวจการต่อ 220VAC ข้ามเข้าฝั่ง DC ของ Relay 2CH
    const cross = plain(sim.solveCircuit(l, [{ from: 'L', to: 'MOD_IN1' }], { powerOn: true }, {}));
    assert.equal(cross.crossDomainDanger, true);
});

test('Phase 3 Flow Animation: แสดงเส้นกระแส/สัญญาณเมื่อจ่ายไฟและปลอดภัย แต่ซ่อนเมื่อมีอันตรายหรือปิดเบรกเกอร์', () => {
    const l = plain(sim.getLessonById('smart_hub'));
    const w = l.solutionWires;

    const offSim = plain(sim.solveCircuit(l, w, { powerOn: false }, {}));
    const offSvg = sim.renderWorkbenchSvg(l, w, offSim, {});
    assert.doesNotMatch(offSvg, /wb-flow/);

    const onSim = plain(sim.solveCircuit(l, w, { powerOn: true, temperature: 31, tempThreshold: 28, lux: 10, motionDetected: true }, {}));
    const onSvg = sim.renderWorkbenchSvg(l, w, onSim, {});
    assert.match(onSvg, /wb-flow flow-ac/);
    assert.match(onSvg, /wb-flow flow-dc/);
    assert.match(onSvg, /wb-flow flow-sig/);

    const dangerSim = plain(sim.solveCircuit(l, [{ from: 'L', to: 'MOD_IN1' }], { powerOn: true }, {}));
    const dangerSvg = sim.renderWorkbenchSvg(l, [{ from: 'L', to: 'MOD_IN1' }], dangerSim, {});
    assert.doesNotMatch(dangerSvg, /wb-flow/);
});

test('Phase 3 Troubleshooting: ทุกบทเรียน (01-08) มีโจทย์ฝึกซ่อมที่ทำให้วงจรเสียจริงและเรนเดอร์ Panel ได้', () => {
    for (const lesson of plain(sim.LESSONS)) {
        const sc = plain(sim.getTroubleshootScenarioByLesson(lesson.id));
        assert.ok(sc, 'missing scenario for ' + lesson.id);
        assert.ok(sc.choices.length === 4, lesson.id + ' choices');
        assert.ok(sc.correctIndex >= 0 && sc.correctIndex < 4, lesson.id + ' correctIndex');

        const faultWires = plain(sim.buildFaultWires(lesson, sc));
        assert.equal(faultWires.length, lesson.solutionWires.length - 1, lesson.id + ' should remove 1 wire');

        const grade = plain(sim.gradeWiring(lesson, faultWires));
        assert.equal(grade.allPassed, false, lesson.id + ' fault wires must fail grading');
    }

    sim.switchLesson('smart_lamp');
    const sc01 = plain(sim.getTroubleshootScenarioByLesson('smart_lamp'));
    sim.appState.troubleshoot = { scenarioId: sc01.id, savedWires: [], selectedChoice: sc01.correctIndex, checked: true, isCorrect: true };
    const html = sim.renderAppHtml();
    assert.match(html, /โหมดฝึกซ่อมบำรุง/);
    assert.match(html, /วินิจฉัยถูกต้อง!/);
});

test('Phase 3 BOM Cart: คำนวณรายการอุปกรณ์, รวมทุกบท, Export CSV และเรนเดอร์ Modal ได้', () => {
    for (const lesson of plain(sim.LESSONS)) {
        const items = plain(sim.getLessonBom(lesson));
        assert.ok(items.length >= 3, lesson.id + ' bom items');
        assert.ok(sim.calcBomTotal(items) > 0, lesson.id + ' bom total > 0');
    }

    const allItems = plain(sim.getTotalBom(plain(sim.LESSONS)));
    assert.ok(allItems.length >= 10);
    const totalAll = sim.calcBomTotal(allItems);
    const csv = sim.formatBomCsv(allItems);
    assert.match(csv, /รายการอุปกรณ์,สเปก,ฝั่งไฟ,จำนวน/);
    assert.match(csv, new RegExp(String(totalAll)));

    sim.appState.bomOpen = true;
    sim.appState.bomScope = 'all';
    const html = sim.renderAppHtml();
    assert.match(html, /BOM CART/);
    assert.match(html, /ดาวน์โหลด CSV/);
    sim.appState.bomOpen = false;
});

test('TX Gen2 3-Gang (บทที่ 09): ต้องต่อสาย N และแยกคุมไฟ 3 ห้อง (นั่งเล่น/ครัว/ระเบียง) ได้อิสระ', () => {
    const l = plain(sim.getLessonById('smart_tx_3gang'));
    const w = l.solutionWires;

    // ตัดสาย N เข้าสวิตช์ TX_N → ต้องไม่ติดทั้ง 3 ดวง
    const noNeutral = w.filter((x) => !(x.from === 'N' && x.to === 'TX_N'));
    const dead = plain(sim.solveCircuit(l, noNeutral, { powerOn: true, txCh1: true, txCh2: true, txCh3: true }, {}));
    assert.equal(dead.coils.TX1, false);
    assert.equal(dead.loadsOn.livingLamp, false);
    assert.equal(dead.loadsOn.kitchenLamp, false);
    assert.equal(dead.loadsOn.hallLamp, false);

    // ต่อครบ → แยกเปิด L2 (ห้องครัว) อย่างเดียวได้
    const base = plain(sim.solveCircuit(l, w, { powerOn: true, txCh1: false, txCh2: false, txCh3: false }, {}));
    assert.equal(base.coils.TX1, true);
    const onlyKit = plain(sim.solveCircuit(l, w, { powerOn: true, txCh1: false, txCh2: true, txCh3: false }, base.coils));
    assert.equal(onlyKit.loadsOn.livingLamp, false);
    assert.equal(onlyKit.loadsOn.kitchenLamp, true);
    assert.equal(onlyKit.loadsOn.hallLamp, false);

    sim.switchLesson('smart_tx_3gang');
    sim.appState.wiresByLesson.smart_tx_3gang = w;
    sim.appState.powerOn = true;
    sim.appState.txCh2 = true;
    const html = sim.renderAppHtml();
    assert.match(html, /SONOFF • TX Gen2/);
    assert.match(html, /MATTER • ONLINE/);
    assert.match(html, /tx-btn is-powered is-on/);
});

test('Whole-Home SONOFF/Tuya Catalog (บทที่ 10-14): MINIR4, Curtain, POWR320D, Leak Cut, Garage Gate', () => {
    // 10: MINIR4 + Wall Switch (Dry Contact)
    const l10 = plain(sim.getLessonById('sonoff_minir4_bed'));
    const m10Off = plain(sim.solveCircuit(l10, l10.solutionWires, { powerOn: true, appSwitchOn: false, wallSwitchOn: false }, {}));
    const m10Wall = plain(sim.solveCircuit(l10, l10.solutionWires, { powerOn: true, appSwitchOn: false, wallSwitchOn: true }, m10Off.coils));
    assert.equal(m10Off.loadsOn.bed1Lamp, false);
    assert.equal(m10Wall.loadsOn.bed1Lamp, true);

    // 11: Tuya Curtain Switch
    const l11 = plain(sim.getLessonById('tuya_curtain_bed2'));
    const cOpen = plain(sim.solveCircuit(l11, l11.solutionWires, { powerOn: true, curtainState: 'OPEN' }, {}));
    const cClose = plain(sim.solveCircuit(l11, l11.solutionWires, { powerOn: true, curtainState: 'CLOSE' }, {}));
    assert.equal(cOpen.loadsOn.curtainOpen, true);
    assert.equal(cOpen.loadsOn.curtainClose, false);
    assert.equal(cClose.loadsOn.curtainClose, true);

    // 12: SONOFF POWR320D (20A Power Meter)
    const l12 = plain(sim.getLessonById('sonoff_pow_bath'));
    const pOn = plain(sim.solveCircuit(l12, l12.solutionWires, { powerOn: true, appSwitchOn: true }, {}));
    assert.equal(pOn.loadsOn.bathHeater, true);
    sim.switchLesson('sonoff_pow_bath');
    sim.appState.wiresByLesson.sonoff_pow_bath = l12.solutionWires;
    sim.appState.powerOn = true;
    sim.appState.appSwitchOn = true;
    assert.match(sim.renderAppHtml(), /3,500 W/);

    // 13: Tuya Water Leak Auto-Cut
    const l13 = plain(sim.getLessonById('tuya_leak_laundry'));
    const dry = plain(sim.solveCircuit(l13, l13.solutionWires, { powerOn: true, waterLeak: false }, {}));
    const wet = plain(sim.solveCircuit(l13, l13.solutionWires, { powerOn: true, waterLeak: true }, dry.coils));
    assert.equal(dry.loadsOn.laundryPower, true);
    assert.equal(wet.loadsOn.laundryPower, false);

    // 14: SONOFF Dual Garage Lamp & Gate
    const l14 = plain(sim.getLessonById('sonoff_garage_gate'));
    const gBoth = plain(sim.solveCircuit(l14, l14.solutionWires, { powerOn: true, appSwitchOn: true, gateOpen: true }, {}));
    assert.equal(gBoth.loadsOn.garageLamp, true);
    assert.equal(gBoth.loadsOn.garageGate, true);
});
