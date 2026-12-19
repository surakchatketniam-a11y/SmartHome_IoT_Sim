// ==============================================================
// SmartHome_IoT_Sim - UI: Interactive Smart Home Wiring Lab App
// ==============================================================

var STORAGE_KEY = 'smart_home_iot_sim_v1';

function createEmptyWiresMap() {
    var m = {};
    for (var i = 0; i < LESSONS.length; i++) m[LESSONS[i].id] = [];
    return m;
}

var appState = {
    theme: 'dark',
    view: 'home',
    lessonId: LESSONS[0].id,
    wiresByLesson: createEmptyWiresMap(),
    passedLessons: {},
    selectedTerminal: null,
    selectedWireIndex: null,
    guideLessonId: null,
    bomOpen: false,
    bomScope: 'current',
    troubleshoot: null,
    wiringNotice: null,
    gradeResult: null,
    hintStep: 0,
    powerOn: false,
    appSwitchOn: false,
    selectorMode: 'OFF',
    timerDone: false,
    temperature: 24,
    tempThreshold: 28,
    lux: 80,
    doorOpen: false,
    gasPpm: 80,
    soilMoisture: 60,
    motionDetected: false,
    txCh1: false,
    txCh2: false,
    txCh3: false,
    wallSwitchOn: false,
    curtainState: 'STOP',
    waterLeak: false,
    gateOpen: false,
    coils: {}
};

function currentLesson() {
    return getLessonById(appState.lessonId);
}

function currentWires() {
    var id = currentLesson().id;
    if (!appState.wiresByLesson[id]) appState.wiresByLesson[id] = [];
    return appState.wiresByLesson[id];
}

function setCurrentWires(list) {
    appState.wiresByLesson[currentLesson().id] = list;
}

function wireExists(wires, a, b) {
    return (wires || []).some(function (w) {
        return (w.from === a && w.to === b) || (w.from === b && w.to === a);
    });
}

function saveState() {
    if (typeof localStorage === 'undefined') return;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            schemaVersion: 1,
            theme: appState.theme,
            view: appState.view,
            lessonId: appState.lessonId,
            wiresByLesson: appState.wiresByLesson,
            passedLessons: appState.passedLessons
        }));
    } catch (e) {}
}

function loadState() {
    if (typeof localStorage === 'undefined') return;
    try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        var d = JSON.parse(raw);
        if (!d || typeof d !== 'object') return;
        if (d.theme === 'dark' || d.theme === 'light') appState.theme = d.theme;
        if (d.view === 'home' || d.view === 'lab') appState.view = d.view;
        if (typeof d.lessonId === 'string' && getLessonById(d.lessonId).id === d.lessonId) appState.lessonId = d.lessonId;
        if (d.wiresByLesson && typeof d.wiresByLesson === 'object') appState.wiresByLesson = Object.assign(createEmptyWiresMap(), d.wiresByLesson);
        if (d.passedLessons && typeof d.passedLessons === 'object') appState.passedLessons = d.passedLessons;
    } catch (e) {}
}

function evaluateNow() {
    var lesson = currentLesson();
    var sim = solveCircuit(lesson, currentWires(), {
        powerOn: appState.powerOn,
        appSwitchOn: appState.appSwitchOn,
        selectorMode: appState.selectorMode,
        timerDone: appState.timerDone,
        temperature: appState.temperature,
        tempThreshold: lesson.tempThreshold || appState.tempThreshold,
        lux: appState.lux,
        doorOpen: appState.doorOpen,
        gasPpm: appState.gasPpm,
        soilMoisture: appState.soilMoisture,
        motionDetected: appState.motionDetected,
        txCh1: appState.txCh1,
        txCh2: appState.txCh2,
        txCh3: appState.txCh3,
        wallSwitchOn: appState.wallSwitchOn,
        curtainState: appState.curtainState,
        waterLeak: appState.waterLeak,
        gateOpen: appState.gateOpen
    }, appState.coils);
    appState.coils = sim.coils;
    return sim;
}

function switchLesson(id) {
    var lesson = getLessonById(id);
    appState.lessonId = id;
    appState.view = 'lab';
    appState.selectedTerminal = null;
    appState.selectedWireIndex = null;
    appState.troubleshoot = null;
    appState.wiringNotice = null;
    appState.gradeResult = null;
    appState.hintStep = 0;
    appState.powerOn = false;
    appState.appSwitchOn = false;
    appState.selectorMode = 'OFF';
    appState.timerDone = false;
    appState.temperature = 24;
    appState.tempThreshold = lesson.tempThreshold || 28;
    appState.lux = 80;
    appState.doorOpen = false;
    appState.gasPpm = 80;
    appState.soilMoisture = 60;
    appState.motionDetected = false;
    appState.txCh1 = false;
    appState.txCh2 = false;
    appState.txCh3 = false;
    appState.wallSwitchOn = false;
    appState.curtainState = 'STOP';
    appState.waterLeak = false;
    appState.gateOpen = false;
    appState.coils = {};
}

function renderGuideModal() {
    if (!appState.guideLessonId) return '';
    var lesson = getLessonById(appState.guideLessonId);
    var g = getLessonGuide(lesson.id);
    if (!g) return '';
    var partsHtml = g.keyParts.map(function (pt) {
        return '<div class="guide-part"><strong>' + escapeHtml(pt.name) + '</strong><p>' + escapeHtml(pt.desc) + '</p></div>';
    }).join('');
    var stepsHtml = g.stepByStep.map(function (s, i) {
        return '<li><span class="step-num mono">' + (i + 1) + '</span><span>' + escapeHtml(s) + '</span></li>';
    }).join('');
    return '<div class="modal-backdrop" data-close-guide="1" role="dialog" aria-modal="true">' +
        '<div class="modal-box">' +
            '<div class="modal-head">' +
                '<div><span class="pill level">' + escapeHtml(lesson.level) + '</span><h3>บทที่ ' + escapeHtml(lesson.number) + ': ' + escapeHtml(lesson.title) + '</h3></div>' +
                '<button type="button" class="close-btn" data-close-guide="1" aria-label="ปิด">×</button>' +
            '</div>' +
            '<div class="modal-body">' +
                '<section class="guide-sec"><h4>1. วงจรนี้คืออะไร?</h4><p>' + escapeHtml(g.overview) + '</p></section>' +
                '<section class="guide-sec is-accent"><h4>2. ทำไมต้องใช้วงจรนี้?</h4><p>' + escapeHtml(g.whyNeeded) + '</p></section>' +
                '<section class="guide-sec"><h4>3. รู้จักอุปกรณ์สำคัญ</h4><div class="parts-grid">' + partsHtml + '</div></section>' +
                '<section class="guide-sec"><h4>4. ลำดับการทำงานทีละขั้น</h4><ol class="steps-list">' + stepsHtml + '</ol></section>' +
                '<section class="guide-sec is-warn"><h4>ข้อควรระวัง / จุดที่มักต่อผิด</h4><p>' + escapeHtml(g.safetyTip) + '</p></section>' +
            '</div>' +
            '<div class="modal-foot">' +
                '<button type="button" class="btn-secondary" data-close-guide="1">ปิดหน้าต่าง</button>' +
                '<button type="button" class="btn-primary" data-open-lesson="' + escapeHtml(lesson.id) + '">เริ่มฝึกต่อสายบทนี้ →</button>' +
            '</div>' +
        '</div>' +
    '</div>';
}

