// ==============================================================
// SmartHome_IoT_Sim - Core: BOM Cart (Bill of Materials)
// สรุปรายการอุปกรณ์ที่ใช้จริง สเปก แรงดันไฟ และราคาประมาณการ (บาท)
// ==============================================================

var BOM_CATALOG = {
    power_ac: { name: 'เมนเบรกเกอร์/แหล่งจ่ายไฟ 220VAC', spec: 'AC 220V 16A (MCB + สาย L/N)', domain: 'AC 220V', estPrice: 180, note: 'ควรมี RCCB/RCBO ป้องกันไฟดูด' },
    smart_relay: { name: 'Smart Relay Wi-Fi (Sonoff / Tuya)', spec: 'AC 220V 10A รองรับแอปมือถือ', domain: 'AC 220V', estPrice: 220, note: 'ต้องต่อทั้ง L IN และ N IN' },
    selector: { name: 'Selector Switch 3 ตำแหน่ง', spec: 'MAN / OFF / AUTO (22mm)', domain: 'AC 220V', estPrice: 120, note: 'เลือกโหมดควบคุมหน้าตู้' },
    timer: { name: 'Timer Relay (ตั้งเวลาเปิด-ปิด)', spec: '220VAC หน้าสัมผัส 15-18 (NO)', domain: 'AC 220V', estPrice: 350, note: 'ตั้งเวลาไฟทางเดิน/หน้าบ้าน' },
    temp_sensor: { name: 'Thermostat / Temp Switch', spec: '220VAC ปรับค่าอุณหภูมิได้', domain: 'AC 220V', estPrice: 260, note: 'ตัดต่อคอยล์ K1 อัตโนมัติ' },
    contactor: { name: 'Magnetic Contactor (K1)', spec: 'Coil 220VAC 20A-32A', domain: 'AC 220V', estPrice: 320, note: 'รับภาระกระแสสูงของแอร์' },
    load_lamp: { name: 'หลอดไฟ LED', spec: 'AC 220V 9W-12W + ขั้วหลอด', domain: 'AC 220V', estPrice: 85, note: 'ไฟห้องนั่งเล่น / ทางเดิน' },
    load_ac: { name: 'เครื่องปรับอากาศ (โหลดจำลอง)', spec: 'AC 220V 12,000 BTU', domain: 'AC 220V', estPrice: 0, note: 'โหลดจริงภายในบ้าน (ไม่รวมราคาซื้อ)' },
    load_fan: { name: 'พัดลมตั้งพื้น / ติดผนัง', spec: 'AC 220V 50W', domain: 'AC 220V', estPrice: 650, note: 'สั่งงานผ่าน Relay Module' },
    load_pump: { name: 'ปั๊มน้ำ / โซลินอยด์สปริงเกอร์', spec: 'AC 220V 1/2 HP + กล่อง IP65', domain: 'AC 220V', estPrice: 950, note: 'ติดตั้งแยกจากโซนเปียกน้ำ' },
    power_dc: { name: 'Switching Adapter 5V DC', spec: '5V 2A (แยกกราวด์จาก AC)', domain: 'DC 5V', estPrice: 120, note: 'ไฟเลี้ยงบอร์ดและเซนเซอร์' },
    arduino: { name: 'บอร์ด Arduino Uno R3', spec: '5V Logic (ATmega328P)', domain: 'DC 5V', estPrice: 220, note: 'พร้อมสาย USB อัปโหลดโค้ด' },
    esp32: { name: 'บอร์ด ESP32 DevKit V1', spec: 'Wi-Fi/BLE (VIN 5V, Logic 3.3V)', domain: 'DC 5V', estPrice: 190, note: 'เหมาะสำหรับงาน IoT รวมศูนย์' },
    ldr_sensor: { name: 'โมดูลเซนเซอร์แสง LDR', spec: 'DC 5V มีขา DO/AO ปรับความไวได้', domain: 'DC 5V', estPrice: 35, note: 'ตรวจจับกลางวัน/กลางคืน' },
    dht_sensor: { name: 'เซนเซอร์อุณหภูมิ/ความชื้น DHT22', spec: 'DC 3.3-5V (AM2302)', domain: 'DC 5V', estPrice: 110, note: 'แม่นยำกว่า DHT11' },
    door_sensor: { name: 'Magnetic Door Switch (Reed)', spec: 'เซนเซอร์แม่เหล็กติดประตู/หน้าต่าง', domain: 'DC 5V', estPrice: 60, note: 'ติดตั้งที่วงกบประตู' },
    gas_sensor: { name: 'โมดูลเซนเซอร์แก๊ส MQ-2', spec: 'DC 5V ตรวจจับ LPG/ควัน', domain: 'DC 5V', estPrice: 80, note: 'อุ่นฮีตเตอร์ก่อนใช้งานจริง' },
    soil_sensor: { name: 'เซนเซอร์ความชื้นในดิน', spec: 'DC 3.3-5V (Capacitive/DO)', domain: 'DC 5V', estPrice: 55, note: 'แนะนำแบบ Capacitive กันสนิม' },
    pir_sensor: { name: 'โมดูลตรวจจับคน PIR (HC-SR501)', spec: 'DC 5V ปรับระยะและหน่วงเวลาได้', domain: 'DC 5V', estPrice: 65, note: 'ติดตั้งบริเวณทางเดิน' },
    load_buzzer: { name: 'Active Buzzer 5V', spec: 'เสียงเตือนภัยต่อเนื่อง 85dB', domain: 'DC 5V', estPrice: 25, note: 'ต่อขั้ว + / - ให้ถูกฝั่ง' },
    relay_module: { name: '5V Relay Module (1-Channel)', spec: 'Coil 5V / Contact 250VAC 10A', domain: 'DC ↔ AC', estPrice: 45, note: 'แยกฝั่ง DC/AC เพื่อความปลอดภัย' },
    relay_module_2ch: { name: '5V Relay Module (2-Channel)', spec: 'Coil 5V / 2x Contact 250VAC 10A', domain: 'DC ↔ AC', estPrice: 75, note: 'แยกคุม CH1 (แอร์) และ CH2 (ไฟ)' },
    tx_switch_3g: { name: 'SONOFF TX Gen2 (3-Gang Matter)', spec: '100-240VAC 10A/gang (รวม 16A) PC+Glass', domain: 'AC 220V', estPrice: 690, note: 'ขนาด 120×74mm ต้องเดินสาย Neutral (N)' },
    minir4: { name: 'SONOFF MINIR4 (MINI Extreme)', spec: 'Wi-Fi 10A • รองรับ S1/S2 Dry Contact', domain: 'AC 220V', estPrice: 320, note: 'ซ่อนหลังสวิตช์ผนังเดิมได้' },
    wall_switch: { name: 'สวิตช์ผนังแบบกดติด-กดดับ', spec: '1-Gang Mechanical Wall Switch', domain: 'AC 220V', estPrice: 65, note: 'ต่อเข้าขั้ว S1/S2 ของ MINIR4' },
    curtain_switch: { name: 'Tuya Smart Curtain Switch', spec: 'Wi-Fi/Zigbee OPEN/STOP/CLOSE 220VAC', domain: 'AC 220V', estPrice: 550, note: 'สำหรับมอเตอร์ม่าน 3 สาย' },
    load_curtain: { name: 'มอเตอร์ม่านไฟฟ้า', spec: '220VAC Tubular Motor (OPEN/CLOSE/N)', domain: 'AC 220V', estPrice: 1450, note: 'ติดตั้งบริเวณหน้าต่างห้องนอน 2' },
    powr320d: { name: 'SONOFF POWR320D (20A)', spec: '20A Power Monitoring LCD (L&N Out)', domain: 'AC 220V', estPrice: 650, note: 'วัดกำลังไฟสดสำหรับโหลดหนัก' },
    load_heater: { name: 'เครื่องทำน้ำอุ่นห้องน้ำ (โหลดจำลอง)', spec: '220VAC 3,500W (~15.9A)', domain: 'AC 220V', estPrice: 0, note: 'ติดตั้งร่วมกับ RCBO กันดูด' },
    smart_plug: { name: 'Tuya Smart Plug 16A + Leak Sensor', spec: 'Wi-Fi/Zigbee 16A + Water Leak Probe', domain: 'AC 220V', estPrice: 490, note: 'ตั้งฉากตัดไฟอัตโนมัติเมื่อน้ำรั่ว' },
    load_washer: { name: 'เครื่องซักผ้า (โหลดจำลอง)', spec: '220VAC 10A โซนลานซักล้าง', domain: 'AC 220V', estPrice: 0, note: 'โหลดจริงภายในบ้าน' },
    smart_relay_2ch: { name: 'SONOFF Dual Smart Relay (2-CH)', spec: 'Wi-Fi 220VAC 2x Output (O1/O2)', domain: 'AC 220V', estPrice: 420, note: 'แยกคุมไฟโรงรถและประตูรั้ว' },
    load_gate: { name: 'มอเตอร์ประตูรั้วไฟฟ้า (โหลดจำลอง)', spec: '220VAC Auto Gate Motor', domain: 'AC 220V', estPrice: 0, note: 'ประตูรั้วบานคู่หน้าบ้าน' }
};

