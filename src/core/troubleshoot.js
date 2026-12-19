// ==============================================================
// SmartHome_IoT_Sim - Core: Troubleshooting Scenarios (Lessons 01-08)
// จำลองอาการเสียจริงในวงจร ให้ผู้เรียนตรวจวิเคราะห์จากแปลนบ้านและแผงต่อสาย
// ==============================================================

var TROUBLESHOOT_SCENARIOS = [
    {
        id: 'ts_01_lamp_neutral',
        lessonId: 'smart_lamp',
        title: 'สั่งเปิดจากแอปแล้ว แต่ไฟห้องนั่งเล่นไม่ติด',
        symptom: 'เบรกเกอร์เปิดอยู่ และ Smart Relay มีไฟเลี้ยง (RLY_LIN/RLY_NIN ครบ) แต่เมื่อกดเปิดบนแอปมือถือ หลอดไฟห้องนั่งเล่นยังดับสนิท',
        removeWire: { from: 'N', to: 'LP_N' },
        testInputs: { powerOn: true, appSwitchOn: true },
        choices: [
            'สาย Neutral (N) ที่ไปเข้าหลอดไฟหลุดหรือไม่ครบวงจร',
            'สายไฟเลี้ยง Smart Relay (L → RLY_LIN) หลุด',
            'เบรกเกอร์เมนยังไม่ถูกสับขึ้น',
            'เกิดการลัดวงจร L ชน N ทำให้เบรกเกอร์ตัด'
        ],
        correctIndex: 0,
        explanation: 'หลอดไฟได้รับไฟ L จาก RLY_LOUT แล้ว แต่ไม่มีสาย N กลับครบวงจร (N → LP_N) ทำให้กระแสไหลไม่ครบวงจรและหลอดไม่สว่าง'
    },
    {
        id: 'ts_02_timer_auto',
        lessonId: 'smart_timer',
        title: 'โหมด MAN ใช้ได้ปกติ แต่โหมด AUTO Timer ไม่ยอมเปิดไฟ',
        symptom: 'บิด Selector ไปที่ MAN กดเปิดจากแอปไฟติดปกติ แต่พอบิดไป AUTO และจำลอง Timer ครบเวลาแล้ว ไฟทางเดินยังดับอยู่',
        removeWire: { from: 'T1_18', to: 'LP_L' },
        testInputs: { powerOn: true, selectorMode: 'AUTO', timerDone: true },
        choices: [
            'สาย N ของ Smart Relay ขาด',
            'สายออกจากหน้าสัมผัส Timer T1(18) ไปยังหลอดไฟ (LP_L) ขาดหรือหลุด',
            'สวิตช์ Selector เสียที่ตำแหน่ง MAN',
            'ไฟเลี้ยงฝั่ง DC 5V ไม่พอ'
        ],
        correctIndex: 1,
        explanation: 'Timer T1 มีไฟเลี้ยง A1-A2 และนับครบเวลาแล้ว แต่สายส่งไฟจาก T1(18) → LP_L ขาด จึงจ่ายไฟออกไปที่หลอดไฟไม่ได้'
    },
    {
        id: 'ts_03_ac_mag_power',
        lessonId: 'smart_ac_mag',
        title: 'Magnetic K1 ดูดทำงานแล้ว แต่แอร์ห้องนั่งเล่นไม่ติด',
        symptom: 'บิดไปโหมด AUTO และปรับอุณหภูมิเป็น 32°C พบว่าไฟสถานะ K1 บนตู้ควบคุมติดแล้ว แต่ตัวแอร์ยังไม่พ่นลมเย็น',
        removeWire: { from: 'K1_T1', to: 'AC_L' },
        testInputs: { powerOn: true, selectorMode: 'AUTO', temperature: 32, tempThreshold: 28 },
        choices: [
            'Temp Sensor TS1 ไม่ทำงานที่อุณหภูมิ 32°C',
            'สายคอยล์ K1(A2) → N หลุด',
            'สายวงจรกำลังขาออกจาก Magnetic K1(T1) → แอร์(L) หลุด',
            'ต่อไฟบ้าน 220VAC ข้ามเข้าฝั่ง DC'
        ],
        correctIndex: 2,
        explanation: 'วงจรควบคุมทำงานครบ (คอยล์ K1 ดูดติด) แต่สายวงจรกำลังด้านออก K1(T1) → AC_L หลุด แอร์จึงไม่ได้รับไฟกำลัง 220VAC'
    },
    {
        id: 'ts_04_ldr_night',
        lessonId: 'smart_fan_auto',
        title: 'ปรับฟ้ามืดแล้ว (10 Lux) แต่ไฟทางเดินไม่ติด',
        symptom: 'ลดความสว่างลงเหลือ 10 Lux แล้ว แต่ Relay Module ไม่ดูด และไฟทางเดินยังดับอยู่',
        removeWire: { from: 'LDR_DO', to: 'MCU_D2' },
        testInputs: { powerOn: true, lux: 10 },
        choices: [
            'สายสัญญาณจาก LDR(DO) ไปยัง Arduino(D2) หลุด',
            'หลอดไฟขาดหรือไม่มีสาย N เข้าหลอด',
            'เกิดการลัดวงจร 5V ชน GND',
            'ต้องเปิดแอปมือถือร่วมด้วยในบทนี้'
        ],
        correctIndex: 0,
        explanation: 'เซนเซอร์ LDR ทำงานเมื่อมืดแล้ว แต่สายสัญญาณ DO → D2 หลุด ทำให้ Arduino ไม่ได้รับค่าและไม่สั่ง Relay Module ทำงาน'
    },
    {
        id: 'ts_05_dht_fan',
        lessonId: 'smart_dht_fan',
        title: 'ห้องร้อน 33°C แล้ว แต่พัดลมห้องนั่งเล่นไม่หมุน',
        symptom: 'ปรับอุณหภูมิเป็น 33°C (เกินเกณฑ์ 30°C) แต่สถานะ Relay Module และพัดลมยังไม่ทำงาน',
        removeWire: { from: 'MCU_D7', to: 'MOD_IN' },
        testInputs: { powerOn: true, temperature: 33, tempThreshold: 30 },
        choices: [
            'DHT22 ใช้ไฟบ้าน 220VAC แทน 5V',
            'สายสัญญาณขับรีเลย์จาก Arduino(D7) → Relay(IN) หลุด',
            'พัดลมต้องต่อผ่าน Magnetic Contactor เสมอ',
            'เกณฑ์อุณหภูมิต้องสูงกว่า 40°C'
        ],
        correctIndex: 1,
        explanation: 'Arduino ได้รับสัญญาณจาก DHT22 แล้ว แต่สายเอาต์พุต D7 → MOD_IN หลุด คอยล์ของ Relay Module จึงไม่ทำงาน'
    },
    {
        id: 'ts_06_security_gas',
        lessonId: 'smart_security',
        title: 'เปิดประตู Buzzer ดังปกติ แต่พอจำลองแก๊สรั่วกลับเงียบ',
        symptom: 'เมื่อจำลองเปิดประตูหน้าบ้าน ไซเรนดังแจ้งเตือนถูกต้อง แต่เมื่อปรับ MQ-2 เป็น 460 ppm (แก๊สรั่ว) ระบบกลับไม่แจ้งเตือน',
        removeWire: { from: 'MQ_DO', to: 'MCU_D14' },
        testInputs: { powerOn: true, doorOpen: false, gasPpm: 460 },
        choices: [
            'Active Buzzer 5V เสียหรือกลับขั้ว',
            'สายไฟเลี้ยง ESP32(VIN) หลุด',
            'สายสัญญาณจาก Gas MQ-2(DO) → ESP32(D14) หลุด',
            'Magnetic Door Switch ค้างอยู่ที่ตำแหน่งปิด'
        ],
        correctIndex: 2,
        explanation: 'เนื่องจากเปิดประตูแล้ว Buzzer ยังดังได้ แสดงว่า ESP32 และ Buzzer ปกติ ปัญหาจึงอยู่ที่แขนงเซนเซอร์แก๊ส MQ_DO → D14'
    },
    {
        id: 'ts_07_garden_pump',
        lessonId: 'smart_garden',
        title: 'ดินแห้งเหลือ 15% แล้ว แต่สปริงเกอร์สวนไม่ทำงาน',
        symptom: 'ลดความชื้นในดินเหลือ 15% พบว่าหลอด LED ของ Relay Module ติดแล้ว แต่สปริงเกอร์โซนสวนยังนิ่งอยู่',
        removeWire: { from: 'L', to: 'MOD_COM' },
        testInputs: { powerOn: true, soilMoisture: 15 },
        choices: [
            'สายไฟ AC สายมีไฟ L → Relay(COM) ยังไม่ได้ต่อหรือหลุด',
            'Soil Moisture ต้องมีค่าเกิน 80% จึงจะเปิดน้ำ',
            'ESP32 ไม่มีไฟเลี้ยง DC 5V',
            'สายสัญญาณ Soil(DO) → D34 หลุด'
        ],
        correctIndex: 0,
        explanation: 'ฝั่ง DC และคอยล์รีเลย์ทำงานถูกต้องแล้ว แต่ฝั่งหน้าสัมผัส AC ไม่มีไฟเมน L ป้อนเข้าที่ขั้ว COM จึงไม่มีไฟไปขับปั๊มน้ำ'
    },
    {
        id: 'ts_08_hub_pir',
        lessonId: 'smart_hub',
        title: 'แอร์ทำงานปกติ แต่กลางคืนมีคนเดินผ่านไฟทางเดินไม่ติด',
        symptom: 'ปรับอุณหภูมิ 31°C แอร์ CH1 ทำงานปกติ แต่พอลดแสง 10 Lux และเปิด PIR พบคน ไฟทางเดิน CH2 ยังไม่ติด',
        removeWire: { from: 'PIR_OUT', to: 'MCU_D5' },
        testInputs: { powerOn: true, temperature: 24, tempThreshold: 28, lux: 10, motionDetected: true },
        choices: [
            'สาย DHT22(DATA) → D4 หลุด',
            'สายสัญญาณ PIR(OUT) → ESP32(D5) หลุด ทำให้เงื่อนไข AND ไม่ครบ',
            'สาย N ของแอร์ (AC_N) หลุด',
            'Relay 2CH ไม่สามารถคุมไฟ 220VAC ได้'
        ],
        correctIndex: 1,
        explanation: 'CH2 ใช้ตรรกะ AND (ต้องทั้งมืด LDR และมีคนผ่าน PIR) เมื่อสาย PIR_OUT → D5 หลุด เงื่อนไขจึงไม่เป็นจริงและ CH2 ไม่ทำงาน'
    },
    {
        id: 'ts_09_tx_neutral',
        lessonId: 'smart_tx_3gang',
        title: 'สวิตช์สัมผัส TX Gen2 ไฟสถานะปุ่มดับสนิท กดเปิดไฟไม่ติดทั้ง 3 ห้อง',
        symptom: 'สับเบรกเกอร์เมนขึ้นแล้ว และสายขาออก L1/L2/L3 ต่อครบ แต่หน้าจอสัมผัส TX Gen2 ไม่มีไฟเลี้ยง กดเปิดแล้วหลอดไฟทั้ง 3 โซนไม่ติดเลย',
        removeWire: { from: 'N', to: 'TX_N' },
        testInputs: { powerOn: true, txCh1: true, txCh2: true, txCh3: true },
        choices: [
            'หลอดไฟ LED ทั้ง 3 ดวงขาดพร้อมกัน',
            'ไม่ได้ต่อสาย Neutral (N → TX_N) เข้าไฟเลี้ยงสวิตช์ TX Gen2',
            'ต้องต่อสายดิน DC 5V เพิ่มเข้ากับสวิตช์ผนัง',
            'สวิตช์รองรับได้เฉพาะหลอดไฟ 1 ดวงเท่านั้น'
        ],
        correctIndex: 1,
        explanation: 'SONOFF TX Gen2 เป็นสวิตช์อัจฉริยะแบบต้องใช้สาย Neutral (N IN) เพื่อเลี้ยงวงจรสัมผัสและโมดูล Matter หากสาย N → TX_N หลุด สวิตช์จะดับทั้งแผง'
    },
    {
        id: 'ts_10_minir4_out',
        lessonId: 'sonoff_minir4_bed',
        title: 'MINIR4 ออนไลน์ปกติ แต่กดเปิดผ่านแอปแล้วไฟห้องนอน 1 ไม่ติด',
        symptom: 'ไฟสถานะ Wi-Fi ของ MINIR4 ติดออนไลน์ปกติ แต่กดเปิดบนแอปแล้วหลอดไฟห้องนอน 1 ยังดับสนิท',
        removeWire: { from: 'MR_LOUT', to: 'B1_L' },
        testInputs: { powerOn: true, appSwitchOn: true },
        choices: [
            'ลืมต่อสาย N เข้าที่ขั้ว N IN ของ MINIR4',
            'สายไฟขาออกจาก MINIR4(L OUT) → หลอดไฟห้องนอน 1(L) หลุด',
            'ต้องต่อไฟ 220VAC เข้าขั้ว S1/S2 เพิ่ม',
            'สวิตช์ผนังเดิมพัง'
        ],
        correctIndex: 1,
        explanation: 'โมดูลมีไฟเลี้ยงแล้ว แต่สายจ่ายไฟออกจาก MR_LOUT → B1_L หลุด ทำให้ไม่มีไฟไปที่หลอดไฟห้องนอน 1'
    },
    {
        id: 'ts_11_curtain_open',
        lessonId: 'tuya_curtain_bed2',
        title: 'กดปิดม่านได้ปกติ แต่กดเปิดม่านห้องนอน 2 ไม่ขยับ',
        symptom: 'ปุ่ม CLOSE ทำงานปิดม่านได้ปกติ แต่พอกดปุ่ม OPEN มอเตอร์ม่านห้องนอน 2 นิ่งไม่ตอบสนอง',
        removeWire: { from: 'CUR_OP', to: 'M_OP' },
        testInputs: { powerOn: true, curtainState: 'OPEN' },
        choices: [
            'สาย Neutral (N) ของมอเตอร์หลุด',
            'สายไฟเลี้ยงสวิตช์ม่าน (CUR_L) ขาด',
            'สายสั่งเปิดม่าน CUR_OP → M_OP หลุดหรือไม่ครบวงจร',
            'เบรกเกอร์เมนตัดไฟ'
        ],
        correctIndex: 2,
        explanation: 'เนื่องจากสั่งปิดได้ แสดงว่าไฟเลี้ยงและสาย N ของมอเตอร์ปกติ ปัญหาอยู่ที่สายทิศทางเปิด CUR_OP → M_OP'
    },
    {
        id: 'ts_12_pow_nout',
        lessonId: 'sonoff_pow_bath',
        title: 'POWR320D เปิดออนไลน์ปกติ แต่เครื่องทำน้ำอุ่นไม่ทำงาน (0 W)',
        symptom: 'กดเปิดบนแอปแล้วสถานะขึ้น ON แต่หน้าจอวัดกำลังไฟยังแสดง 0 W และเครื่องทำน้ำอุ่นไม่ร้อน',
        removeWire: { from: 'PW_NOUT', to: 'HT_N' },
        testInputs: { powerOn: true, appSwitchOn: true },
        choices: [
            'สาย Neutral ขาออกจาก POWR320D(N OUT) → เครื่องทำน้ำอุ่น(N) หลุด',
            'สาย L IN → PW_LIN หลุด',
            'เครื่องทำน้ำอุ่นใช้ไฟ DC 5V',
            'ต้องต่อสายดินเข้า N OUT'
        ],
        correctIndex: 0,
        explanation: 'SONOFF POWR320D ต้องส่งทั้งไฟ L OUT และ N OUT ออกไปยังเครื่องทำน้ำอุ่น เมื่อสาย N OUT → HT_N หลุด กระแสไหลไม่ครบวงจร (0 W)'
    },
    {
        id: 'ts_13_leak_plug',
        lessonId: 'tuya_leak_laundry',
        title: 'พื้นแห้งสนิทปกติ แต่เครื่องซักผ้าลานซักล้างไม่มีไฟเข้า',
        symptom: 'ยังไม่ได้จำลองน้ำรั่วและเบรกเกอร์เปิดอยู่ แต่ปลั๊กอัจฉริยะไม่จ่ายไฟให้เครื่องซักผ้า',
        removeWire: { from: 'PL_LOUT', to: 'WM_L' },
        testInputs: { powerOn: true, waterLeak: false },
        choices: [
            'เซนเซอร์น้ำรั่วค้างอยู่ที่สถานะเปียก',
            'สายจ่ายไฟออกจาก Smart Plug (PL_LOUT) → เครื่องซักผ้า(L) หลุด',
            'ต้องเปิดสวิตช์ผนังห้องนั่งเล่นร่วมด้วย',
            'เครื่องซักผ้าต่อไฟข้ามฝั่ง DC'
        ],
        correctIndex: 1,
        explanation: 'เมื่อพื้นแห้ง ปลั๊กอัจฉริยะจะต่อวงจร L IN → L OUT ปกติ แต่สาย PL_LOUT → WM_L หลุด เครื่องซักผ้าจึงไม่มีไฟเข้า'
    },
    {
        id: 'ts_14_garage_gate',
        lessonId: 'sonoff_garage_gate',
        title: 'ไฟที่จอดรถเปิดผ่านแอปได้ แต่ประตูรั้วไฟฟ้าไม่เปิด',
        symptom: 'CH1 เปิดไฟโรงรถสว่างปกติ แต่เมื่อกดสั่งเปิดประตูรั้วไฟฟ้า (CH2) ประตูรั้วนิ่งไม่ขยับ',
        removeWire: { from: 'DL_O2', to: 'GT_L' },
        testInputs: { powerOn: true, appSwitchOn: true, gateOpen: true },
        choices: [
            'สายไฟเลี้ยง SONOFF Dual (DL_L/DL_N) หลุด',
            'สาย Neutral ของไฟที่จอดรถ (GL_N) หลุด',
            'สายเอาต์พุต CH2 จาก SONOFF Dual (O2) → มอเตอร์ประตูรั้ว(L) หลุด',
            'ต้องใช้ Arduino เพิ่มในการสั่งประตูรั้ว'
        ],
        correctIndex: 2,
        explanation: 'ไฟโรงรถ CH1 ยังทำงานได้แสดงว่าไฟเลี้ยง SONOFF Dual ปกติ ปัญหาอยู่ที่สายสั่งประตูรั้ว DL_O2 → GT_L'
    }
];

function getTroubleshootScenarioByLesson(lessonId) {
    for (var i = 0; i < TROUBLESHOOT_SCENARIOS.length; i++) {
        if (TROUBLESHOOT_SCENARIOS[i].lessonId === lessonId) return TROUBLESHOOT_SCENARIOS[i];
    }
    return null;
}

function buildFaultWires(lesson, scenario) {
    if (!lesson || !scenario) return [];
    var rm = scenario.removeWire;
    return (lesson.solutionWires || []).filter(function (w) {
        if (!rm) return true;
        var matchFwd = w.from === rm.from && w.to === rm.to;
        var matchRev = w.from === rm.to && w.to === rm.from;
        return !(matchFwd || matchRev);
    }).map(function (w) {
        return Object.assign({}, w);
    });
}