function getActiveBomItems() {
    if (appState.bomScope === 'all') return getTotalBom(LESSONS);
    return getLessonBom(currentLesson());
}

function renderBomModal() {
    if (!appState.bomOpen) return '';
    var items = getActiveBomItems();
    var total = calcBomTotal(items);
    var titleText = appState.bomScope === 'all'
        ? 'รวมอุปกรณ์ทุกบทเรียน (01–08)'
        : 'บทที่ ' + escapeHtml(currentLesson().number) + ': ' + escapeHtml(currentLesson().shortTitle);
    var rows = items.map(function (it) {
        var sub = (Number(it.estPrice) || 0) * (Number(it.qty) || 0);
        return '<tr>' +
            '<td><strong>' + escapeHtml(it.name) + '</strong><span class="bom-note">' + escapeHtml(it.note) + '</span></td>' +
            '<td>' + escapeHtml(it.spec) + '</td>' +
            '<td><span class="pill">' + escapeHtml(it.domain) + '</span></td>' +
            '<td class="mono num-col">' + it.qty + '</td>' +
            '<td class="mono num-col">' + (sub > 0 ? sub.toLocaleString() : '—') + '</td>' +
        '</tr>';
    }).join('');
    return '<div class="modal-backdrop" data-close-bom="1" role="dialog" aria-modal="true">' +
        '<div class="modal-box modal-wide">' +
            '<div class="modal-head">' +
                '<div><span class="pill level">BOM CART</span><h3>รายการอุปกรณ์ที่ใช้จริง — ' + titleText + '</h3></div>' +
                '<button type="button" class="close-btn" data-close-bom="1" aria-label="ปิด">×</button>' +
            '</div>' +
            '<div class="modal-body">' +
                '<div class="bom-toolbar">' +
                    '<div class="seg-row bom-seg">' +
                        '<button type="button" class="seg-btn" data-bom-scope="current" aria-pressed="' + (appState.bomScope === 'current') + '">เฉพาะบทเรียนนี้</button>' +
                        '<button type="button" class="seg-btn" data-bom-scope="all" aria-pressed="' + (appState.bomScope === 'all') + '">รวมทุกบท (01–08)</button>' +
                    '</div>' +
                    '<div class="bom-total-chip">งบประมาณรวมโดยประมาณ: <strong class="mono">' + total.toLocaleString() + ' บาท</strong></div>' +
                '</div>' +
                '<div class="bom-table-wrap"><table class="bom-table">' +
                    '<thead><tr><th>อุปกรณ์</th><th>สเปก</th><th>ฝั่งไฟ</th><th class="num-col">จำนวน</th><th class="num-col">ราคา (บาท)</th></tr></thead>' +
                    '<tbody>' + rows + '</tbody>' +
                '</table></div>' +
            '</div>' +
            '<div class="modal-foot">' +
                '<button type="button" class="btn-secondary" data-bom-copy="1">คัดลอกรายการ</button>' +
                '<button type="button" class="btn-secondary" data-bom-csv="1">ดาวน์โหลด CSV</button>' +
                '<button type="button" class="btn-primary" data-close-bom="1">ปิดหน้าต่าง</button>' +
            '</div>' +
        '</div>' +
    '</div>';
}