function getLessonBom(lesson) {
    if (!lesson || !lesson.components) return [];
    var byKind = {};
    var order = [];
    lesson.components.forEach(function (c) {
        var meta = BOM_CATALOG[c.kind];
        if (!meta) return;
        if (!byKind[c.kind]) {
            byKind[c.kind] = {
                id: c.kind,
                name: meta.name,
                spec: meta.spec,
                domain: meta.domain,
                qty: 0,
                estPrice: meta.estPrice,
                note: meta.note
            };
            order.push(c.kind);
        }
        byKind[c.kind].qty += 1;
    });
    return order.map(function (k) { return byKind[k]; });
}

function getTotalBom(lessonList) {
    var byId = {};
    var order = [];
    (lessonList || []).forEach(function (lesson) {
        var items = getLessonBom(lesson);
        items.forEach(function (it) {
            if (!byId[it.id]) {
                byId[it.id] = {
                    id: it.id,
                    name: it.name,
                    spec: it.spec,
                    domain: it.domain,
                    qty: 0,
                    estPrice: it.estPrice,
                    note: it.note
                };
                order.push(it.id);
            }
            byId[it.id].qty += it.qty;
        });
    });
    return order.map(function (id) { return byId[id]; });
}

function calcBomTotal(items) {
    return (items || []).reduce(function (sum, it) {
        return sum + (Number(it.estPrice) || 0) * (Number(it.qty) || 0);
    }, 0);
}

function csvEscape(val) {
    var s = String(val == null ? '' : val);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
}

function formatBomCsv(items) {
    var lines = ['รายการอุปกรณ์,สเปก,ฝั่งไฟ,จำนวน,ราคาต่อชิ้น (บาท),รวม (บาท),หมายเหตุ'];
    (items || []).forEach(function (it) {
        var sub = (Number(it.estPrice) || 0) * (Number(it.qty) || 0);
        lines.push([
            csvEscape(it.name),
            csvEscape(it.spec),
            csvEscape(it.domain),
            csvEscape(it.qty),
            csvEscape(it.estPrice),
            csvEscape(sub),
            csvEscape(it.note)
        ].join(','));
    });
    lines.push(['รวมประมาณการ', '', '', '', '', csvEscape(calcBomTotal(items)), ''].join(','));
    return lines.join('\n');
}