function renderTroubleshootPanel(lesson) {
    if (!appState.troubleshoot) return '';
    var sc = getTroubleshootScenarioByLesson(lesson.id);
    if (!sc) return '';
    var ts = appState.troubleshoot;
    var choicesHtml = sc.choices.map(function (ch, idx) {
        var isSel = ts.selectedChoice === idx;
        var cls = 'ts-choice' + (isSel ? ' is-selected' : '');
        if (ts.checked) {
            if (idx === sc.correctIndex) cls += ' is-correct';
            else if (isSel) cls += ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-ts-choice="' + idx + '">' +
            '<span class="mono ts-idx">' + (idx + 1) + '</span><span>' + escapeHtml(ch) + '</span>' +
        '</button>';
    }).join('');
    var feedback = '';
    if (ts.checked) {
        feedback = '<div class="ts-feedback ' + (ts.isCorrect ? 'is-pass' : 'is-fail') + '">' +
            '<strong>' + (ts.isCorrect ? '✓ วินิจฉัยถูกต้อง!' : '✗ ยังไม่ตรง — คำตอบที่ถูกต้องคือข้อ ' + (sc.correctIndex + 1)) + '</strong>' +
            '<p>' + escapeHtml(sc.explanation) + '</p>' +
        '</div>';
    }
    return '<div class="ts-panel">' +
        '<div class="ts-head"><div><span class="pill ts-pill">โหมดฝึกซ่อมบำรุง</span><h4>' + escapeHtml(sc.title) + '</h4></div>' +
        '<button type="button" class="btn-secondary" data-ts-toggle="1">ออกจากโหมดฝึกซ่อม</button></div>' +
        '<p class="ts-symptom"><strong>อาการเสีย:</strong> ' + escapeHtml(sc.symptom) + '</p>' +
        '<div class="ts-choices">' + choicesHtml + '</div>' +
        '<div class="ts-actions">' +
            '<button type="button" class="btn-primary" data-ts-check="1"' + (ts.selectedChoice === null ? ' disabled' : '') + '>ตรวจคำตอบการวินิจฉัย</button>' +
        '</div>' +
        feedback +
    '</div>';
}

function renderHomeHtml() {
    var passedCount = LESSONS.filter(function (l) { return appState.passedLessons[l.id]; }).length;
    var pct = Math.round((passedCount / LESSONS.length) * 100);
    var cards = LESSONS.map(function (l) {
        var passed = Boolean(appState.passedLessons[l.id]);
        var wCount = (appState.wiresByLesson[l.id] || []).length;
        return '<article class="home-card' + (passed ? ' is-passed' : '') + '">' +
            '<div class="card-top">' +
                '<div class="card-badges">' +
                    '<span class="pill num mono">บทที่ ' + escapeHtml(l.number) + '</span>' +
                    '<span class="pill level">' + escapeHtml(l.level) + '</span>' +
                    '<span class="pill platform">' + escapeHtml(l.platform) + '</span>' +
                '</div>' +
                '<span class="status-tag' + (passed ? ' is-pass' : (wCount > 0 ? ' is-wip' : '')) + '">' +
                    (passed ? '✓ ผ่านแล้ว' : (wCount > 0 ? 'ต่อไว้ ' + wCount + ' เส้น' : 'พร้อมฝึก')) +
                '</span>' +
            '</div>' +
            '<h3>' + escapeHtml(l.title) + '</h3>' +
            '<p>' + escapeHtml(l.description) + '</p>' +
            '<div class="card-foot">' +
                '<button type="button" class="btn-secondary" data-open-guide="' + escapeHtml(l.id) + '">อ่านความรู้พื้นฐาน</button>' +
                '<button type="button" class="btn-primary" data-open-lesson="' + escapeHtml(l.id) + '">เข้าห้องฝึก + แปลนบ้าน →</button>' +
            '</div>' +
        '</article>';
    }).join('');

    return '<header class="top-bar">' +
        '<div class="hero-grid">' +
            '<div>' +
                '<span class="eyebrow">SMART HOME &amp; IOT WIRING LAB</span>' +
                '<h1>ชุดฝึกต่อวงจร IoT ระบบ Smart Home พร้อมแปลนบ้านเสมือนจริง</h1>' +
                '<p class="subtitle">ไล่ระดับจาก Smart Relay 220VAC (Sonoff/Tuya + Timer + Temp + Magnetic + Selector) สู่ Arduino Uno และ ESP32</p>' +
            '</div>' +
            '<div class="hero-side">' +
                '<div class="hero-btns">' +
                    '<button type="button" class="btn-secondary" data-open-bom="all">รายการอุปกรณ์ (BOM)</button>' +
                    '<button type="button" class="btn-secondary" data-toggle-theme="1">' + (appState.theme === 'dark' ? 'โหมดสว่าง (Light)' : 'โหมดมืด (Dark)') + '</button>' +
                '</div>' +
                '<div class="progress-box">' +
                    '<div class="progress-head"><span>ความก้าวหน้า</span><strong class="mono">' + passedCount + ' / ' + LESSONS.length + ' (' + pct + '%)</strong></div>' +
                    '<progress max="100" value="' + pct + '"></progress>' +
                '</div>' +
            '</div>' +
        '</div>' +
    '</header>' +
    '<main class="home-main">' +
        '<div class="home-grid">' + cards + '</div>' +
    '</main>';
}

function renderLabHtml() {
    var lesson = currentLesson();
    var wires = currentWires();
    var sim = evaluateNow();
    var controls = lesson.controls || {};
    var idx = LESSONS.findIndex(function (l) { return l.id === lesson.id; });
    var prev = idx > 0 ? LESSONS[idx - 1] : null;
    var next = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;

    var selectOpts = LESSONS.map(function (l) {
        return '<option value="' + escapeHtml(l.id) + '"' + (l.id === lesson.id ? ' selected' : '') + '>' +
            escapeHtml((appState.passedLessons[l.id] ? '✓ ' : '') + l.number + '. ' + l.shortTitle + ' (' + l.level + ')') +
        '</option>';
    }).join('');

    var noticeHtml = appState.wiringNotice
        ? '<div class="notice is-' + escapeHtml(appState.wiringNotice.type) + '" role="alert"><span>' + escapeHtml(appState.wiringNotice.text) + '</span>' +
          '<button type="button" class="close-btn" data-dismiss-notice="1" aria-label="ปิด">×</button></div>'
        : '';

    var appRoomLabel = lesson.floorRoom === 'hall' ? 'โถงทางเดิน / หน้าบ้าน' : (lesson.floorRoom === 'garden' ? 'สวนรอบบ้าน' : 'ห้องนั่งเล่น');
    var appOnline = Boolean(appState.powerOn && !sim.hasDanger);
    var appHtml = controls.appSwitch
        ? '<div class="phone-device">' +
            '<div class="phone-bezel">' +
                '<div class="phone-statusbar">' +
                    '<span class="mono">19:10</span>' +
                    '<span class="phone-notch" aria-hidden="true"></span>' +
                    '<span class="phone-sys"><i class="ph-wifi' + (appOnline ? ' is-on' : '') + '"></i><i class="ph-bat"></i></span>' +
                '</div>' +
                '<div class="phone-screen">' +
                    '<div class="ph-app-head">' +
                        '<div><strong>SmartHome</strong><span>' + escapeHtml(appRoomLabel) + '</span></div>' +
                        '<span class="ph-conn' + (appOnline ? ' is-on' : '') + '">' + (appOnline ? 'Wi-Fi Online' : 'Offline') + '</span>' +
                    '</div>' +
                    '<div class="ph-center">' +
                        '<button type="button" class="ph-power-btn' + (appState.appSwitchOn && appOnline ? ' is-on' : '') + '" data-ctrl="app"' + (!appState.powerOn ? ' disabled' : '') + ' aria-pressed="' + Boolean(appState.appSwitchOn) + '" aria-label="เปิดปิดอุปกรณ์ผ่านแอป">' +
                            '<svg viewBox="0 0 24 24" class="ph-power-ico" aria-hidden="true"><path d="M12 3v9M7.05 6.05a7 7 0 1 0 9.9 0"/></svg>' +
                        '</button>' +
                        '<div class="ph-state-text">' + (!appState.powerOn ? 'ไม่มีไฟเลี้ยง (Offline)' : (appState.appSwitchOn ? 'กำลังเปิด (ON)' : 'ปิดอยู่ (OFF)')) + '</div>' +
                    '</div>' +
                    '<div class="ph-device-tile' + (appState.appSwitchOn && appOnline ? ' is-on' : '') + '">' +
                        '<div><strong>' + escapeHtml(lesson.shortTitle) + '</strong><span>' + escapeHtml(lesson.platform) + '</span></div>' +
                        '<span class="ph-pill mono">' + (appState.appSwitchOn && appOnline ? 'ON' : 'OFF') + '</span>' +
                    '</div>' +
                '</div>' +
            '</div>' +
          '</div>'
        : '';

    var selMode = appState.selectorMode || 'OFF';
    var selAngle = selMode === 'MAN' ? -45 : (selMode === 'AUTO' ? 45 : 0);
    var selDesc = selMode === 'MAN' ? 'สั่งเปิด-ปิดเองผ่านแอป (MAN)' : (selMode === 'AUTO' ? 'ทำงานอัตโนมัติตามเซนเซอร์/Timer (AUTO)' : 'ตัดวงจรควบคุม (OFF)');
    var selectorHtml = controls.selector
        ? '<div class="sel-panel mode-' + escapeHtml(selMode.toLowerCase()) + '">' +
            '<div class="sel-plate">' +
                '<div class="sel-marks" aria-hidden="true">' +
                    '<span class="mk-man' + (selMode === 'MAN' ? ' is-active' : '') + '">MAN</span>' +
                    '<span class="mk-off' + (selMode === 'OFF' ? ' is-active' : '') + '">OFF</span>' +
                    '<span class="mk-auto' + (selMode === 'AUTO' ? ' is-active' : '') + '">AUTO</span>' +
                '</div>' +
                '<div class="sel-bezel" role="group" aria-label="สวิตช์เลือกโหมด SE">' +
                    '<div class="sel-knob" style="transform: rotate(' + selAngle + 'deg)">' +
                        '<span class="sel-bar"><i class="sel-tip"></i></span>' +
                    '</div>' +
                '</div>' +
                '<span class="sel-tag mono">SE • 3-POS</span>' +
            '</div>' +
            '<div class="sel-info">' +
                '<div class="sel-status-badge mono">SE: ' + escapeHtml(selMode) + '</div>' +
                '<strong>สวิตช์เลือกโหมด (Selector)</strong>' +
                '<span class="sel-desc">' + escapeHtml(selDesc) + '</span>' +
                '<div class="seg-row sel-seg">' + ['MAN', 'OFF', 'AUTO'].map(function (m) {
                    return '<button type="button" class="seg-btn" data-selector="' + m + '" aria-pressed="' + (selMode === m) + '">' + m + '</button>';
                }).join('') + '</div>' +
            '</div>' +
          '</div>'
        : '';

    var timerHtml = controls.timer
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>Timer T1 (จำลองนับเวลา)</span><span class="mono">' + (appState.timerDone ? 'ครบเวลา (ON)' : 'กำลังรอ') + '</span></div>' +
            '<button type="button" class="btn-secondary full-btn" data-ctrl="timer"' + (!appState.powerOn ? ' disabled' : '') + '>' +
                (appState.timerDone ? 'รีเซ็ต Timer เป็นกำลังนับ' : 'จำลอง Timer ครบเวลา (เปิดไฟ)') +
            '</button>' +
          '</div>'
        : '';

    var tempHtml = controls.tempSensor
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>Temp Sensor (ตั้ง ≥ ' + (lesson.tempThreshold || appState.tempThreshold) + '°C)</span><strong class="mono">' + appState.temperature + '°C</strong></div>' +
            '<input type="range" min="18" max="38" step="1" value="' + appState.temperature + '" data-temp-slider="1">' +
          '</div>'
        : '';

    var ldrHtml = controls.ldrSensor
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>LDR Sensor (≤ 30 Lux = มืด)</span><strong class="mono">' + appState.lux + ' Lux</strong></div>' +
            '<input type="range" min="0" max="100" step="5" value="' + appState.lux + '" data-lux-slider="1">' +
          '</div>'
        : '';

    var doorHtml = controls.doorSensor
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>Magnetic Door Switch</span><strong class="mono">' + (appState.doorOpen ? 'OPEN' : 'CLOSED') + '</strong></div>' +
            '<button type="button" class="phone-toggle' + (appState.doorOpen ? ' is-alarm' : '') + '" data-ctrl="door">' +
                (appState.doorOpen ? 'ประตูเปิดอยู่! (กดเพื่อปิดประตู)' : 'ประตูปิดปกติ (กดจำลองงัดเปิดประตู)') +
            '</button>' +
          '</div>'
        : '';

    var gasHtml = controls.gasSensor
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>Gas Sensor MQ-2 (≥ 300 ppm = รั่ว)</span><strong class="mono">' + appState.gasPpm + ' ppm</strong></div>' +
            '<input type="range" min="0" max="600" step="20" value="' + appState.gasPpm + '" data-gas-slider="1">' +
          '</div>'
        : '';

    var alertAppHtml = (controls.doorSensor || controls.gasSensor)
        ? '<div class="sub-box phone-box' + (sim.loadsOn && sim.loadsOn.alarmBuzzer ? ' is-alarm' : '') + '">' +
            '<div class="phone-head"><span>แจ้งเตือนแอป Smart Home</span><span class="mono">' + (sim.loadsOn && sim.loadsOn.alarmBuzzer ? 'ALERT!' : 'OK') + '</span></div>' +
            '<div class="alert-status">' + (sim.loadsOn && sim.loadsOn.alarmBuzzer
                ? ('แจ้งเตือนฉุกเฉิน: ' + (appState.doorOpen && appState.gasPpm >= 300 ? 'ประตูถูกเปิดและพบแก๊สรั่ว!' : (appState.doorOpen ? 'ประตูหน้าบ้านถูกเปิด!' : 'ตรวจพบแก๊สรั่ว ≥ 300 ppm!')))
                : 'ระบบปกติ ไม่พบเหตุผิดปกติ') + '</div>' +
          '</div>'
        : '';

    var soilHtml = controls.soilSensor
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>Soil Moisture (≤ 35% = ดินแห้ง)</span><strong class="mono">' + appState.soilMoisture + '%</strong></div>' +
            '<input type="range" min="0" max="100" step="5" value="' + appState.soilMoisture + '" data-soil-slider="1">' +
          '</div>'
        : '';

    var pirHtml = controls.pirSensor
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>PIR Motion Sensor</span><strong class="mono">' + (appState.motionDetected ? 'DETECTED' : 'IDLE') + '</strong></div>' +
            '<button type="button" class="phone-toggle' + (appState.motionDetected ? ' is-on' : '') + '" data-ctrl="pir">' +
                (appState.motionDetected ? 'พบคนเดินผ่าน (กดเพื่อหยุด)' : 'ไม่มีความเคลื่อนไหว (กดจำลองคนเดินผ่าน)') +
            '</button>' +
          '</div>'
        : '';

    var gradeHtml = '';
    if (appState.gradeResult) {
        var g = appState.gradeResult;
        gradeHtml = '<div class="grade-box ' + (g.allPassed ? 'is-pass' : 'is-fail') + '">' +
            '<h4>' + (g.allPassed ? '✓ ผ่านครบทุกเงื่อนไข! ระบบ Smart Home ทำงานถูกต้อง' : 'ผลการตรวจ (ยังมีจุดต้องแก้ไข)') + '</h4>' +
            '<ul>' + g.checks.map(function (c) {
                return '<li class="' + (c.pass ? 'pass' : 'fail') + '"><strong>' + (c.pass ? '[ผ่าน] ' : '[แก้] ') + escapeHtml(c.label) + '</strong><span>' + escapeHtml(c.detail) + '</span></li>';
            }).join('') + '</ul>' +
        '</div>';
    }

    var hintText = appState.hintStep > 0
        ? lesson.hints[Math.min(appState.hintStep - 1, lesson.hints.length - 1)]
        : 'คลิกขั้วต้นทาง → ปลายทางเพื่อเดินสาย หรือกด "ขอคำใบ้" เพื่อดูทีละขั้นตอน';

    var mcbHtml = '<div class="mcb-panel' + (appState.powerOn ? ' is-on' : '') + (sim.hasDanger ? ' is-trip' : '') + '">' +
        '<button type="button" class="mcb-unit" data-toggle-power="1" aria-pressed="' + Boolean(appState.powerOn) + '" aria-label="สวิตช์เบรกเกอร์เมน 220VAC">' +
            '<span class="mcb-lugs" aria-hidden="true"><i></i><i></i></span>' +
            '<span class="mcb-body">' +
                '<span class="mcb-brand">MAIN MCB</span>' +
                '<span class="mcb-spec mono">C16 • 230V~</span>' +
                '<span class="mcb-win mono">' + (sim.hasDanger ? 'TRIP' : (appState.powerOn ? 'I · ON' : 'O · OFF')) + '</span>' +
                '<span class="mcb-slot" aria-hidden="true"><span class="mcb-lever"></span></span>' +
            '</span>' +
            '<span class="mcb-lugs" aria-hidden="true"><i></i><i></i></span>' +
        '</button>' +
        '<div class="mcb-info">' +
            '<div class="mcb-status-badge">' + (sim.hasDanger ? 'ตัดไฟฉุกเฉิน!' : (appState.powerOn ? 'กำลังจ่ายไฟทดสอบ' : 'ตัดไฟปลอดภัย')) + '</div>' +
            '<strong>' + (appState.powerOn ? 'เบรกเกอร์เมนเปิดอยู่ (I)' : 'เบรกเกอร์เมนปิดอยู่ (O)') + '</strong>' +
            '<span>' + (appState.powerOn ? 'คลิกก้านเพื่อสับลงก่อนแก้สาย' : 'คลิกก้านเพื่อสับขึ้นจ่ายไฟทดสอบ') + '</span>' +
        '</div>' +
    '</div>';

    var txPowered = Boolean(appState.powerOn && !sim.hasDanger && sim.coils && sim.coils.TX1);
    var tx3Html = controls.tx3Gang
        ? '<div class="tx-panel">' +
            '<div class="tx-glass" role="group" aria-label="สวิตช์สัมผัส SONOFF TX Gen2 3 ปุ่ม">' +
                '<span class="tx-brand">SONOFF • TX Gen2</span>' +
                [
                    { key: 'tx1', ch: 'L1', room: 'ห้องนั่งเล่น', on: appState.txCh1 },
                    { key: 'tx2', ch: 'L2', room: 'ห้องครัว/ทานอาหาร', on: appState.txCh2 },
                    { key: 'tx3', ch: 'L3', room: 'ระเบียงหน้าบ้าน', on: appState.txCh3 }
                ].map(function (b) {
                    var lit = Boolean(txPowered && b.on);
                    return '<button type="button" class="tx-btn' + (txPowered ? ' is-powered' : '') + (lit ? ' is-on' : '') + '" data-ctrl="' + b.key + '" aria-pressed="' + Boolean(b.on) + '">' +
                        '<span class="tx-ring"><i class="tx-led"></i></span>' +
                        '<span class="tx-btn-meta"><strong>' + b.ch + '</strong><span>' + b.room + '</span></span>' +
                    '</button>';
                }).join('') +
                '<span class="tx-foot mono">' + (txPowered ? 'MATTER • ONLINE' : 'NO POWER (L/N)') + '</span>' +
            '</div>' +
          '</div>'
        : '';

    var wallSwHtml = controls.wallSwitch
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>สวิตช์ผนังเดิม (S1/S2)</span><strong class="mono">' + (appState.wallSwitchOn ? 'ON' : 'OFF') + '</strong></div>' +
            '<button type="button" class="phone-toggle' + (appState.wallSwitchOn ? ' is-on' : '') + '" data-ctrl="wall"' + (!appState.powerOn ? ' disabled' : '') + '>' +
                (appState.wallSwitchOn ? 'กดเปิดอยู่ (กดเพื่อปิด)' : 'ปิดอยู่ (กดเปิดหน้าห้องนอน 1)') +
            '</button>' +
          '</div>'
        : '';

    var curtainHtml = controls.curtainCtrl
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>Tuya Curtain Switch (ม่านห้องนอน 2)</span><strong class="mono">' + escapeHtml(appState.curtainState) + '</strong></div>' +
            '<div class="seg-row">' + ['OPEN', 'STOP', 'CLOSE'].map(function (st) {
                return '<button type="button" class="seg-btn" data-curtain="' + st + '" aria-pressed="' + (appState.curtainState === st) + '"' + (!appState.powerOn ? ' disabled' : '') + '>' + (st === 'OPEN' ? 'เปิดม่าน' : (st === 'CLOSE' ? 'ปิดม่าน' : 'หยุด')) + '</button>';
            }).join('') + '</div>' +
          '</div>'
        : '';

    var meterOn = Boolean(sim.loadsOn && sim.loadsOn.bathHeater);
    var meterHtml = controls.powerMeter
        ? '<div class="sub-box phone-box">' +
            '<div class="phone-head"><span>LCD POWR320D (20A)</span><span class="mono">' + (meterOn ? 'ACTIVE' : 'IDLE') + '</span></div>' +
            '<div class="meter-readout mono">' + (appState.powerOn ? ('220 V  •  ' + (meterOn ? '3,500 W  •  15.9 A' : '0 W  •  0.0 A')) : 'OFFLINE') + '</div>' +
          '</div>'
        : '';

    var leakHtml = controls.waterLeakSensor
        ? '<div class="sub-box' + (appState.waterLeak ? ' phone-box is-alarm' : '') + '">' +
            '<div class="sub-head"><span>Tuya Water Leak Sensor</span><strong class="mono">' + (appState.waterLeak ? 'LEAK!' : 'DRY') + '</strong></div>' +
            '<button type="button" class="phone-toggle' + (appState.waterLeak ? ' is-alarm' : '') + '" data-ctrl="leak">' +
                (appState.waterLeak ? 'พบน้ำรั่ว! ตัดไฟแล้ว (กดรีเซ็ตแห้ง)' : 'พื้นแห้งปกติ (กดจำลองน้ำรั่ว)') +
            '</button>' +
          '</div>'
        : '';

    var gateHtml = controls.gateCtrl
        ? '<div class="sub-box">' +
            '<div class="sub-head"><span>ประตูรั้วไฟฟ้าหน้าบ้าน (CH2)</span><strong class="mono">' + (appState.gateOpen ? 'OPEN' : 'CLOSED') + '</strong></div>' +
            '<button type="button" class="phone-toggle' + (appState.gateOpen ? ' is-on' : '') + '" data-ctrl="gate"' + (!appState.powerOn ? ' disabled' : '') + '>' +
                (appState.gateOpen ? 'กำลังสั่งเปิดประตูรั้ว (กดเพื่อปิด)' : 'ประตูปิดอยู่ (กดสั่งเปิดประตูรั้ว)') +
            '</button>' +
          '</div>'
        : '';

    var auxSensorsHtml = timerHtml + tempHtml + ldrHtml + pirHtml + doorHtml + gasHtml + alertAppHtml + soilHtml + wallSwHtml + curtainHtml + meterHtml + leakHtml + gateHtml;
    var sideWidgetHtml = appHtml || tx3Html;
    var consoleHtml = sideWidgetHtml
        ? '<div class="ctrl-console has-phone">' +
            '<div class="ctrl-col-hw">' + mcbHtml + selectorHtml + '</div>' +
            '<div class="ctrl-col-phone">' + sideWidgetHtml + '</div>' +
          '</div>' +
          (auxSensorsHtml ? '<div class="sensors-grid">' + auxSensorsHtml + '</div>' : '')
        : '<div class="ctrl-console">' +
            mcbHtml + selectorHtml +
            (auxSensorsHtml ? '<div class="sensors-grid">' + auxSensorsHtml + '</div>' : '') +
          '</div>';

    return '<header class="top-bar lab-bar">' +
        '<div class="lab-head-row">' +
            '<div class="lab-title-group">' +
                '<button type="button" class="btn-secondary" data-go-home="1">← หน้าแรก</button>' +
                '<div><h1>บทที่ ' + escapeHtml(lesson.number) + ': ' + escapeHtml(lesson.shortTitle) + '</h1><p class="subtitle">' + escapeHtml(lesson.platform) + '</p></div>' +
            '</div>' +
            '<div class="lab-nav-group">' +
                '<button type="button" class="btn-secondary" data-open-lesson="' + escapeHtml(prev ? prev.id : '') + '"' + (!prev ? ' disabled' : '') + '>←</button>' +
                '<select class="lesson-select" data-lesson-select="1">' + selectOpts + '</select>' +
                '<button type="button" class="btn-secondary" data-open-lesson="' + escapeHtml(next ? next.id : '') + '"' + (!next ? ' disabled' : '') + '>→</button>' +
                '<button type="button" class="btn-secondary" data-open-guide="' + escapeHtml(lesson.id) + '">ความรู้พื้นฐาน</button>' +
                '<button type="button" class="btn-secondary" data-open-bom="current">BOM</button>' +
                '<button type="button" class="btn-secondary" data-toggle-theme="1">' + (appState.theme === 'dark' ? 'สว่าง' : 'มืด') + '</button>' +
            '</div>' +
        '</div>' +
    '</header>' +
    '<main class="lab-grid">' +
        '<section class="lab-left">' +
            '<div class="card">' +
                '<div class="card-title-row"><h2>แปลนบ้าน (ภาพตัดมองจากข้างบน)</h2>' +
                '<span class="live-chip' + (sim.hasDanger ? ' is-danger' : (appState.powerOn ? ' is-on' : '')) + '">' +
                    (sim.hasDanger ? 'อันตราย!' : (appState.powerOn ? 'กำลังจ่ายไฟทดสอบ' : 'ปิดเบรกเกอร์')) +
                '</span></div>' +
                renderFloorPlanSvg(lesson, sim, appState) +
            '</div>' +
            '<div class="card">' +
                '<h2>ควบคุม &amp; จำลองเซนเซอร์</h2>' +
                consoleHtml +
            '</div>' +
        '</section>' +
        '<section class="lab-right">' +
            '<div class="card">' +
                '<div class="card-title-row">' +
                    '<h2>แผงฝึกต่อสาย (' + wires.length + ' เส้น' + (appState.selectedTerminal ? ' · กำลังต่อจาก ' + escapeHtml(appState.selectedTerminal) : '') + ')</h2>' +
                    '<div class="wire-actions">' +
                        (appState.selectedWireIndex !== null ? '<button type="button" class="btn-danger" data-action="delete-wire">ลบสายที่เลือก</button>' : '') +
                        '<button type="button" class="btn-primary" data-action="grade">ตรวจวงจรอัตโนมัติ</button>' +
                        '<button type="button" class="btn-secondary' + (appState.troubleshoot ? ' is-ts-active' : '') + '" data-ts-toggle="1">' + (appState.troubleshoot ? 'ปิดโหมดซ่อม' : 'โหมดฝึกซ่อม') + '</button>' +
                        '<button type="button" class="btn-secondary" data-action="hint">คำใบ้ (' + appState.hintStep + '/' + lesson.hints.length + ')</button>' +
                        '<button type="button" class="btn-secondary" data-action="autowire">เฉลยสาย</button>' +
                        '<button type="button" class="btn-secondary" data-action="clear">ล้างสาย</button>' +
                    '</div>' +
                '</div>' +
                noticeHtml +
                renderTroubleshootPanel(lesson) +
                '<div class="wb-wrap">' + renderWorkbenchSvg(lesson, wires, sim, appState) + '</div>' +
                '<div class="legend-row">' +
                    '<span><i class="sw sw-ac-live"></i>AC 220V (L)</span>' +
                    '<span><i class="sw sw-ac-n"></i>AC Neutral (N)</span>' +
                    '<span><i class="sw sw-dc-vcc"></i>DC 5V</span>' +
                    '<span><i class="sw sw-dc-gnd"></i>DC GND</span>' +
                    '<span><i class="sw sw-sig"></i>Signal</span>' +
                '</div>' +
                '<div class="hint-box"><strong>คำแนะนำ:</strong> ' + escapeHtml(hintText) + '</div>' +
                gradeHtml +
            '</div>' +
        '</section>' +
    '</main>';
}

function renderAppHtml() {
    var inner = appState.view === 'home' ? renderHomeHtml() : renderLabHtml();
    return '<div class="shell" data-theme="' + escapeHtml(appState.theme) + '">' + inner + renderGuideModal() + renderBomModal() + '</div>';
}

function renderApp() {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-theme', appState.theme);
    saveState();
    var root = document.getElementById('app');
    if (root) root.innerHTML = renderAppHtml();
}

function handleTerminalClick(termId) {
    appState.selectedWireIndex = null;
    if (!appState.selectedTerminal) {
        appState.selectedTerminal = termId;
        renderApp();
        return;
    }
    if (appState.selectedTerminal === termId) {
        appState.selectedTerminal = null;
        appState.wiringNotice = { type: 'info', text: 'ยกเลิกการเลือกขั้ว ' + termId + ' (ต่อขั้วเข้าตัวเองไม่ได้)' };
        renderApp();
        return;
    }
    var lesson = currentLesson();
    var wires = currentWires().slice();
    if (!wireExists(wires, appState.selectedTerminal, termId)) {
        var tA = findTerminal(lesson, appState.selectedTerminal);
        var tB = findTerminal(lesson, termId);
        wires.push({ from: appState.selectedTerminal, to: termId, kind: inferWireKind(tA, tB) });
        setCurrentWires(wires);
        appState.wiringNotice = null;
        appState.gradeResult = null;
    } else {
        appState.wiringNotice = { type: 'warn', text: 'มีสายเชื่อม ' + appState.selectedTerminal + ' ↔ ' + termId + ' อยู่แล้ว' };
    }
    appState.selectedTerminal = null;
    renderApp();
}

function onClick(ev) {
    var target = ev.target;
    if (!target || !target.closest) return;

    var term = target.closest('[data-term]');
    if (term) { handleTerminalClick(term.getAttribute('data-term')); return; }

    var wireG = target.closest('[data-select-wire]');
    if (wireG) {
        appState.selectedWireIndex = Number(wireG.getAttribute('data-select-wire'));
        appState.selectedTerminal = null;
        renderApp();
        return;
    }

    if (target.closest('[data-clear-sel]')) {
        appState.selectedTerminal = null;
        appState.selectedWireIndex = null;
        renderApp();
        return;
    }

    if (target.closest('[data-toggle-theme]')) {
        appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
        renderApp();
        return;
    }

    if (target.closest('[data-go-home]')) {
        appState.view = 'home';
        appState.powerOn = false;
        appState.coils = {};
        renderApp();
        return;
    }

    var guideBtn = target.closest('[data-open-guide]');
    if (guideBtn) {
        appState.guideLessonId = guideBtn.getAttribute('data-open-guide');
        renderApp();
        return;
    }

    var openBtn = target.closest('[data-open-lesson]');
    if (openBtn && openBtn.getAttribute('data-open-lesson')) {
        appState.guideLessonId = null;
        switchLesson(openBtn.getAttribute('data-open-lesson'));
        renderApp();
        return;
    }

    if (target.matches('[data-close-guide]') || target.closest('.close-btn[data-close-guide]') || target.closest('.modal-foot [data-close-guide]')) {
        appState.guideLessonId = null;
        renderApp();
        return;
    }

    var bomBtn = target.closest('[data-open-bom]');
    if (bomBtn) {
        appState.bomScope = bomBtn.getAttribute('data-open-bom') === 'all' ? 'all' : 'current';
        appState.bomOpen = true;
        renderApp();
        return;
    }

    if (target.matches('[data-close-bom]') || target.closest('.close-btn[data-close-bom]') || target.closest('.modal-foot [data-close-bom]')) {
        appState.bomOpen = false;
        renderApp();
        return;
    }

    var bomScopeBtn = target.closest('[data-bom-scope]');
    if (bomScopeBtn) {
        appState.bomScope = bomScopeBtn.getAttribute('data-bom-scope') === 'all' ? 'all' : 'current';
        renderApp();
        return;
    }

    if (target.closest('[data-bom-copy]')) {
        var bItems = getActiveBomItems();
        var text = bItems.map(function (it) {
            return '- ' + it.name + ' (' + it.spec + ') x' + it.qty + ' [' + it.domain + '] ~' + ((Number(it.estPrice) || 0) * it.qty) + ' บาท';
        }).join('\n') + '\nรวมประมาณการ: ' + calcBomTotal(bItems) + ' บาท';
        if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(function () {});
        }
        appState.wiringNotice = { type: 'info', text: 'คัดลอกรายการอุปกรณ์ (BOM) เรียบร้อยแล้ว' };
        appState.bomOpen = false;
        renderApp();
        return;
    }

    if (target.closest('[data-bom-csv]')) {
        if (typeof document !== 'undefined' && typeof Blob !== 'undefined' && typeof URL !== 'undefined') {
            var csv = '\uFEFF' + formatBomCsv(getActiveBomItems());
            var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            var url = URL.createObjectURL(blob);
            var link = document.createElement('a');
            link.href = url;
            link.download = 'SmartHome_IoT_BOM_' + (appState.bomScope === 'all' ? 'all' : currentLesson().number) + '.csv';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }
        return;
    }

    if (target.closest('[data-ts-toggle]')) {
        var curL = currentLesson();
        if (appState.troubleshoot) {
            setCurrentWires(appState.troubleshoot.savedWires || []);
            appState.troubleshoot = null;
            appState.powerOn = false;
            appState.coils = {};
            appState.wiringNotice = null;
        } else {
            var sc = getTroubleshootScenarioByLesson(curL.id);
            if (sc) {
                var saved = currentWires().map(function (w) { return Object.assign({}, w); });
                setCurrentWires(buildFaultWires(curL, sc));
                var ti = sc.testInputs || {};
                appState.powerOn = true;
                if (ti.appSwitchOn != null) appState.appSwitchOn = Boolean(ti.appSwitchOn);
                if (ti.selectorMode != null) appState.selectorMode = ti.selectorMode;
                if (ti.timerDone != null) appState.timerDone = Boolean(ti.timerDone);
                if (ti.temperature != null) appState.temperature = Number(ti.temperature);
                if (ti.lux != null) appState.lux = Number(ti.lux);
                if (ti.doorOpen != null) appState.doorOpen = Boolean(ti.doorOpen);
                if (ti.gasPpm != null) appState.gasPpm = Number(ti.gasPpm);
                if (ti.soilMoisture != null) appState.soilMoisture = Number(ti.soilMoisture);
                if (ti.motionDetected != null) appState.motionDetected = Boolean(ti.motionDetected);
                if (ti.txCh1 != null) appState.txCh1 = Boolean(ti.txCh1);
                if (ti.txCh2 != null) appState.txCh2 = Boolean(ti.txCh2);
                if (ti.txCh3 != null) appState.txCh3 = Boolean(ti.txCh3);
                if (ti.curtainState != null) appState.curtainState = ti.curtainState;
                if (ti.waterLeak != null) appState.waterLeak = Boolean(ti.waterLeak);
                if (ti.gateOpen != null) appState.gateOpen = Boolean(ti.gateOpen);
                appState.coils = {};
                appState.gradeResult = null;
                appState.troubleshoot = { scenarioId: sc.id, savedWires: saved, selectedChoice: null, checked: false, isCorrect: false };
            }
        }
        renderApp();
        return;
    }

    var tsChoiceBtn = target.closest('[data-ts-choice]');
    if (tsChoiceBtn && appState.troubleshoot) {
        appState.troubleshoot.selectedChoice = Number(tsChoiceBtn.getAttribute('data-ts-choice'));
        appState.troubleshoot.checked = false;
        renderApp();
        return;
    }

    if (target.closest('[data-ts-check]') && appState.troubleshoot) {
        var scCheck = getTroubleshootScenarioByLesson(currentLesson().id);
        if (scCheck && appState.troubleshoot.selectedChoice !== null) {
            appState.troubleshoot.checked = true;
            appState.troubleshoot.isCorrect = appState.troubleshoot.selectedChoice === scCheck.correctIndex;
        }
        renderApp();
        return;
    }

    if (target.closest('[data-dismiss-notice]')) {
        appState.wiringNotice = null;
        renderApp();
        return;
    }

    if (target.closest('[data-toggle-power]')) {
        if (!appState.powerOn) {
            var test = solveCircuit(currentLesson(), currentWires(), { powerOn: true, selectorMode: appState.selectorMode }, {});
            if (test.hasDanger) {
                appState.powerOn = false;
                appState.wiringNotice = {
                    type: 'danger',
                    text: test.crossDomainDanger
                        ? 'เบรกเกอร์ตัดอัตโนมัติ! อันตราย: พบการต่อไฟ 220VAC เข้าฝั่ง DC/Arduino'
                        : (test.shortCircuitAC ? 'เบรกเกอร์ตัดอัตโนมัติ! ตรวจพบการลัดวงจร L ชน N' : 'เบรกเกอร์ตัดอัตโนมัติ! ตรวจพบการลัดวงจร 5V ชน GND')
                };
                renderApp();
                return;
            }
            appState.powerOn = true;
            appState.wiringNotice = null;
        } else {
            appState.powerOn = false;
            appState.coils = {};
            appState.timerDone = false;
        }
        renderApp();
        return;
    }

    var selBtn = target.closest('[data-selector]');
    if (selBtn) {
        appState.selectorMode = selBtn.getAttribute('data-selector');
        if (appState.selectorMode !== 'AUTO') appState.timerDone = false;
        renderApp();
        return;
    }

    var curBtn = target.closest('[data-curtain]');
    if (curBtn) {
        appState.curtainState = curBtn.getAttribute('data-curtain');
        renderApp();
        return;
    }

    var ctrlBtn = target.closest('[data-ctrl]');
    if (ctrlBtn) {
        var c = ctrlBtn.getAttribute('data-ctrl');
        if (c === 'app') appState.appSwitchOn = !appState.appSwitchOn;
        if (c === 'timer') appState.timerDone = !appState.timerDone;
        if (c === 'door') appState.doorOpen = !appState.doorOpen;
        if (c === 'pir') appState.motionDetected = !appState.motionDetected;
        if (c === 'tx1') appState.txCh1 = !appState.txCh1;
        if (c === 'tx2') appState.txCh2 = !appState.txCh2;
        if (c === 'tx3') appState.txCh3 = !appState.txCh3;
        if (c === 'wall') appState.wallSwitchOn = !appState.wallSwitchOn;
        if (c === 'leak') appState.waterLeak = !appState.waterLeak;
        if (c === 'gate') appState.gateOpen = !appState.gateOpen;
        renderApp();
        return;
    }

    var actBtn = target.closest('[data-action]');
    if (actBtn) {
        var a = actBtn.getAttribute('data-action');
        var l = currentLesson();
        if (a === 'grade') {
            var res = gradeWiring(l, currentWires());
            appState.gradeResult = res;
            if (res.allPassed) appState.passedLessons[l.id] = true;
        } else if (a === 'hint') {
            appState.hintStep = Math.min(l.hints.length, appState.hintStep + 1);
        } else if (a === 'autowire') {
            setCurrentWires(l.solutionWires.map(function (w) { return Object.assign({}, w); }));
            appState.gradeResult = null;
            appState.wiringNotice = null;
        } else if (a === 'clear') {
            setCurrentWires([]);
            appState.powerOn = false;
            appState.coils = {};
            appState.gradeResult = null;
            appState.selectedTerminal = null;
            appState.selectedWireIndex = null;
        } else if (a === 'delete-wire' && appState.selectedWireIndex !== null) {
            var nw = currentWires().slice();
            nw.splice(appState.selectedWireIndex, 1);
            setCurrentWires(nw);
            appState.selectedWireIndex = null;
            appState.gradeResult = null;
        }
        renderApp();
    }
}

function onInput(ev) {
    var t = ev.target;
    if (!t) return;
    if (t.matches && t.matches('[data-temp-slider]')) {
        appState.temperature = Number(t.value) || 24;
        renderApp();
    } else if (t.matches && t.matches('[data-lux-slider]')) {
        appState.lux = Number(t.value);
        renderApp();
    } else if (t.matches && t.matches('[data-gas-slider]')) {
        appState.gasPpm = Number(t.value);
        renderApp();
    } else if (t.matches && t.matches('[data-soil-slider]')) {
        appState.soilMoisture = Number(t.value);
        renderApp();
    }
}

function onChange(ev) {
    var t = ev.target;
    if (t && t.matches && t.matches('[data-lesson-select]')) {
        switchLesson(t.value);
        renderApp();
    }
}

if (typeof document !== 'undefined') {
    loadState();
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onChange);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderApp);
    else renderApp();
}
