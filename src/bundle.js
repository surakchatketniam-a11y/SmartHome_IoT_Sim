// ==============================================================
// SmartHome_IoT_Sim - Unified Application Bundle
// Generated automatically by scripts/build.cjs - do not edit
// ==============================================================

// >>> src/core/formatters.js >>>
// ==============================================================
// SmartHome_IoT_Sim - Formatters
// ==============================================================

function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// <<< src/core/formatters.js <<<

// >>> src/core/lessons.js >>>
// ==============================================================
// SmartHome_IoT_Sim - Core: Lessons Catalog (Phase 1 & 2: Lessons 01-08)
// ไล่ระดับจาก Basic (220VAC Smart Relay) -> Intermediate (Arduino/ESP32) -> Advanced (Smart Home Hub)
// ==============================================================

var LESSONS = [
    {
        id: 'smart_lamp',
        number: '01',
        level: 'Basic',
        platform: 'Sonoff / Tuya 220VAC',
        shortTitle: 'Smart Switch หลอดไฟ',
        title: 'หลอดไฟอัจฉริยะด้วย Sonoff / Tuya Smart Relay (220VAC)',
        description: 'ฝึกต่อไฟบ้าน 220VAC (L/N) เข้าโมดูล Smart Relay แล้วจ่ายไฟต่อไปยังหลอดไฟห้องนั่งเล่น พร้อมทดสอบเปิด-ปิดจากแอปมือถือเสมือนจริง',
        floorRoom: 'living',
        controls: { appSwitch: true, selector: false, timer: false, tempSensor: false, ldrSensor: false },
        loads: [{ id: 'livingLamp', label: 'ไฟห้องนั่งเล่น', room: 'living', type: 'lamp', lTerm: 'LP_L', nTerm: 'LP_N' }],
        components: [
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'L / N Supply', x: 32, y: 26, w: 148, h: 112 },
            { id: 'RLY1', kind: 'smart_relay', label: 'Tuya Smart Relay', sub: 'Wi-Fi Switch (App)', x: 320, y: 26, w: 230, h: 112 },
            { id: 'LAMP1', kind: 'load_lamp', label: 'หลอดไฟห้องนั่งเล่น', sub: 'LED 220VAC', x: 320, y: 268, w: 230, h: 116 }
        ],
        terminals: [
            { id: 'L', comp: 'PWR', label: 'L', x: 76, y: 122, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 136, y: 122, role: 'neutral', domain: 'AC' },
            { id: 'RLY_LIN', comp: 'RLY1', label: 'L IN', x: 364, y: 122, domain: 'AC' },
            { id: 'RLY_NIN', comp: 'RLY1', label: 'N IN', x: 434, y: 122, domain: 'AC' },
            { id: 'RLY_LOUT', comp: 'RLY1', label: 'L OUT', x: 506, y: 122, domain: 'AC' },
            { id: 'LP_L', comp: 'LAMP1', label: 'L', x: 386, y: 294, domain: 'AC' },
            { id: 'LP_N', comp: 'LAMP1', label: 'N', x: 484, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_app', from: 'RLY_LIN', to: 'RLY_LOUT', type: 'app_no' }
        ],
        coils: [
            { id: 'RLY1', a1: 'RLY_LIN', a2: 'RLY_NIN', name: 'Tuya Relay Power', domain: 'AC' }
        ],
        solutionWires: [
            { from: 'L', to: 'RLY_LIN', kind: 'ac_live' },
            { from: 'N', to: 'RLY_NIN', kind: 'ac_neutral' },
            { from: 'RLY_LOUT', to: 'LP_L', kind: 'ac_live' },
            { from: 'N', to: 'LP_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (จ่ายไฟเลี้ยง Smart Relay): ต่อ L → RLY_LIN และ N → RLY_NIN',
            'ขั้นที่ 2 (ต่อไฟออกไปยังหลอดไฟ): ต่อ RLY_LOUT → หลอดไฟ (L) และ N → หลอดไฟ (N)'
        ]
    },
    {
        id: 'smart_timer',
        number: '02',
        level: 'Basic',
        platform: 'Smart Relay + Timer + Selector',
        shortTitle: 'ไฟหน้าบ้านตั้งเวลา (Timer)',
        title: 'ระบบไฟหน้าบ้าน MAN / OFF / AUTO ด้วย Selector Switch + Smart Relay + Timer',
        description: 'ฝึกต่อสวิตช์เลือกโหมด MAN/OFF/AUTO เลือกระหว่างสั่งเปิดไฟผ่านแอป (MAN) กับสั่งเปิดอัตโนมัติด้วย Timer T1 (AUTO) บนแปลนบ้านหน้าบ้าน/ทางเดิน',
        floorRoom: 'hall',
        controls: { appSwitch: true, selector: true, timer: true, tempSensor: false, ldrSensor: false },
        loads: [{ id: 'hallLamp', label: 'ไฟทางเดิน/หน้าบ้าน', room: 'hall', type: 'lamp', lTerm: 'LP_L', nTerm: 'LP_N' }],
        components: [
            { id: 'PWR', kind: 'power_ac', label: '220VAC', sub: 'Main L / N', x: 24, y: 26, w: 120, h: 112 },
            { id: 'SE', kind: 'selector', label: 'SE (MAN-OFF-AUTO)', sub: 'C / MAN / AUTO', x: 168, y: 26, w: 190, h: 112 },
            { id: 'RLY1', kind: 'smart_relay', label: 'Smart Relay (App)', sub: 'โหมด MAN', x: 384, y: 26, w: 204, h: 112 },
            { id: 'T1', kind: 'timer', label: 'Timer T1', sub: 'โหมด AUTO (15-18)', x: 614, y: 26, w: 224, h: 112 },
            { id: 'LAMP1', kind: 'load_lamp', label: 'ไฟทางเดิน/หน้าบ้าน', sub: 'LED 220VAC', x: 332, y: 268, w: 256, h: 116 }
        ],
        terminals: [
            { id: 'L', comp: 'PWR', label: 'L', x: 58, y: 122, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 112, y: 122, role: 'neutral', domain: 'AC' },
            { id: 'SE_C', comp: 'SE', label: 'C', x: 206, y: 122, domain: 'AC' },
            { id: 'SE_MAN', comp: 'SE', label: 'MAN', x: 262, y: 122, domain: 'AC' },
            { id: 'SE_AUTO', comp: 'SE', label: 'AUTO', x: 320, y: 122, domain: 'AC' },
            { id: 'RLY_LIN', comp: 'RLY1', label: 'L IN', x: 424, y: 122, domain: 'AC' },
            { id: 'RLY_NIN', comp: 'RLY1', label: 'N IN', x: 486, y: 122, domain: 'AC' },
            { id: 'RLY_LOUT', comp: 'RLY1', label: 'L OUT', x: 548, y: 122, domain: 'AC' },
            { id: 'T1_A1', comp: 'T1', label: 'A1', x: 646, y: 122, domain: 'AC' },
            { id: 'T1_A2', comp: 'T1', label: 'A2', x: 696, y: 122, domain: 'AC' },
            { id: 'T1_15', comp: 'T1', label: '15(C)', x: 752, y: 122, domain: 'AC' },
            { id: 'T1_18', comp: 'T1', label: '18(NO)', x: 806, y: 122, domain: 'AC' },
            { id: 'LP_L', comp: 'LAMP1', label: 'L', x: 408, y: 294, domain: 'AC' },
            { id: 'LP_N', comp: 'LAMP1', label: 'N', x: 512, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_se_man', from: 'SE_C', to: 'SE_MAN', type: 'selector_man' },
            { id: 'c_se_auto', from: 'SE_C', to: 'SE_AUTO', type: 'selector_auto' },
            { id: 'c_app', from: 'RLY_LIN', to: 'RLY_LOUT', type: 'app_no' },
            { id: 'c_t1', from: 'T1_15', to: 'T1_18', type: 'timer_no' }
        ],
        coils: [
            { id: 'RLY1', a1: 'RLY_LIN', a2: 'RLY_NIN', name: 'Smart Relay', domain: 'AC' },
            { id: 'T1', a1: 'T1_A1', a2: 'T1_A2', name: 'Timer T1', domain: 'AC' }
        ],
        solutionWires: [
            { from: 'L', to: 'SE_C', kind: 'ac_live' },
            { from: 'SE_MAN', to: 'RLY_LIN', kind: 'ac_live' },
            { from: 'RLY_NIN', to: 'N', kind: 'ac_neutral' },
            { from: 'RLY_LOUT', to: 'LP_L', kind: 'ac_live' },
            { from: 'SE_AUTO', to: 'T1_A1', kind: 'ac_live' },
            { from: 'SE_AUTO', to: 'T1_15', kind: 'ac_live' },
            { from: 'T1_A2', to: 'N', kind: 'ac_neutral' },
            { from: 'T1_18', to: 'LP_L', kind: 'ac_live' },
            { from: 'N', to: 'LP_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (สายเมนเข้า Selector): ต่อ L → SE(C)',
            'ขั้นที่ 2 (แขนง MAN ผ่านแอป): ต่อ SE(MAN) → RLY_LIN, RLY_NIN → N และ RLY_LOUT → หลอดไฟ (L)',
            'ขั้นที่ 3 (แขนง AUTO ผ่าน Timer T1): ต่อ SE(AUTO) → T1(A1) และ T1(15), T1(A2) → N, T1(18) → หลอดไฟ (L) และ N → หลอดไฟ (N)'
        ]
    },
    {
        id: 'smart_ac_mag',
        number: '03',
        level: 'Basic',
        platform: 'Temp Sensor + Selector + Magnetic',
        shortTitle: 'คุมแอร์อัตโนมัติ (Magnetic)',
        title: 'สั่งเปิด-ปิดแอร์ด้วย Smart Relay + Temp Sensor + Magnetic Contactor',
        description: 'ฝึกใช้ Selector Switch (MAN/OFF/AUTO) เลือกเปิดแอร์ด้วยแอป (MAN) หรือเปิดอัตโนมัติเมื่ออุณหภูมิห้องเกินค่าที่ตั้ง (AUTO) โดยขับโหลดแอร์จริงผ่าน Magnetic Contactor K1',
        floorRoom: 'living',
        controls: { appSwitch: true, selector: true, timer: false, tempSensor: true, ldrSensor: false },
        loads: [{ id: 'livingAC', label: 'แอร์ห้องนั่งเล่น (AC)', room: 'living', type: 'ac', lTerm: 'AC_L', nTerm: 'AC_N' }],
        components: [
            { id: 'PWR', kind: 'power_ac', label: '220VAC', sub: 'Main L / N', x: 24, y: 26, w: 120, h: 112 },
            { id: 'SE', kind: 'selector', label: 'SE (MAN-OFF-AUTO)', sub: 'C / MAN / AUTO', x: 168, y: 26, w: 190, h: 112 },
            { id: 'RLY1', kind: 'smart_relay', label: 'Smart Relay (App)', sub: 'โหมด MAN', x: 384, y: 26, w: 204, h: 112 },
            { id: 'TS1', kind: 'temp_sensor', label: 'Temp Sensor (TS1)', sub: 'ปิดเมื่อ ≥ ค่าที่ตั้ง', x: 614, y: 26, w: 214, h: 112 },
            { id: 'K1', kind: 'contactor', label: 'K1 (Magnetic)', sub: 'คอยล์ A1-A2 · L1-T1', x: 180, y: 268, w: 256, h: 116 },
            { id: 'AC1', kind: 'load_ac', label: 'แอร์ห้องนั่งเล่น (AC)', sub: 'High-Power Load', x: 500, y: 268, w: 248, h: 116 }
        ],
        terminals: [
            { id: 'L', comp: 'PWR', label: 'L', x: 58, y: 122, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 112, y: 122, role: 'neutral', domain: 'AC' },
            { id: 'SE_C', comp: 'SE', label: 'C', x: 206, y: 122, domain: 'AC' },
            { id: 'SE_MAN', comp: 'SE', label: 'MAN', x: 262, y: 122, domain: 'AC' },
            { id: 'SE_AUTO', comp: 'SE', label: 'AUTO', x: 320, y: 122, domain: 'AC' },
            { id: 'RLY_LIN', comp: 'RLY1', label: 'L IN', x: 424, y: 122, domain: 'AC' },
            { id: 'RLY_NIN', comp: 'RLY1', label: 'N IN', x: 486, y: 122, domain: 'AC' },
            { id: 'RLY_LOUT', comp: 'RLY1', label: 'L OUT', x: 548, y: 122, domain: 'AC' },
            { id: 'TS_1', comp: 'TS1', label: '1', x: 676, y: 122, domain: 'AC' },
            { id: 'TS_2', comp: 'TS1', label: '2', x: 766, y: 122, domain: 'AC' },
            { id: 'K1_A1', comp: 'K1', label: 'A1', x: 222, y: 294, domain: 'AC' },
            { id: 'K1_A2', comp: 'K1', label: 'A2', x: 280, y: 294, domain: 'AC' },
            { id: 'K1_L1', comp: 'K1', label: 'L1', x: 344, y: 294, domain: 'AC' },
            { id: 'K1_T1', comp: 'K1', label: 'T1', x: 400, y: 294, domain: 'AC' },
            { id: 'AC_L', comp: 'AC1', label: 'L', x: 576, y: 294, domain: 'AC' },
            { id: 'AC_N', comp: 'AC1', label: 'N', x: 676, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_se_man', from: 'SE_C', to: 'SE_MAN', type: 'selector_man' },
            { id: 'c_se_auto', from: 'SE_C', to: 'SE_AUTO', type: 'selector_auto' },
            { id: 'c_app', from: 'RLY_LIN', to: 'RLY_LOUT', type: 'app_no' },
            { id: 'c_temp', from: 'TS_1', to: 'TS_2', type: 'temp_high' },
            { id: 'c_k1', from: 'K1_L1', to: 'K1_T1', type: 'coil_no', coil: 'K1' }
        ],
        coils: [
            { id: 'RLY1', a1: 'RLY_LIN', a2: 'RLY_NIN', name: 'Smart Relay', domain: 'AC' },
            { id: 'K1', a1: 'K1_A1', a2: 'K1_A2', name: 'Magnetic K1', domain: 'AC' }
        ],
        solutionWires: [
            { from: 'L', to: 'SE_C', kind: 'ac_live' },
            { from: 'SE_MAN', to: 'RLY_LIN', kind: 'ac_live' },
            { from: 'RLY_NIN', to: 'N', kind: 'ac_neutral' },
            { from: 'RLY_LOUT', to: 'K1_A1', kind: 'ac_live' },
            { from: 'SE_AUTO', to: 'TS_1', kind: 'ac_live' },
            { from: 'TS_2', to: 'K1_A1', kind: 'ac_live' },
            { from: 'K1_A2', to: 'N', kind: 'ac_neutral' },
            { from: 'L', to: 'K1_L1', kind: 'ac_live' },
            { from: 'K1_T1', to: 'AC_L', kind: 'ac_live' },
            { from: 'N', to: 'AC_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (วงจรควบคุมคอยล์ K1): ต่อ L → SE(C), แขนง MAN: SE(MAN) → RLY_LIN / RLY_NIN → N / RLY_LOUT → K1(A1)',
            'ขั้นที่ 2 (แขนง AUTO ด้วยเซนเซอร์อุณหภูมิ): ต่อ SE(AUTO) → TS1(1), TS1(2) → K1(A1) และ K1(A2) → N',
            'ขั้นที่ 3 (วงจรกำลังแอร์ผ่าน Magnetic): ต่อ L → K1(L1), K1(T1) → แอร์(L) และ N → แอร์(N)'
        ]
    },
    {
        id: 'smart_fan_auto',
        number: '04',
        level: 'Intermediate',
        platform: 'Arduino Uno (5V) + LDR + Relay',
        shortTitle: 'ไฟอัตโนมัติ (Arduino + LDR)',
        title: 'ไฟทางเดินเปิดเองตอนมืดด้วย Arduino Uno + เซนเซอร์แสง LDR + Relay Module',
        description: 'ฝึกต่อวงจรผสม AC/DC อย่างปลอดภัย: ฝั่ง 5V (Arduino + LDR) สั่งคอยล์ Relay Module เพื่อตัดต่อไฟ 220VAC ให้หลอดไฟทางเดินบนแปลนบ้าน',
        floorRoom: 'hall',
        controls: { appSwitch: false, selector: false, timer: false, tempSensor: false, ldrSensor: true },
        loads: [{ id: 'hallLamp', label: 'ไฟทางเดิน/หน้าบ้าน', room: 'hall', type: 'lamp', lTerm: 'LP_L', nTerm: 'LP_N' }],
        components: [
            { id: 'DC5V', kind: 'power_dc', label: 'DC Supply 5V', sub: 'สำหรับ Arduino', x: 20, y: 26, w: 124, h: 112 },
            { id: 'LDR1', kind: 'ldr_sensor', label: 'LDR Sensor', sub: 'มืด → ปิด DO', x: 164, y: 26, w: 170, h: 112 },
            { id: 'MCU', kind: 'arduino', label: 'Arduino Uno', sub: '5V Logic (D2→D7)', x: 356, y: 26, w: 220, h: 112 },
            { id: 'MOD1', kind: 'relay_module', label: '5V Relay Module', sub: 'แยกฝั่ง DC / AC', x: 600, y: 26, w: 248, h: 112 },
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'แยกฝั่ง AC เท่านั้น', x: 180, y: 268, w: 184, h: 116 },
            { id: 'LAMP1', kind: 'load_lamp', label: 'ไฟทางเดิน/หน้าบ้าน', sub: 'LED 220VAC', x: 500, y: 268, w: 224, h: 116 }
        ],
        terminals: [
            { id: 'V5', comp: 'DC5V', label: '5V', x: 56, y: 122, role: 'dc_vcc', domain: 'DC' },
            { id: 'GND', comp: 'DC5V', label: 'GND', x: 112, y: 122, role: 'dc_gnd', domain: 'DC' },
            { id: 'LDR_V', comp: 'LDR1', label: 'VCC', x: 196, y: 122, domain: 'DC' },
            { id: 'LDR_G', comp: 'LDR1', label: 'GND', x: 248, y: 122, domain: 'DC' },
            { id: 'LDR_DO', comp: 'LDR1', label: 'DO', x: 300, y: 122, domain: 'DC' },
            { id: 'MCU_5V', comp: 'MCU', label: '5V', x: 388, y: 122, domain: 'DC' },
            { id: 'MCU_GND', comp: 'MCU', label: 'GND', x: 440, y: 122, domain: 'DC' },
            { id: 'MCU_D2', comp: 'MCU', label: 'D2', x: 494, y: 122, domain: 'DC' },
            { id: 'MCU_D7', comp: 'MCU', label: 'D7', x: 546, y: 122, domain: 'DC' },
            { id: 'MOD_VCC', comp: 'MOD1', label: 'VCC', x: 632, y: 122, domain: 'DC' },
            { id: 'MOD_GND', comp: 'MOD1', label: 'GND', x: 682, y: 122, domain: 'DC' },
            { id: 'MOD_IN', comp: 'MOD1', label: 'IN', x: 730, y: 122, domain: 'DC' },
            { id: 'MOD_COM', comp: 'MOD1', label: 'COM', x: 780, y: 122, domain: 'AC' },
            { id: 'MOD_NO', comp: 'MOD1', label: 'NO', x: 826, y: 122, domain: 'AC' },
            { id: 'L', comp: 'PWR', label: 'L', x: 232, y: 294, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 312, y: 294, role: 'neutral', domain: 'AC' },
            { id: 'LP_L', comp: 'LAMP1', label: 'L', x: 562, y: 294, domain: 'AC' },
            { id: 'LP_N', comp: 'LAMP1', label: 'N', x: 662, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_ldr', from: 'LDR_V', to: 'LDR_DO', type: 'ldr_dark' },
            { id: 'c_mcu_out', from: 'MCU_D2', to: 'MCU_D7', type: 'always' },
            { id: 'c_mod_ac', from: 'MOD_COM', to: 'MOD_NO', type: 'coil_no', coil: 'MOD1' }
        ],
        coils: [
            { id: 'MOD1', a1: 'MOD_IN', a2: 'MOD_GND', name: 'Relay Module 5V', domain: 'DC' }
        ],
        solutionWires: [
            { from: 'V5', to: 'LDR_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'LDR_G', kind: 'dc_gnd' },
            { from: 'V5', to: 'MCU_5V', kind: 'dc_vcc' },
            { from: 'GND', to: 'MCU_GND', kind: 'dc_gnd' },
            { from: 'LDR_DO', to: 'MCU_D2', kind: 'signal' },
            { from: 'V5', to: 'MOD_VCC', kind: 'dc_vcc' },
            { from: 'GND', to: 'MOD_GND', kind: 'dc_gnd' },
            { from: 'MCU_D7', to: 'MOD_IN', kind: 'signal' },
            { from: 'L', to: 'MOD_COM', kind: 'ac_live' },
            { from: 'MOD_NO', to: 'LP_L', kind: 'ac_live' },
            { from: 'N', to: 'LP_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (ฝั่ง DC 5V): ต่อ 5V → LDR(VCC), Arduino(5V), Relay(VCC) และรวม GND ทุกตัวเข้าหากัน',
            'ขั้นที่ 2 (สายสัญญาณ): ต่อ LDR(DO) → Arduino(D2) และ Arduino(D7) → Relay(IN)',
            'ขั้นที่ 3 (ฝั่ง AC 220VAC แยกเด็ดขาด): ต่อ L → Relay(COM), Relay(NO) → หลอดไฟ(L) และ N → หลอดไฟ(N)'
        ]
    },
    {
        id: 'smart_dht_fan',
        number: '05',
        level: 'Intermediate',
        platform: 'Arduino Uno (5V) + DHT22 + Relay',
        shortTitle: 'พัดลมอัตโนมัติ (DHT22)',
        title: 'พัดลมห้องนั่งเล่นอัตโนมัติด้วย Arduino Uno + เซนเซอร์ DHT22 + Relay Module',
        description: 'ฝึกอ่านค่าอุณหภูมิจากเซนเซอร์ DHT22 ผ่าน Arduino Uno แล้วสั่ง Relay Module เปิดพัดลมห้องนั่งเล่น 220VAC อัตโนมัติเมื่ออากาศร้อนเกิน 30°C',
        floorRoom: 'living',
        tempThreshold: 30,
        controls: { appSwitch: false, selector: false, timer: false, tempSensor: true, ldrSensor: false },
        loads: [{ id: 'livingFan', label: 'พัดลมห้องนั่งเล่น', room: 'living', type: 'fan', lTerm: 'FAN_L', nTerm: 'FAN_N' }],
        components: [
            { id: 'DC5V', kind: 'power_dc', label: 'DC Supply 5V', sub: 'สำหรับ Arduino & DHT22', x: 20, y: 26, w: 124, h: 112 },
            { id: 'DHT1', kind: 'dht_sensor', label: 'DHT22 Sensor', sub: 'อุณหภูมิ ≥ 30°C → ON', x: 164, y: 26, w: 170, h: 112 },
            { id: 'MCU', kind: 'arduino', label: 'Arduino Uno', sub: '5V Logic (D2→D7)', x: 356, y: 26, w: 220, h: 112 },
            { id: 'MOD1', kind: 'relay_module', label: '5V Relay Module', sub: 'แยกฝั่ง DC / AC', x: 600, y: 26, w: 248, h: 112 },
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'แยกฝั่ง AC เท่านั้น', x: 180, y: 268, w: 184, h: 116 },
            { id: 'FAN1', kind: 'load_fan', label: 'พัดลมห้องนั่งเล่น', sub: 'Fan 220VAC', x: 500, y: 268, w: 224, h: 116 }
        ],
        terminals: [
            { id: 'V5', comp: 'DC5V', label: '5V', x: 56, y: 122, role: 'dc_vcc', domain: 'DC' },
            { id: 'GND', comp: 'DC5V', label: 'GND', x: 112, y: 122, role: 'dc_gnd', domain: 'DC' },
            { id: 'DHT_V', comp: 'DHT1', label: 'VCC', x: 196, y: 122, domain: 'DC' },
            { id: 'DHT_G', comp: 'DHT1', label: 'GND', x: 248, y: 122, domain: 'DC' },
            { id: 'DHT_D', comp: 'DHT1', label: 'DATA', x: 300, y: 122, domain: 'DC' },
            { id: 'MCU_5V', comp: 'MCU', label: '5V', x: 388, y: 122, domain: 'DC' },
            { id: 'MCU_GND', comp: 'MCU', label: 'GND', x: 440, y: 122, domain: 'DC' },
            { id: 'MCU_D2', comp: 'MCU', label: 'D2', x: 494, y: 122, domain: 'DC' },
            { id: 'MCU_D7', comp: 'MCU', label: 'D7', x: 546, y: 122, domain: 'DC' },
            { id: 'MOD_VCC', comp: 'MOD1', label: 'VCC', x: 632, y: 122, domain: 'DC' },
            { id: 'MOD_GND', comp: 'MOD1', label: 'GND', x: 682, y: 122, domain: 'DC' },
            { id: 'MOD_IN', comp: 'MOD1', label: 'IN', x: 730, y: 122, domain: 'DC' },
            { id: 'MOD_COM', comp: 'MOD1', label: 'COM', x: 780, y: 122, domain: 'AC' },
            { id: 'MOD_NO', comp: 'MOD1', label: 'NO', x: 826, y: 122, domain: 'AC' },
            { id: 'L', comp: 'PWR', label: 'L', x: 232, y: 294, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 312, y: 294, role: 'neutral', domain: 'AC' },
            { id: 'FAN_L', comp: 'FAN1', label: 'L', x: 562, y: 294, domain: 'AC' },
            { id: 'FAN_N', comp: 'FAN1', label: 'N', x: 662, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_dht', from: 'DHT_V', to: 'DHT_D', type: 'temp_high' },
            { id: 'c_mcu_out', from: 'MCU_D2', to: 'MCU_D7', type: 'always' },
            { id: 'c_mod_ac', from: 'MOD_COM', to: 'MOD_NO', type: 'coil_no', coil: 'MOD1' }
        ],
        coils: [
            { id: 'MOD1', a1: 'MOD_IN', a2: 'MOD_GND', name: 'Relay Module 5V', domain: 'DC' }
        ],
        solutionWires: [
            { from: 'V5', to: 'DHT_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'DHT_G', kind: 'dc_gnd' },
            { from: 'V5', to: 'MCU_5V', kind: 'dc_vcc' },
            { from: 'GND', to: 'MCU_GND', kind: 'dc_gnd' },
            { from: 'DHT_D', to: 'MCU_D2', kind: 'signal' },
            { from: 'V5', to: 'MOD_VCC', kind: 'dc_vcc' },
            { from: 'GND', to: 'MOD_GND', kind: 'dc_gnd' },
            { from: 'MCU_D7', to: 'MOD_IN', kind: 'signal' },
            { from: 'L', to: 'MOD_COM', kind: 'ac_live' },
            { from: 'MOD_NO', to: 'FAN_L', kind: 'ac_live' },
            { from: 'N', to: 'FAN_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (ฝั่ง DC 5V): ต่อ 5V → DHT22(VCC), Arduino(5V), Relay(VCC) และรวม GND เข้าด้วยกันทั้งหมด',
            'ขั้นที่ 2 (สายสัญญาณ): ต่อ DHT22(DATA) → Arduino(D2) และ Arduino(D7) → Relay(IN)',
            'ขั้นที่ 3 (ฝั่ง AC 220VAC): ต่อ L → Relay(COM), Relay(NO) → พัดลม(L) และ N → พัดลม(N)'
        ]
    },
    {
        id: 'smart_security',
        number: '06',
        level: 'Intermediate',
        platform: 'ESP32 + Door + Gas MQ-2 + Buzzer',
        shortTitle: 'ระบบกันขโมย/แก๊สรั่ว (ESP32)',
        title: 'ระบบความปลอดภัยในบ้านด้วย ESP32 + Magnetic Door + Gas MQ-2 + Buzzer แจ้งเตือน',
        description: 'ฝึกต่อระบบเตือนภัยไฟต่ำ DC 5V เมื่อประตูหน้าบ้านถูกเปิด หรือเซนเซอร์ MQ-2 ตรวจจับแก๊สรั่ว ≥ 300 ppm ให้ Buzzer ส่งเสียงและแจ้งเตือนบนแปลนบ้าน/แอปมือถือ',
        floorRoom: 'hall',
        controls: { appSwitch: false, selector: false, timer: false, tempSensor: false, ldrSensor: false, doorSensor: true, gasSensor: true },
        loads: [{ id: 'alarmBuzzer', label: 'ไซเรน/Buzzer แจ้งเตือน', room: 'hall', type: 'buzzer', domain: 'DC', vccTerm: 'BZ_V', gndTerm: 'BZ_G' }],
        components: [
            { id: 'DC5V', kind: 'power_dc', label: 'DC Supply 5V', sub: 'สำหรับ ESP32 & เซนเซอร์', x: 24, y: 26, w: 132, h: 112 },
            { id: 'DOOR1', kind: 'door_sensor', label: 'Magnetic Door', sub: 'เปิดประตู → ON', x: 184, y: 26, w: 176, h: 112 },
            { id: 'GAS1', kind: 'gas_sensor', label: 'Gas Sensor MQ-2', sub: '≥ 300 ppm → ON', x: 388, y: 26, w: 210, h: 112 },
            { id: 'BUZ1', kind: 'load_buzzer', label: 'Active Buzzer', sub: 'เสียงเตือนภัย 5V', x: 626, y: 26, w: 220, h: 112 },
            { id: 'MCU', kind: 'esp32', label: 'ESP32 DevKit', sub: 'OR Logic (D12 / D14 → D25)', x: 250, y: 268, w: 380, h: 116 }
        ],
        terminals: [
            { id: 'V5', comp: 'DC5V', label: '5V', x: 62, y: 122, role: 'dc_vcc', domain: 'DC' },
            { id: 'GND', comp: 'DC5V', label: 'GND', x: 120, y: 122, role: 'dc_gnd', domain: 'DC' },
            { id: 'DR_V', comp: 'DOOR1', label: 'COM', x: 232, y: 122, domain: 'DC' },
            { id: 'DR_S', comp: 'DOOR1', label: 'NO', x: 312, y: 122, domain: 'DC' },
            { id: 'MQ_V', comp: 'GAS1', label: 'VCC', x: 426, y: 122, domain: 'DC' },
            { id: 'MQ_G', comp: 'GAS1', label: 'GND', x: 492, y: 122, domain: 'DC' },
            { id: 'MQ_DO', comp: 'GAS1', label: 'DO', x: 558, y: 122, domain: 'DC' },
            { id: 'BZ_V', comp: 'BUZ1', label: '+', x: 688, y: 122, domain: 'DC' },
            { id: 'BZ_G', comp: 'BUZ1', label: '-', x: 784, y: 122, domain: 'DC' },
            { id: 'MCU_V', comp: 'MCU', label: 'VIN', x: 298, y: 294, domain: 'DC' },
            { id: 'MCU_G', comp: 'MCU', label: 'GND', x: 368, y: 294, domain: 'DC' },
            { id: 'MCU_D12', comp: 'MCU', label: 'D12', x: 440, y: 294, domain: 'DC' },
            { id: 'MCU_D14', comp: 'MCU', label: 'D14', x: 512, y: 294, domain: 'DC' },
            { id: 'MCU_D25', comp: 'MCU', label: 'D25', x: 582, y: 294, domain: 'DC' }
        ],
        contacts: [
            { id: 'c_door', from: 'DR_V', to: 'DR_S', type: 'door_open' },
            { id: 'c_gas', from: 'MQ_V', to: 'MQ_DO', type: 'gas_high' },
            { id: 'c_or_door', from: 'MCU_D12', to: 'MCU_D25', type: 'always' },
            { id: 'c_or_gas', from: 'MCU_D14', to: 'MCU_D25', type: 'always' }
        ],
        coils: [],
        solutionWires: [
            { from: 'V5', to: 'MCU_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'MCU_G', kind: 'dc_gnd' },
            { from: 'V5', to: 'DR_V', kind: 'dc_vcc' },
            { from: 'DR_S', to: 'MCU_D12', kind: 'signal' },
            { from: 'V5', to: 'MQ_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'MQ_G', kind: 'dc_gnd' },
            { from: 'MQ_DO', to: 'MCU_D14', kind: 'signal' },
            { from: 'MCU_D25', to: 'BZ_V', kind: 'signal' },
            { from: 'GND', to: 'BZ_G', kind: 'dc_gnd' }
        ],
        hints: [
            'ขั้นที่ 1 (ไฟเลี้ยงระบบ DC 5V): ต่อ 5V → ESP32(VIN), MQ-2(VCC), Door(COM) และต่อ GND → ESP32(GND), MQ-2(GND), Buzzer(-)',
            'ขั้นที่ 2 (สายเซนเซอร์เข้า ESP32): ต่อ Door(NO) → ESP32(D12) และ MQ-2(DO) → ESP32(D14)',
            'ขั้นที่ 3 (ขับสัญญาณเตือนภัย): ต่อ ESP32(D25) → Buzzer(+) เพื่อส่งเสียงแจ้งเตือนทันทีที่มีเหตุ'
        ]
    },
    {
        id: 'smart_garden',
        number: '07',
        level: 'Intermediate',
        platform: 'ESP32 + Soil Moisture + Relay',
        shortTitle: 'รดน้ำต้นไม้อัตโนมัติ (สวน)',
        title: 'ระบบรดน้ำต้นไม้อัตโนมัติโซนสวนด้วย ESP32 + Soil Moisture + ปั๊มน้ำ/สปริงเกอร์',
        description: 'ฝึกต่อเซนเซอร์วัดความชื้นในดินเข้ากับ ESP32 เพื่อสั่ง Relay Module เปิดปั๊มน้ำสปริงเกอร์โซนสวนหน้าบ้าน 220VAC อัตโนมัติเมื่อดินแห้ง (≤ 35%)',
        floorRoom: 'garden',
        controls: { appSwitch: false, selector: false, timer: false, tempSensor: false, ldrSensor: false, soilSensor: true },
        loads: [{ id: 'gardenPump', label: 'ปั๊มน้ำ/สปริงเกอร์สวน', room: 'garden', type: 'pump', lTerm: 'PM_L', nTerm: 'PM_N' }],
        components: [
            { id: 'DC5V', kind: 'power_dc', label: 'DC Supply 5V', sub: 'สำหรับ ESP32 & Soil', x: 20, y: 26, w: 124, h: 112 },
            { id: 'SOIL1', kind: 'soil_sensor', label: 'Soil Moisture', sub: 'ดินแห้ง ≤ 35% → ON', x: 164, y: 26, w: 170, h: 112 },
            { id: 'MCU', kind: 'esp32', label: 'ESP32 DevKit', sub: 'D34 → D26', x: 356, y: 26, w: 220, h: 112 },
            { id: 'MOD1', kind: 'relay_module', label: '5V Relay Module', sub: 'แยกฝั่ง DC / AC', x: 600, y: 26, w: 248, h: 112 },
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'แยกฝั่ง AC เท่านั้น', x: 180, y: 268, w: 184, h: 116 },
            { id: 'PUMP1', kind: 'load_pump', label: 'ปั๊มน้ำ/สปริงเกอร์', sub: 'Garden Pump 220V', x: 500, y: 268, w: 224, h: 116 }
        ],
        terminals: [
            { id: 'V5', comp: 'DC5V', label: '5V', x: 56, y: 122, role: 'dc_vcc', domain: 'DC' },
            { id: 'GND', comp: 'DC5V', label: 'GND', x: 112, y: 122, role: 'dc_gnd', domain: 'DC' },
            { id: 'SL_V', comp: 'SOIL1', label: 'VCC', x: 196, y: 122, domain: 'DC' },
            { id: 'SL_G', comp: 'SOIL1', label: 'GND', x: 248, y: 122, domain: 'DC' },
            { id: 'SL_DO', comp: 'SOIL1', label: 'DO', x: 300, y: 122, domain: 'DC' },
            { id: 'MCU_V', comp: 'MCU', label: 'VIN', x: 388, y: 122, domain: 'DC' },
            { id: 'MCU_G', comp: 'MCU', label: 'GND', x: 440, y: 122, domain: 'DC' },
            { id: 'MCU_D34', comp: 'MCU', label: 'D34', x: 494, y: 122, domain: 'DC' },
            { id: 'MCU_D26', comp: 'MCU', label: 'D26', x: 546, y: 122, domain: 'DC' },
            { id: 'MOD_VCC', comp: 'MOD1', label: 'VCC', x: 632, y: 122, domain: 'DC' },
            { id: 'MOD_GND', comp: 'MOD1', label: 'GND', x: 682, y: 122, domain: 'DC' },
            { id: 'MOD_IN', comp: 'MOD1', label: 'IN', x: 730, y: 122, domain: 'DC' },
            { id: 'MOD_COM', comp: 'MOD1', label: 'COM', x: 780, y: 122, domain: 'AC' },
            { id: 'MOD_NO', comp: 'MOD1', label: 'NO', x: 826, y: 122, domain: 'AC' },
            { id: 'L', comp: 'PWR', label: 'L', x: 232, y: 294, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 312, y: 294, role: 'neutral', domain: 'AC' },
            { id: 'PM_L', comp: 'PUMP1', label: 'L', x: 562, y: 294, domain: 'AC' },
            { id: 'PM_N', comp: 'PUMP1', label: 'N', x: 662, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_soil', from: 'SL_V', to: 'SL_DO', type: 'soil_dry' },
            { id: 'c_mcu_out', from: 'MCU_D34', to: 'MCU_D26', type: 'always' },
            { id: 'c_mod_ac', from: 'MOD_COM', to: 'MOD_NO', type: 'coil_no', coil: 'MOD1' }
        ],
        coils: [
            { id: 'MOD1', a1: 'MOD_IN', a2: 'MOD_GND', name: 'Relay Module 5V', domain: 'DC' }
        ],
        solutionWires: [
            { from: 'V5', to: 'SL_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'SL_G', kind: 'dc_gnd' },
            { from: 'V5', to: 'MCU_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'MCU_G', kind: 'dc_gnd' },
            { from: 'SL_DO', to: 'MCU_D34', kind: 'signal' },
            { from: 'V5', to: 'MOD_VCC', kind: 'dc_vcc' },
            { from: 'GND', to: 'MOD_GND', kind: 'dc_gnd' },
            { from: 'MCU_D26', to: 'MOD_IN', kind: 'signal' },
            { from: 'L', to: 'MOD_COM', kind: 'ac_live' },
            { from: 'MOD_NO', to: 'PM_L', kind: 'ac_live' },
            { from: 'N', to: 'PM_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (ฝั่ง DC 5V): ต่อ 5V → Soil(VCC), ESP32(VIN), Relay(VCC) และรวม GND ทุกตัว',
            'ขั้นที่ 2 (สายสัญญาณ): ต่อ Soil(DO) → ESP32(D34) และ ESP32(D26) → Relay(IN)',
            'ขั้นที่ 3 (ฝั่ง AC 220VAC): ต่อ L → Relay(COM), Relay(NO) → ปั๊มน้ำ(L) และ N → ปั๊มน้ำ(N)'
        ]
    },
    {
        id: 'smart_hub',
        number: '08',
        level: 'Advanced',
        platform: 'ESP32 + DHT22 + PIR + LDR + Relay 2CH',
        shortTitle: 'Smart Home รวมศูนย์ (2CH)',
        title: 'ระบบ Smart Home รวมศูนย์ด้วย ESP32 + DHT22 + PIR + LDR + Relay 2CH',
        description: 'บทโปรเจกต์รวมศูนย์: คุมแอร์ห้องนั่งเล่น (CH1: ร้อน ≥ 28°C) และไฟทางเดินอัจฉริยะ (CH2: มืด ≤ 30 Lux และมีคนเดินผ่าน PIR) ด้วยบอร์ด ESP32 เดียวกันอย่างปลอดภัย',
        floorRoom: 'living',
        tempThreshold: 28,
        controls: { appSwitch: false, selector: false, timer: false, tempSensor: true, ldrSensor: true, pirSensor: true },
        loads: [
            { id: 'livingAC', label: 'แอร์ห้องนั่งเล่น (CH1)', room: 'living', type: 'ac', lTerm: 'AC_L', nTerm: 'AC_N' },
            { id: 'hallLamp', label: 'ไฟทางเดิน/หน้าบ้าน (CH2)', room: 'hall', type: 'lamp', lTerm: 'LP_L', nTerm: 'LP_N' }
        ],
        components: [
            { id: 'DC5V', kind: 'power_dc', label: 'DC 5V', sub: 'Power', x: 16, y: 26, w: 96, h: 112 },
            { id: 'DHT1', kind: 'dht_sensor', label: 'DHT22', sub: '≥28°C', x: 126, y: 26, w: 120, h: 112 },
            { id: 'LDR1', kind: 'ldr_sensor', label: 'LDR', sub: '≤30 Lux', x: 260, y: 26, w: 120, h: 112 },
            { id: 'PIR1', kind: 'pir_sensor', label: 'PIR', sub: 'Motion', x: 394, y: 26, w: 120, h: 112 },
            { id: 'MCU', kind: 'esp32', label: 'ESP32 Hub', sub: 'CH1: D4→D26 · CH2: D18&D5→D27', x: 530, y: 26, w: 334, h: 112 },
            { id: 'PWR', kind: 'power_ac', label: '220VAC', sub: 'AC Only', x: 18, y: 268, w: 108, h: 116 },
            { id: 'MOD2', kind: 'relay_module_2ch', label: '2-CH Relay Module', sub: 'CH1: แอร์ · CH2: ไฟทางเดิน', x: 144, y: 268, w: 372, h: 116 },
            { id: 'AC1', kind: 'load_ac', label: 'แอร์ (CH1)', sub: '220VAC', x: 534, y: 268, w: 156, h: 116 },
            { id: 'LAMP1', kind: 'load_lamp', label: 'ไฟทางเดิน (CH2)', sub: '220VAC', x: 708, y: 268, w: 156, h: 116 }
        ],
        terminals: [
            { id: 'V5', comp: 'DC5V', label: '5V', x: 42, y: 122, role: 'dc_vcc', domain: 'DC' },
            { id: 'GND', comp: 'DC5V', label: 'GND', x: 86, y: 122, role: 'dc_gnd', domain: 'DC' },
            { id: 'DHT_V', comp: 'DHT1', label: 'VCC', x: 148, y: 122, domain: 'DC' },
            { id: 'DHT_G', comp: 'DHT1', label: 'GND', x: 186, y: 122, domain: 'DC' },
            { id: 'DHT_D', comp: 'DHT1', label: 'DATA', x: 224, y: 122, domain: 'DC' },
            { id: 'LDR_V', comp: 'LDR1', label: 'VCC', x: 282, y: 122, domain: 'DC' },
            { id: 'LDR_G', comp: 'LDR1', label: 'GND', x: 320, y: 122, domain: 'DC' },
            { id: 'LDR_DO', comp: 'LDR1', label: 'DO', x: 358, y: 122, domain: 'DC' },
            { id: 'PIR_V', comp: 'PIR1', label: 'VCC', x: 416, y: 122, domain: 'DC' },
            { id: 'PIR_G', comp: 'PIR1', label: 'GND', x: 454, y: 122, domain: 'DC' },
            { id: 'PIR_OUT', comp: 'PIR1', label: 'OUT', x: 492, y: 122, domain: 'DC' },
            { id: 'MCU_V', comp: 'MCU', label: 'VIN', x: 556, y: 122, domain: 'DC' },
            { id: 'MCU_G', comp: 'MCU', label: 'GND', x: 598, y: 122, domain: 'DC' },
            { id: 'MCU_D4', comp: 'MCU', label: 'D4', x: 642, y: 122, domain: 'DC' },
            { id: 'MCU_D18', comp: 'MCU', label: 'D18', x: 688, y: 122, domain: 'DC' },
            { id: 'MCU_D5', comp: 'MCU', label: 'D5', x: 734, y: 122, domain: 'DC' },
            { id: 'MCU_D26', comp: 'MCU', label: 'D26', x: 782, y: 122, domain: 'DC' },
            { id: 'MCU_D27', comp: 'MCU', label: 'D27', x: 832, y: 122, domain: 'DC' },
            { id: 'L', comp: 'PWR', label: 'L', x: 48, y: 294, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 96, y: 294, role: 'neutral', domain: 'AC' },
            { id: 'MOD_VCC', comp: 'MOD2', label: 'VCC', x: 176, y: 294, domain: 'DC' },
            { id: 'MOD_GND', comp: 'MOD2', label: 'GND', x: 222, y: 294, domain: 'DC' },
            { id: 'MOD_IN1', comp: 'MOD2', label: 'IN1', x: 268, y: 294, domain: 'DC' },
            { id: 'MOD_IN2', comp: 'MOD2', label: 'IN2', x: 314, y: 294, domain: 'DC' },
            { id: 'MOD_COM1', comp: 'MOD2', label: 'C1', x: 364, y: 294, domain: 'AC' },
            { id: 'MOD_NO1', comp: 'MOD2', label: 'NO1', x: 408, y: 294, domain: 'AC' },
            { id: 'MOD_COM2', comp: 'MOD2', label: 'C2', x: 452, y: 294, domain: 'AC' },
            { id: 'MOD_NO2', comp: 'MOD2', label: 'NO2', x: 494, y: 294, domain: 'AC' },
            { id: 'AC_L', comp: 'AC1', label: 'L', x: 580, y: 294, domain: 'AC' },
            { id: 'AC_N', comp: 'AC1', label: 'N', x: 644, y: 294, domain: 'AC' },
            { id: 'LP_L', comp: 'LAMP1', label: 'L', x: 754, y: 294, domain: 'AC' },
            { id: 'LP_N', comp: 'LAMP1', label: 'N', x: 818, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_dht', from: 'DHT_V', to: 'DHT_D', type: 'temp_high' },
            { id: 'c_ldr', from: 'LDR_V', to: 'LDR_DO', type: 'ldr_dark' },
            { id: 'c_pir', from: 'PIR_V', to: 'PIR_OUT', type: 'pir_motion' },
            { id: 'c_ch1_logic', from: 'MCU_D4', to: 'MCU_D26', type: 'always' },
            { id: 'c_ch2_logic', from: 'MCU_V', to: 'MCU_D27', type: 'logic_gate_and', inA: 'MCU_D18', inB: 'MCU_D5' },
            { id: 'c_mod_ch1', from: 'MOD_COM1', to: 'MOD_NO1', type: 'coil_no', coil: 'CH1' },
            { id: 'c_mod_ch2', from: 'MOD_COM2', to: 'MOD_NO2', type: 'coil_no', coil: 'CH2' }
        ],
        coils: [
            { id: 'CH1', a1: 'MOD_IN1', a2: 'MOD_GND', name: 'Relay CH1 (AC)', domain: 'DC' },
            { id: 'CH2', a1: 'MOD_IN2', a2: 'MOD_GND', name: 'Relay CH2 (Lamp)', domain: 'DC' }
        ],
        solutionWires: [
            { from: 'V5', to: 'DHT_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'DHT_G', kind: 'dc_gnd' },
            { from: 'V5', to: 'LDR_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'LDR_G', kind: 'dc_gnd' },
            { from: 'V5', to: 'PIR_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'PIR_G', kind: 'dc_gnd' },
            { from: 'V5', to: 'MCU_V', kind: 'dc_vcc' },
            { from: 'GND', to: 'MCU_G', kind: 'dc_gnd' },
            { from: 'V5', to: 'MOD_VCC', kind: 'dc_vcc' },
            { from: 'GND', to: 'MOD_GND', kind: 'dc_gnd' },
            { from: 'DHT_D', to: 'MCU_D4', kind: 'signal' },
            { from: 'LDR_DO', to: 'MCU_D18', kind: 'signal' },
            { from: 'PIR_OUT', to: 'MCU_D5', kind: 'signal' },
            { from: 'MCU_D26', to: 'MOD_IN1', kind: 'signal' },
            { from: 'MCU_D27', to: 'MOD_IN2', kind: 'signal' },
            { from: 'L', to: 'MOD_COM1', kind: 'ac_live' },
            { from: 'MOD_NO1', to: 'AC_L', kind: 'ac_live' },
            { from: 'N', to: 'AC_N', kind: 'ac_neutral' },
            { from: 'L', to: 'MOD_COM2', kind: 'ac_live' },
            { from: 'MOD_NO2', to: 'LP_L', kind: 'ac_live' },
            { from: 'N', to: 'LP_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (ไฟเลี้ยงฝั่ง DC 5V): ต่อ 5V → VCC/VIN ของ DHT22, LDR, PIR, ESP32 และ Relay 2CH แล้วรวม GND ทุกตัว',
            'ขั้นที่ 2 (สายสัญญาณ): ต่อ DHT(DATA)→D4, LDR(DO)→D18, PIR(OUT)→D5 และต่อเอาต์พุต D26→IN1 (แอร์), D27→IN2 (ไฟทางเดิน)',
            'ขั้นที่ 3 (ฝั่ง AC แยกเด็ดขาด): CH1 ต่อ L→C1, NO1→AC_L, N→AC_N | CH2 ต่อ L→C2, NO2→LP_L, N→LP_N'
        ]
    },
    {
        id: 'smart_tx_3gang',
        number: '09',
        level: 'Basic',
        platform: 'SONOFF TX Gen2 3-Gang (Matter)',
        shortTitle: 'สวิตช์สัมผัส 3 ปุ่ม (TX Gen2)',
        title: 'ต่อสวิตช์สัมผัสอัจฉริยะ SONOFF TX Gen2 (3-Gang, Matter) คุมไฟ 3 โซนในบ้าน',
        description: 'ฝึกต่อสวิตช์ผนังกระจกสัมผัส 3 ช่อง (100-240VAC, ต้องใช้สาย N) เพื่อควบคุมหลอดไฟ 3 จุดจริงในบ้าน: ห้องนั่งเล่น (L1), ห้องครัว/ทานอาหาร (L2) และระเบียงหน้าบ้าน (L3)',
        floorRoom: 'living',
        controls: { appSwitch: false, selector: false, timer: false, tempSensor: false, ldrSensor: false, tx3Gang: true },
        loads: [
            { id: 'livingLamp', label: 'ไฟห้องนั่งเล่น (L1)', room: 'living', type: 'lamp', lTerm: 'LIV_L', nTerm: 'LIV_N' },
            { id: 'kitchenLamp', label: 'ไฟห้องครัว/ทานอาหาร (L2)', room: 'kitchen', type: 'lamp', lTerm: 'KIT_L', nTerm: 'KIT_N' },
            { id: 'hallLamp', label: 'ไฟระเบียงหน้าบ้าน (L3)', room: 'hall', type: 'lamp', lTerm: 'POR_L', nTerm: 'POR_N' }
        ],
        components: [
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'Main L / N', x: 36, y: 26, w: 148, h: 112 },
            { id: 'TX1', kind: 'tx_switch_3g', label: 'SONOFF TX Gen2 (3C)', sub: 'Matter Touch · 10A/gang (ต้องใช้ N)', x: 256, y: 26, w: 388, h: 112 },
            { id: 'LAMP_LIV', kind: 'load_lamp', label: 'ไฟห้องนั่งเล่น', sub: 'Output L1 (220VAC)', x: 58, y: 268, w: 220, h: 116 },
            { id: 'LAMP_KIT', kind: 'load_lamp', label: 'ไฟห้องครัว/ทานอาหาร', sub: 'Output L2 (220VAC)', x: 330, y: 268, w: 220, h: 116 },
            { id: 'LAMP_POR', kind: 'load_lamp', label: 'ไฟระเบียงหน้าบ้าน', sub: 'Output L3 (220VAC)', x: 602, y: 268, w: 220, h: 116 }
        ],
        terminals: [
            { id: 'L', comp: 'PWR', label: 'L', x: 78, y: 122, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 142, y: 122, role: 'neutral', domain: 'AC' },
            { id: 'TX_L', comp: 'TX1', label: 'L IN', x: 306, y: 122, domain: 'AC' },
            { id: 'TX_N', comp: 'TX1', label: 'N IN', x: 378, y: 122, domain: 'AC' },
            { id: 'TX_L1', comp: 'TX1', label: 'L1', x: 450, y: 122, domain: 'AC' },
            { id: 'TX_L2', comp: 'TX1', label: 'L2', x: 522, y: 122, domain: 'AC' },
            { id: 'TX_L3', comp: 'TX1', label: 'L3', x: 594, y: 122, domain: 'AC' },
            { id: 'LIV_L', comp: 'LAMP_LIV', label: 'L', x: 122, y: 294, domain: 'AC' },
            { id: 'LIV_N', comp: 'LAMP_LIV', label: 'N', x: 214, y: 294, domain: 'AC' },
            { id: 'KIT_L', comp: 'LAMP_KIT', label: 'L', x: 394, y: 294, domain: 'AC' },
            { id: 'KIT_N', comp: 'LAMP_KIT', label: 'N', x: 486, y: 294, domain: 'AC' },
            { id: 'POR_L', comp: 'LAMP_POR', label: 'L', x: 666, y: 294, domain: 'AC' },
            { id: 'POR_N', comp: 'LAMP_POR', label: 'N', x: 758, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_tx1', from: 'TX_L', to: 'TX_L1', type: 'tx_ch1', coil: 'TX1' },
            { id: 'c_tx2', from: 'TX_L', to: 'TX_L2', type: 'tx_ch2', coil: 'TX1' },
            { id: 'c_tx3', from: 'TX_L', to: 'TX_L3', type: 'tx_ch3', coil: 'TX1' }
        ],
        coils: [
            { id: 'TX1', a1: 'TX_L', a2: 'TX_N', name: 'TX Gen2 3-Gang Power', domain: 'AC' }
        ],
        solutionWires: [
            { from: 'L', to: 'TX_L', kind: 'ac_live' },
            { from: 'N', to: 'TX_N', kind: 'ac_neutral' },
            { from: 'TX_L1', to: 'LIV_L', kind: 'ac_live' },
            { from: 'N', to: 'LIV_N', kind: 'ac_neutral' },
            { from: 'TX_L2', to: 'KIT_L', kind: 'ac_live' },
            { from: 'N', to: 'KIT_N', kind: 'ac_neutral' },
            { from: 'TX_L3', to: 'POR_L', kind: 'ac_live' },
            { from: 'N', to: 'POR_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (จ่ายไฟเลี้ยงสวิตช์ TX Gen2): ต่อ L → TX_L (L IN) และ N → TX_N (N IN) — ขาดสาย N สวิตช์จะไม่ทำงาน',
            'ขั้นที่ 2 (ต่อสายออก 3 โซน): L1 → ไฟห้องนั่งเล่น(L), L2 → ไฟห้องครัว(L), L3 → ไฟระเบียงหน้าบ้าน(L)',
            'ขั้นที่ 3 (ต่อสาย Neutral กลับทุกหลอด): ต่อ N → LIV_N, KIT_N และ POR_N ให้ครบทั้ง 3 ดวง'
        ]
    },
    {
        id: 'sonoff_minir4_bed',
        number: '10',
        level: 'Basic',
        platform: 'SONOFF MINIR4 + สวิตช์ผนังเดิม',
        shortTitle: 'ไฟห้องนอน 1 (MINIR4)',
        title: 'ไฟห้องนอน 1 ด้วย SONOFF MINIR4 ต่อร่วมกับสวิตช์ผนังเดิม (S1/S2)',
        description: 'ฝึกต่อรีเลย์จิ๋ว SONOFF MINIR4 ซ่อนหลังสวิตช์ผนังเดิมในห้องนอน 1 โดยแยกขั้วไฟบ้าน (L IN/N IN/L OUT) ออกจากขั้ว Dry-Contact (S1/S2) อย่างปลอดภัย',
        floorRoom: 'bedroom1',
        controls: { appSwitch: true, wallSwitch: true },
        loads: [{ id: 'bed1Lamp', label: 'ไฟห้องนอน 1', room: 'bedroom1', type: 'lamp', lTerm: 'B1_L', nTerm: 'B1_N' }],
        components: [
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'Main L / N', x: 32, y: 26, w: 140, h: 112 },
            { id: 'MR1', kind: 'minir4', label: 'SONOFF MINIR4', sub: 'Wi-Fi • S1/S2 Dry Contact', x: 224, y: 26, w: 344, h: 112 },
            { id: 'WALL_SW', kind: 'wall_switch', label: 'สวิตช์ผนังเดิม', sub: 'กดเปิด-ปิดหน้าห้องนอน 1', x: 620, y: 26, w: 220, h: 112 },
            { id: 'LAMP_B1', kind: 'load_lamp', label: 'ไฟห้องนอน 1', sub: 'LED 220VAC', x: 318, y: 268, w: 244, h: 116 }
        ],
        terminals: [
            { id: 'L', comp: 'PWR', label: 'L', x: 74, y: 122, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 132, y: 122, role: 'neutral', domain: 'AC' },
            { id: 'MR_LIN', comp: 'MR1', label: 'L IN', x: 270, y: 122, domain: 'AC' },
            { id: 'MR_NIN', comp: 'MR1', label: 'N IN', x: 332, y: 122, domain: 'AC' },
            { id: 'MR_LOUT', comp: 'MR1', label: 'L OUT', x: 394, y: 122, domain: 'AC' },
            { id: 'MR_S1', comp: 'MR1', label: 'S1', x: 468, y: 122, domain: 'AC' },
            { id: 'MR_S2', comp: 'MR1', label: 'S2', x: 526, y: 122, domain: 'AC' },
            { id: 'SW_1', comp: 'WALL_SW', label: '1', x: 684, y: 122, domain: 'AC' },
            { id: 'SW_2', comp: 'WALL_SW', label: '2', x: 774, y: 122, domain: 'AC' },
            { id: 'B1_L', comp: 'LAMP_B1', label: 'L', x: 390, y: 294, domain: 'AC' },
            { id: 'B1_N', comp: 'LAMP_B1', label: 'N', x: 490, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_mr_out', from: 'MR_LIN', to: 'MR_LOUT', type: 'minir4_out', coil: 'MR1' },
            { id: 'c_wall', from: 'SW_1', to: 'SW_2', type: 'wall_sw' }
        ],
        coils: [
            { id: 'MR1', a1: 'MR_LIN', a2: 'MR_NIN', name: 'SONOFF MINIR4', domain: 'AC' }
        ],
        solutionWires: [
            { from: 'L', to: 'MR_LIN', kind: 'ac_live' },
            { from: 'N', to: 'MR_NIN', kind: 'ac_neutral' },
            { from: 'MR_LOUT', to: 'B1_L', kind: 'ac_live' },
            { from: 'N', to: 'B1_N', kind: 'ac_neutral' },
            { from: 'MR_S1', to: 'SW_1', kind: 'signal' },
            { from: 'MR_S2', to: 'SW_2', kind: 'signal' }
        ],
        hints: [
            'ขั้นที่ 1 (ไฟเลี้ยง MINIR4): ต่อ L → MR_LIN และ N → MR_NIN',
            'ขั้นที่ 2 (ต่อหลอดไฟห้องนอน 1): ต่อ MR_LOUT → B1_L และ N → B1_N',
            'ขั้นที่ 3 (ต่อสวิตช์ผนังเดิม Dry Contact): ต่อ MR_S1 → SW_1 และ MR_S2 → SW_2 (ห้ามเอา L/N เข้า S1/S2)'
        ]
    },
    {
        id: 'tuya_curtain_bed2',
        number: '11',
        level: 'Basic',
        platform: 'Tuya Smart Curtain Switch',
        shortTitle: 'ม่านห้องนอน 2 (Tuya)',
        title: 'ม่านไฟฟ้าอัตโนมัติห้องนอน 2 ด้วย Tuya Smart Curtain Switch (OPEN / STOP / CLOSE)',
        description: 'ฝึกต่อสวิตช์ม่านอัจฉริยะ Tuya (Wi-Fi/Zigbee) จ่ายไฟแยกทิศทาง OPEN และ CLOSE ให้มอเตอร์ม่านหน้าต่างห้องนอน 2',
        floorRoom: 'bedroom2',
        controls: { curtainCtrl: true },
        loads: [
            { id: 'curtainOpen', label: 'มอเตอร์ม่าน (เปิด)', room: 'bedroom2', type: 'curtain', lTerm: 'M_OP', nTerm: 'M_N' },
            { id: 'curtainClose', label: 'มอเตอร์ม่าน (ปิด)', room: 'bedroom2', type: 'curtain', lTerm: 'M_CL', nTerm: 'M_N' }
        ],
        components: [
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'Main L / N', x: 48, y: 26, w: 156, h: 112 },
            { id: 'CUR1', kind: 'curtain_switch', label: 'Tuya Curtain Switch', sub: 'OPEN / STOP / CLOSE', x: 292, y: 26, w: 340, h: 112 },
            { id: 'MTR_CUR', kind: 'load_curtain', label: 'มอเตอร์ม่านห้องนอน 2', sub: 'Tubular Motor 220VAC', x: 288, y: 268, w: 324, h: 116 }
        ],
        terminals: [
            { id: 'L', comp: 'PWR', label: 'L', x: 96, y: 122, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 158, y: 122, role: 'neutral', domain: 'AC' },
            { id: 'CUR_L', comp: 'CUR1', label: 'L IN', x: 350, y: 122, domain: 'AC' },
            { id: 'CUR_N', comp: 'CUR1', label: 'N IN', x: 422, y: 122, domain: 'AC' },
            { id: 'CUR_OP', comp: 'CUR1', label: 'OPEN', x: 500, y: 122, domain: 'AC' },
            { id: 'CUR_CL', comp: 'CUR1', label: 'CLOSE', x: 576, y: 122, domain: 'AC' },
            { id: 'M_OP', comp: 'MTR_CUR', label: 'OPEN', x: 368, y: 294, domain: 'AC' },
            { id: 'M_CL', comp: 'MTR_CUR', label: 'CLOSE', x: 450, y: 294, domain: 'AC' },
            { id: 'M_N', comp: 'MTR_CUR', label: 'N', x: 532, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_cur_op', from: 'CUR_L', to: 'CUR_OP', type: 'curtain_open', coil: 'CUR1' },
            { id: 'c_cur_cl', from: 'CUR_L', to: 'CUR_CL', type: 'curtain_close', coil: 'CUR1' }
        ],
        coils: [
            { id: 'CUR1', a1: 'CUR_L', a2: 'CUR_N', name: 'Tuya Curtain Switch', domain: 'AC' }
        ],
        solutionWires: [
            { from: 'L', to: 'CUR_L', kind: 'ac_live' },
            { from: 'N', to: 'CUR_N', kind: 'ac_neutral' },
            { from: 'CUR_OP', to: 'M_OP', kind: 'ac_live' },
            { from: 'CUR_CL', to: 'M_CL', kind: 'ac_live' },
            { from: 'N', to: 'M_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (จ่ายไฟเลี้ยงสวิตช์ม่าน): ต่อ L → CUR_L และ N → CUR_N',
            'ขั้นที่ 2 (ต่อทิศทางมอเตอร์): ต่อ CUR_OP → M_OP (เปิด) และ CUR_CL → M_CL (ปิด)',
            'ขั้นที่ 3 (สาย Neutral มอเตอร์): ต่อ N → M_N ให้ครบวงจร'
        ]
    },
    {
        id: 'sonoff_pow_bath',
        number: '12',
        level: 'Basic',
        platform: 'SONOFF POWR320D (20A)',
        shortTitle: 'น้ำอุ่นห้องน้ำ (POWR320D)',
        title: 'ควบคุมและวัดกำลังไฟเครื่องทำน้ำอุ่นห้องน้ำด้วย SONOFF POWR320D (20A)',
        description: 'ฝึกต่อสวิตช์กำลังสูง 20A พร้อมจอวัดวัตต์/แอมป์จริง (ผ่านทั้งสาย L และ N) เพื่อคุมเครื่องทำน้ำอุ่นในห้องน้ำอย่างปลอดภัย',
        floorRoom: 'bathroom',
        controls: { appSwitch: true, powerMeter: true },
        loads: [{ id: 'bathHeater', label: 'เครื่องทำน้ำอุ่น (3,500W)', room: 'bathroom', type: 'heater', lTerm: 'HT_L', nTerm: 'HT_N' }],
        components: [
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'Main 20A L / N', x: 42, y: 26, w: 156, h: 112 },
            { id: 'POW1', kind: 'powr320d', label: 'SONOFF POWR320D', sub: '20A Power Meter (L & N Out)', x: 298, y: 26, w: 320, h: 112 },
            { id: 'HEATER1', kind: 'load_heater', label: 'เครื่องทำน้ำอุ่นห้องน้ำ', sub: '3,500W • 15.9A', x: 300, y: 268, w: 280, h: 116 }
        ],
        terminals: [
            { id: 'L', comp: 'PWR', label: 'L', x: 88, y: 122, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 152, y: 122, role: 'neutral', domain: 'AC' },
            { id: 'PW_LIN', comp: 'POW1', label: 'L IN', x: 350, y: 122, domain: 'AC' },
            { id: 'PW_NIN', comp: 'POW1', label: 'N IN', x: 422, y: 122, domain: 'AC' },
            { id: 'PW_LOUT', comp: 'POW1', label: 'L OUT', x: 494, y: 122, domain: 'AC' },
            { id: 'PW_NOUT', comp: 'POW1', label: 'N OUT', x: 566, y: 122, domain: 'AC' },
            { id: 'HT_L', comp: 'HEATER1', label: 'L', x: 390, y: 294, domain: 'AC' },
            { id: 'HT_N', comp: 'HEATER1', label: 'N', x: 490, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_pow_l', from: 'PW_LIN', to: 'PW_LOUT', type: 'app_no_coil', coil: 'POW1' },
            { id: 'c_pow_n', from: 'PW_NIN', to: 'PW_NOUT', type: 'always' }
        ],
        coils: [
            { id: 'POW1', a1: 'PW_LIN', a2: 'PW_NIN', name: 'SONOFF POWR320D', domain: 'AC' }
        ],
        solutionWires: [
            { from: 'L', to: 'PW_LIN', kind: 'ac_live' },
            { from: 'N', to: 'PW_NIN', kind: 'ac_neutral' },
            { from: 'PW_LOUT', to: 'HT_L', kind: 'ac_live' },
            { from: 'PW_NOUT', to: 'HT_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (ไฟเข้า POWR320D): ต่อ L → PW_LIN และ N → PW_NIN',
            'ขั้นที่ 2 (ไฟออกไปเครื่องทำน้ำอุ่นผ่านมิเตอร์): ต่อ PW_LOUT → HT_L และ PW_NOUT → HT_N'
        ]
    },
    {
        id: 'tuya_leak_laundry',
        number: '13',
        level: 'Basic',
        platform: 'Tuya Water Leak + Smart Plug 16A',
        shortTitle: 'กันน้ำรั่วลานซักล้าง (Tuya)',
        title: 'ระบบตัดไฟเครื่องซักผ้าอัตโนมัติเมื่อน้ำรั่วด้วย Tuya Leak Sensor + Smart Plug',
        description: 'ฝึกสร้างระบบป้องกันน้ำรั่วในลานซักล้าง: ปกติจ่ายไฟให้เครื่องซักผ้าทำงาน แต่ทันทีที่เซนเซอร์ Tuya ตรวจพบน้ำรั่ว ระบบจะสั่งปลั๊กอัจฉริยะตัดไฟทันที!',
        floorRoom: 'laundry',
        controls: { waterLeakSensor: true },
        loads: [{ id: 'laundryPower', label: 'เครื่องซักผ้า (ลานซักล้าง)', room: 'laundry', type: 'washer', lTerm: 'WM_L', nTerm: 'WM_N' }],
        components: [
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'Main L / N', x: 42, y: 26, w: 156, h: 112 },
            { id: 'PLUG1', kind: 'smart_plug', label: 'Tuya Smart Plug 16A', sub: 'NC: น้ำรั่ว → ตัดไฟทันที', x: 302, y: 26, w: 296, h: 112 },
            { id: 'WASHER1', kind: 'load_washer', label: 'เครื่องซักผ้า', sub: 'โซนลานซักล้างหลังบ้าน', x: 306, y: 268, w: 268, h: 116 }
        ],
        terminals: [
            { id: 'L', comp: 'PWR', label: 'L', x: 92, y: 122, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 150, y: 122, role: 'neutral', domain: 'AC' },
            { id: 'PL_LIN', comp: 'PLUG1', label: 'L IN', x: 366, y: 122, domain: 'AC' },
            { id: 'PL_NIN', comp: 'PLUG1', label: 'N IN', x: 450, y: 122, domain: 'AC' },
            { id: 'PL_LOUT', comp: 'PLUG1', label: 'L OUT', x: 534, y: 122, domain: 'AC' },
            { id: 'WM_L', comp: 'WASHER1', label: 'L', x: 390, y: 294, domain: 'AC' },
            { id: 'WM_N', comp: 'WASHER1', label: 'N', x: 490, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_plug_nc', from: 'PL_LIN', to: 'PL_LOUT', type: 'leak_cut_nc', coil: 'PLUG1' }
        ],
        coils: [
            { id: 'PLUG1', a1: 'PL_LIN', a2: 'PL_NIN', name: 'Tuya Smart Plug 16A', domain: 'AC' }
        ],
        solutionWires: [
            { from: 'L', to: 'PL_LIN', kind: 'ac_live' },
            { from: 'N', to: 'PL_NIN', kind: 'ac_neutral' },
            { from: 'PL_LOUT', to: 'WM_L', kind: 'ac_live' },
            { from: 'N', to: 'WM_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (ไฟเลี้ยงปลั๊กอัจฉริยะ): ต่อ L → PL_LIN และ N → PL_NIN',
            'ขั้นที่ 2 (ต่อออกไปเครื่องซักผ้า): ต่อ PL_LOUT → WM_L และ N → WM_N (เมื่อจำลองน้ำรั่วระบบจะตัดไฟให้เอง)'
        ]
    },
    {
        id: 'sonoff_garage_gate',
        number: '14',
        level: 'Basic',
        platform: 'SONOFF Dual Smart Relay',
        shortTitle: 'ที่จอดรถ & ประตูรั้วไฟฟ้า',
        title: 'ควบคุมประตูรั้วไฟฟ้าและไฟที่จอดรถด้วย SONOFF Dual Smart Relay (2-CH)',
        description: 'ปิดท้ายบ้านทั้งหลัง! คุมทั้งไฟโรงรถ (CH1) และมอเตอร์ประตูรั้วหน้าบ้าน (CH2) ผ่านแอปมือถือจากในรถได้ทันที',
        floorRoom: 'garage',
        controls: { appSwitch: true, gateCtrl: true },
        loads: [
            { id: 'garageLamp', label: 'ไฟที่จอดรถ (CH1)', room: 'garage', type: 'lamp', lTerm: 'GL_L', nTerm: 'GL_N' },
            { id: 'garageGate', label: 'ประตูรั้วไฟฟ้า (CH2)', room: 'garage', type: 'gate', lTerm: 'GT_L', nTerm: 'GT_N' }
        ],
        components: [
            { id: 'PWR', kind: 'power_ac', label: 'ไฟบ้าน 220VAC', sub: 'Main L / N', x: 36, y: 26, w: 148, h: 112 },
            { id: 'DUAL1', kind: 'smart_relay_2ch', label: 'SONOFF Dual (2-CH)', sub: 'CH1: ไฟโรงรถ • CH2: ประตูรั้ว', x: 256, y: 26, w: 360, h: 112 },
            { id: 'LAMP_G', kind: 'load_lamp', label: 'ไฟที่จอดรถ', sub: 'LED 220VAC (CH1)', x: 142, y: 268, w: 236, h: 116 },
            { id: 'GATE_M', kind: 'load_gate', label: 'มอเตอร์ประตูรั้วไฟฟ้า', sub: 'Auto Gate 220VAC (CH2)', x: 478, y: 268, w: 264, h: 116 }
        ],
        terminals: [
            { id: 'L', comp: 'PWR', label: 'L', x: 80, y: 122, role: 'live', domain: 'AC' },
            { id: 'N', comp: 'PWR', label: 'N', x: 142, y: 122, role: 'neutral', domain: 'AC' },
            { id: 'DL_L', comp: 'DUAL1', label: 'L IN', x: 312, y: 122, domain: 'AC' },
            { id: 'DL_N', comp: 'DUAL1', label: 'N IN', x: 386, y: 122, domain: 'AC' },
            { id: 'DL_O1', comp: 'DUAL1', label: 'O1', x: 468, y: 122, domain: 'AC' },
            { id: 'DL_O2', comp: 'DUAL1', label: 'O2', x: 548, y: 122, domain: 'AC' },
            { id: 'GL_L', comp: 'LAMP_G', label: 'L', x: 214, y: 294, domain: 'AC' },
            { id: 'GL_N', comp: 'LAMP_G', label: 'N', x: 310, y: 294, domain: 'AC' },
            { id: 'GT_L', comp: 'GATE_M', label: 'L', x: 558, y: 294, domain: 'AC' },
            { id: 'GT_N', comp: 'GATE_M', label: 'N', x: 662, y: 294, domain: 'AC' }
        ],
        contacts: [
            { id: 'c_dl1', from: 'DL_L', to: 'DL_O1', type: 'app_no_coil', coil: 'DUAL1' },
            { id: 'c_dl2', from: 'DL_L', to: 'DL_O2', type: 'gate_no', coil: 'DUAL1' }
        ],
        coils: [
            { id: 'DUAL1', a1: 'DL_L', a2: 'DL_N', name: 'SONOFF Dual 2-CH', domain: 'AC' }
        ],
        solutionWires: [
            { from: 'L', to: 'DL_L', kind: 'ac_live' },
            { from: 'N', to: 'DL_N', kind: 'ac_neutral' },
            { from: 'DL_O1', to: 'GL_L', kind: 'ac_live' },
            { from: 'N', to: 'GL_N', kind: 'ac_neutral' },
            { from: 'DL_O2', to: 'GT_L', kind: 'ac_live' },
            { from: 'N', to: 'GT_N', kind: 'ac_neutral' }
        ],
        hints: [
            'ขั้นที่ 1 (ไฟเลี้ยง SONOFF Dual): ต่อ L → DL_L และ N → DL_N',
            'ขั้นที่ 2 (CH1 ไฟที่จอดรถ): ต่อ DL_O1 → GL_L และ N → GL_N',
            'ขั้นที่ 3 (CH2 ประตูรั้วไฟฟ้า): ต่อ DL_O2 → GT_L และ N → GT_N'
        ]
    }
];

function getLessonById(id) {
    for (var i = 0; i < LESSONS.length; i++) {
        if (LESSONS[i].id === id) return LESSONS[i];
    }
    return LESSONS[0];
}

function getLessonLevels() {
    var seen = {};
    var out = [];
    for (var i = 0; i < LESSONS.length; i++) {
        var lv = LESSONS[i].level || 'Basic';
        if (!seen[lv]) {
            seen[lv] = true;
            out.push(lv);
        }
    }
    return out;
}

// <<< src/core/lessons.js <<<

// >>> src/core/lesson_guides.js >>>
// ==============================================================
// SmartHome_IoT_Sim - Core: Beginner Knowledge Guides
// ==============================================================

var LESSON_GUIDES = {
    smart_lamp: {
        overview: 'Smart Relay (เช่น Sonoff หรือ Tuya) คือสวิตช์อัจฉริยะที่ต่อกับ Wi-Fi ทำให้เราสั่งเปิด-ปิดหลอดไฟบ้าน 220VAC ผ่านแอปมือถือได้แทนการเดินไปกดสวิตช์ที่ผนัง',
        whyNeeded: 'เป็นก้าวแรกของบ้านอัจฉริยะ (Smart Home) ทำให้สามารถสั่งปิดไฟที่ลืมเปิดไว้ได้จากนอกบ้าน หรือเชื่อมต่อกับระบบสั่งงานด้วยเสียงได้',
        keyParts: [
            { name: 'L / N (ไฟบ้าน 220VAC)', desc: 'L (Line) คือสายมีไฟ และ N (Neutral) คือสายกลับครบวงจร' },
            { name: 'Tuya Smart Relay', desc: 'ต้องต่อทั้ง L IN และ N IN เพื่อเลี้ยงวงจร Wi-Fi ภายใน แล้วจึงจ่ายไฟออกที่ L OUT เมื่อสั่งเปิดผ่านแอป' },
            { name: 'หลอดไฟห้องนั่งเล่น', desc: 'รับไฟจาก L OUT และต่อกลับสาย N เพื่อส่องสว่าง' }
        ],
        stepByStep: [
            'ต่อ L → RLY_LIN และ N → RLY_NIN เพื่อให้ Smart Relay มีไฟเลี้ยง',
            'ต่อ RLY_LOUT → หลอดไฟ (L) และต่อ N → หลอดไฟ (N)',
            'เปิดเบรกเกอร์ แล้วลองกดปุ่มเปิด/ปิดบน "แอปมือถือเสมือน" สังเกตไฟห้องนั่งเล่นบนแปลนบ้าน'
        ],
        safetyTip: 'ระวังอย่าต่อ L ชน N ตรงๆ โดยไม่ผ่านโหลดหลอดไฟ เพราะจะเกิดการลัดวงจรทันที'
    },
    smart_timer: {
        overview: 'วงจรนี้รวมสวิตช์เลือกโหมด (Selector Switch) เข้ากับ Smart Relay และ Timer T1 เพื่อเลือกได้ว่าจะเปิดไฟหน้าบ้านเองผ่านแอป (MAN) หรือให้ตั้งเวลาเปิดอัตโนมัติ (AUTO)',
        whyNeeded: 'ไฟหน้าบ้านหรือไฟทางเดินควรเปิด-ปิดตรงเวลาทุกวันเพื่อความปลอดภัยและประหยัดไฟ แต่ยังต้องมีโหมด MAN เผื่อต้องการสั่งเปิดเองเป็นกรณีพิเศษ',
        keyParts: [
            { name: 'SE (MAN-OFF-AUTO)', desc: 'สวิตช์ 3 ตำแหน่ง แบ่งไฟออกเป็น 2 ทาง คือโหมดสั่งด้วยแอป (MAN) และโหมดตั้งเวลา (AUTO)' },
            { name: 'Smart Relay', desc: 'รับคำสั่งเปิด/ปิดจากแอปมือถือในโหมด MAN' },
            { name: 'Timer T1', desc: 'นับเวลาตามที่ตั้ง เมื่อครบเวลาหน้าสัมผัส 15-18 (NO) จะปิดจ่ายไฟเปิดหลอดอัตโนมัติ' }
        ],
        stepByStep: [
            'ต่อ L เข้าขั้วร่วม SE(C) แล้วแยกสาย MAN ไปเข้า Smart Relay และสาย AUTO ไปเข้า Timer T1',
            'ต่อสายขาออกทั้งจาก RLY_LOUT และ T1(18) มารวมที่หลอดไฟ (L) และต่อ N เข้าหลอดไฟ',
            'ลองบิด SE ไป MAN กดเปิดจากแอป แล้วสลับไป AUTO รอ Timer นับครบเวลาดูผลบนแปลนบ้าน'
        ],
        safetyTip: 'อย่าลืมต่อ N เข้าทั้ง RLY_NIN, T1(A2) และหลอดไฟ (N) ให้ครบทุกตัว'
    },
    smart_ac_mag: {
        overview: 'แอร์บ้านกินกระแสไฟสูงมาก จึงไม่ควรต่อเข้า Smart Relay ตัวเล็กโดยตรง! วงจรนี้ใช้ Smart Relay และ Temp Sensor เป็นตัวสั่งงานคอยล์ Magnetic Contactor (K1) เพื่อตัด-ต่อไฟกำลังเข้าแอร์อย่างปลอดภัย',
        whyNeeded: 'ถ้าเอาแอร์ 12,000–24,000 BTU ต่อผ่าน Smart Relay เล็กๆ หน้าสัมผัสจะไหม้ละลาย การใช้ Magnetic Contactor ช่วยรับภาระกระแสสูงแทน ทำให้ระบบทนทานและปลอดภัย',
        keyParts: [
            { name: 'Temp Sensor (TS1)', desc: 'สวิตช์อุณหภูมิ จะปิดวงจรอัตโนมัติเมื่ออุณหภูมิห้องสูงกว่าค่าที่ตั้ง (เช่น ≥ 28°C)' },
            { name: 'Magnetic Contactor (K1)', desc: 'รับไฟสั่งงานที่ A1-A2 แล้วปิดหน้าสัมผัสกำลัง L1-T1 เพื่อจ่ายไฟให้แอร์' },
            { name: 'Selector Switch (SE)', desc: 'เลือกได้ระหว่างสั่งแอร์จากแอป (MAN), ปิดระบบ (OFF), หรือคุมตามอุณหภูมิห้อง (AUTO)' }
        ],
        stepByStep: [
            'ต่อวงจรควบคุมจาก SE แยก MAN (ผ่าน Smart Relay) และ AUTO (ผ่าน Temp Sensor) เข้าที่ K1(A1) และต่อ K1(A2) → N',
            'ต่อวงจรกำลังแอร์: L → K1(L1) และ K1(T1) → แอร์(L) และ N → แอร์(N)',
            'เปิดเบรกเกอร์ บิด SE ไป AUTO แล้วเลื่อนแถบอุณหภูมิขึ้นเกิน 28°C ดูแอร์พ่นลมเย็นบนแปลนบ้าน!'
        ],
        safetyTip: 'แยกวงจรควบคุม (A1-A2) และวงจรกำลัง (L1-T1) ออกจากกันเสมอ เพื่อให้คอนแทคกำลังของ K1 รับกระแสแอร์ได้ปลอดภัย'
    },
    smart_fan_auto: {
        overview: 'ตัวอย่างวงจร Smart Home แบบผสมแรงดันไฟ (Mixed AC/DC): ใช้บอร์ด Arduino Uno (ไฟต่ำ 5V) รับค่าจากเซนเซอร์แสง LDR เพื่อไปสั่ง Relay Module ตัด-ต่อไฟบ้าน 220VAC เปิดไฟทางเดินเมื่อฟ้ามืด',
        whyNeeded: 'ไมโครคอนโทรลเลอร์ (Arduino/ESP32) ทำงานที่ไฟต่ำ 3.3V–5V เท่านั้น แต่หลอดไฟบ้านใช้ 220VAC จึงต้องใช้ Relay Module เป็นสะพานเชื่อมที่แยกไฟฟ้าทั้งสองฝั่งออกจากกันอย่างปลอดภัย',
        keyParts: [
            { name: 'DC 5V & GND', desc: 'แหล่งจ่ายไฟต่ำสำหรับเลี้ยงเซนเซอร์ LDR, Arduino Uno และฝั่งคอยล์ของ Relay Module' },
            { name: 'LDR Sensor', desc: 'เซนเซอร์วัดแสง เมื่อแสงน้อย (มืด) จะส่งสัญญาณไปที่ขา D2 ของ Arduino' },
            { name: 'Relay Module 5V', desc: 'ฝั่งซ้ายเป็น DC (VCC/GND/IN) ฝั่งขวาเป็นหน้าสัมผัส AC (COM/NO) แยกขาดจากกัน' }
        ],
        stepByStep: [
            'ต่อสาย DC 5V และ GND ให้ครบทั้ง LDR, Arduino Uno และ Relay Module',
            'ต่อสายสัญญาณ: LDR(DO) → Arduino(D2) และ Arduino(D7) → Relay(IN)',
            'ต่อฝั่ง AC แยกเด็ดขาด: L → Relay(COM), Relay(NO) → หลอดไฟ(L) และ N → หลอดไฟ(N)',
            'เปิดเบรกเกอร์ แล้วลดแถบความสว่าง (Lux) ลงต่ำกว่า 30 ดูไฟทางเดินเปิดเองบนแปลนบ้าน!'
        ],
        safetyTip: 'ห้ามนำสายไฟบ้าน 220VAC (L/N) มาต่อเข้าฝั่ง DC (5V/GND/D2/D7) เด็ดขาด ระบบตรวจพบจะตัดและแจ้งเตือนอันตรายทันที!'
    },
    smart_dht_fan: {
        overview: 'ระบบควบคุมพัดลมห้องนั่งเล่นอัตโนมัติตามอุณหภูมิด้วยบอร์ด Arduino Uno และเซนเซอร์ DHT22 โดยส่งสัญญาณผ่าน Relay Module ไปตัดต่อไฟ 220VAC ให้พัดลม',
        whyNeeded: 'ช่วยประหยัดพลังงานและเพิ่มความสบายในบ้าน ไม่ต้องคอยลุกมากดเปิดพัดลมเองเมื่ออากาศร้อนขึ้นในช่วงกลางวัน',
        keyParts: [
            { name: 'DHT22 Sensor', desc: 'เซนเซอร์วัดอุณหภูมิและความชื้นแบบดิจิทัล ส่งสัญญาณเข้า Arduino ขา D2 เมื่อร้อน ≥ 30°C' },
            { name: 'Arduino Uno', desc: 'ประมวลผลค่าจาก DHT22 แล้วสั่งเปิดรีเลย์ผ่านขา D7' },
            { name: 'Relay Module 5V', desc: 'แยกวงจรไฟต่ำ 5V ออกจากไฟบ้าน 220VAC ของพัดลมอย่างปลอดภัย' }
        ],
        stepByStep: [
            'ต่อสาย DC 5V และ GND เลี้ยง DHT22, Arduino Uno และฝั่ง DC ของ Relay Module ให้ครบ',
            'ต่อสายสัญญาณ DHT22(DATA) → Arduino(D2) และ Arduino(D7) → Relay(IN)',
            'ต่อฝั่ง AC แยกเด็ดขาด: L → Relay(COM), Relay(NO) → พัดลม(L) และ N → พัดลม(N)',
            'เปิดเบรกเกอร์ แล้วเลื่อนแถบอุณหภูมิขึ้น ≥ 30°C สังเกตพัดลมหมุนบนแปลนบ้าน!'
        ],
        safetyTip: 'ตรวจเช็คให้แน่ใจว่าสายไฟบ้าน L/N อยู่เฉพาะฝั่ง COM/NO และตัวพัดลม ไม่ข้ามมาแตะขา 5V, GND หรือ D2/D7'
    },
    smart_security: {
        overview: 'ระบบแจ้งเตือนภัยบ้านอัจฉริยะด้วย ESP32 เชื่อมต่อเซนเซอร์แม่เหล็กประตู (Magnetic Door) และเซนเซอร์แก๊ส/ควัน (MQ-2) เพื่อขับ Active Buzzer และแจ้งเตือนบนแอปทันที',
        whyNeeded: 'เป็นระบบความปลอดภัยพื้นฐานที่ทำงานด้วยไฟต่ำ DC 5V ทั้งหมด ช่วยเตือนเหตุบุกรุกหรือแก๊สรั่วในบ้านได้ทันท่วงที',
        keyParts: [
            { name: 'Magnetic Door Switch', desc: 'สวิตช์แม่เหล็กติดประตูหน้าบ้าน เมื่อประตูถูกเปิดออก หน้าสัมผัสจะปิดส่งสัญญาณเข้า ESP32(D12)' },
            { name: 'Gas Sensor MQ-2', desc: 'ตรวจจับแก๊สหุงต้ม/ควัน เมื่อค่า ≥ 300 ppm จะส่งสัญญาณเข้า ESP32(D14)' },
            { name: 'ESP32 & Buzzer 5V', desc: 'ใช้ตรรกะ OR: ถ้าเกิดเหตุอย่างใดอย่างหนึ่ง (ประตูเปิด หรือ แก๊สรั่ว) จะขับ Buzzer ที่ขา D25 ทันที' }
        ],
        stepByStep: [
            'ต่อไฟเลี้ยง 5V → ESP32(VIN), MQ-2(VCC), Door(COM) และรวม GND เข้ากับ ESP32, MQ-2, Buzzer(-)',
            'ต่อสายสัญญาณ Door(NO) → ESP32(D12) และ MQ-2(DO) → ESP32(D14)',
            'ต่อ ESP32(D25) → Buzzer(+) แล้วเปิดเบรกเกอร์ทดสอบเปิดประตูหรือเพิ่มระดับแก๊ส'
        ],
        safetyTip: 'ระวังการต่อ 5V ชน GND โดยตรงขณะต่อสายรวมไฟเลี้ยงให้เซนเซอร์หลายตัว'
    },
    smart_garden: {
        overview: 'ระบบรดน้ำต้นไม้อัตโนมัติโซนสวนหน้าบ้าน ใช้ ESP32 อ่านค่าจากเซนเซอร์วัดความชื้นในดิน (Soil Moisture) และสั่ง Relay Module เปิดปั๊มน้ำ/สปริงเกอร์ 220VAC เมื่อดินแห้ง',
        whyNeeded: 'ช่วยให้ต้นไม้ไม่ขาดน้ำเมื่อเจ้าของบ้านไม่อยู่หลายวัน และไม่เปิดน้ำทิ้งไว้ให้เปลืองเมื่อดินยังชุ่มชื้นอยู่',
        keyParts: [
            { name: 'Soil Moisture Sensor', desc: 'วัดความชื้นในดิน เมื่อดินแห้ง (≤ 35%) จะส่งสัญญาณไปที่ ESP32(D34)' },
            { name: 'ESP32 DevKit', desc: 'รับสัญญาณจากดินแล้วสั่งขับ Relay Module ผ่านขา D26' },
            { name: 'ปั๊มน้ำ / สปริงเกอร์ 220V', desc: 'ทำงานฝั่ง AC ผ่านหน้าสัมผัส COM/NO ของ Relay Module' }
        ],
        stepByStep: [
            'ต่อไฟเลี้ยง DC 5V และ GND ให้ Soil Moisture, ESP32 และฝั่ง DC ของ Relay Module',
            'ต่อสายสัญญาณ Soil(DO) → ESP32(D34) และ ESP32(D26) → Relay(IN)',
            'ต่อฝั่ง AC: L → Relay(COM), Relay(NO) → ปั๊มน้ำ(L) และ N → ปั๊มน้ำ(N)',
            'เปิดเบรกเกอร์ แล้วลดแถบความชื้นในดินลงต่ำกว่า 35% ดูสปริงเกอร์ฉีดน้ำโซนสวนหน้าบ้าน!'
        ],
        safetyTip: 'งานสวนจริงต้องติดตั้ง Relay Module และจุดต่อไฟ 220VAC ในกล่องกันน้ำ (IP65) แยกออกจากพื้นที่เปียกน้ำ'
    },
    smart_hub: {
        overview: 'โปรเจกต์รวมศูนย์ Smart Home: ใช้ ESP32 บอร์ดเดียวคุม 2 ระบบพร้อมกันผ่าน 2-Channel Relay Module ได้แก่ แอร์ห้องนั่งเล่น (CH1) และไฟทางเดินอัจฉริยะ (CH2)',
        whyNeeded: 'จำลองการทำงานจริงของบ้านอัจฉริยะที่มีหลายเซนเซอร์และหลายเงื่อนไขร่วมกัน (AND Logic: ไฟทางเดินติดเฉพาะตอน "มืด" และ "มีคนเดินผ่าน")',
        keyParts: [
            { name: 'CH1 (DHT22 → แอร์)', desc: 'เมื่ออุณหภูมิ ≥ 28°C ขา D4 จะสั่ง ESP32 เปิด Relay CH1 ผ่านขา D26 เพื่อจ่ายไฟให้แอร์' },
            { name: 'CH2 (LDR + PIR → ไฟทางเดิน)', desc: 'ใช้ตรรกะ AND: ต้องทั้งแสง ≤ 30 Lux (D18) และ PIR ตรวจพบคน (D5) จึงเปิด Relay CH2 ผ่านขา D27' },
            { name: '2-Channel Relay Module', desc: 'แยกฝั่งควบคุม DC (VCC/GND/IN1/IN2) ออกจากหน้าสัมผัส AC สองชุด (C1/NO1 และ C2/NO2)' }
        ],
        stepByStep: [
            'ต่อบัสไฟเลี้ยง DC 5V และ GND ให้ครบทั้ง DHT22, LDR, PIR, ESP32 และ Relay 2CH',
            'ต่อสายสัญญาณ DHT22→D4, LDR→D18, PIR→D5 และต่อ D26→IN1, D27→IN2',
            'ต่อฝั่ง AC: CH1 (L→C1, NO1→AC_L, N→AC_N) และ CH2 (L→C2, NO2→LP_L, N→LP_N)',
            'ทดสอบทั้ง 2 เงื่อนไขบนแถบจำลองเซนเซอร์ ดูแอร์และไฟทางเดินทำงานแยกกันอย่างอิสระ'
        ],
        safetyTip: 'ในวงจรหลายช่องสัญญาณ ระวังสาย L/N ของ CH1 หรือ CH2 ต่อสลับข้ามไปแตะขั้ว DC (VCC/GND/IN1/IN2) ของบอร์ด Relay 2CH'
    },
    smart_tx_3gang: {
        overview: 'SONOFF TX Gen2 (T6-3C-120M) เป็นสวิตช์ผนังกระจกสัมผัสอัจฉริยะ 3 ปุ่มที่รองรับมาตรฐาน Matter (100-240VAC, สูงสุด 10A/ช่อง รวม 16A) ควบคุมหลอดไฟ 3 โซนในบ้านได้ทั้งการแตะหน้าจอและผ่านแอป Smart Home',
        whyNeeded: 'บ้านจริงมักรวมสวิตช์ไฟ 3 ดวงไว้ในบล็อกฝังผนังจุดเดียว การเข้าใจการต่อสวิตช์อัจฉริยะที่ "ต้องใช้สาย Neutral (N)" เป็นทักษะสำคัญที่สุดในการติดตั้ง Smart Switch ของจริง',
        keyParts: [
            { name: 'ขั้ว L IN / N IN', desc: 'ไฟเลี้ยงวงจรสัมผัสและชิป Wi-Fi/Matter ภายในสวิตช์ (ต้องต่อสาย N เสมอ ต่างจากสวิตช์กลไกรุ่นเก่า)' },
            { name: 'ขั้ว L1 / L2 / L3', desc: 'สายมีไฟขาออกแยกอิสระสำหรับคุมหลอดไฟ 3 ห้อง (ห้องนั่งเล่น, ห้องครัว/ทานอาหาร, ระเบียงหน้าบ้าน)' },
            { name: 'หลอดไฟ 3 โซน (220VAC)', desc: 'แต่ละดวงรับไฟจาก L1/L2/L3 และต้องต่อสายกลับ N ให้ครบวงจรทุกดวง' }
        ],
        stepByStep: [
            'ต่อ L → TX_L (L IN) และ N → TX_N (N IN) เพื่อจ่ายไฟเลี้ยงให้สวิตช์ TX Gen2 พร้อมทำงาน',
            'ต่อสายขาออก L1 → ไฟห้องนั่งเล่น(L), L2 → ไฟห้องครัว(L), L3 → ไฟระเบียงหน้าบ้าน(L)',
            'ต่อสาย Neutral (N) เข้าที่ขั้ว N ของหลอดไฟทั้ง 3 ดวง (LIV_N, KIT_N, POR_N)',
            'เปิดเบรกเกอร์ แล้วลองแตะปุ่มสัมผัสทั้ง 3 ปุ่มบนหน้ากากกระจก TX Gen2 ดูไฟติด-ดับทีละห้องบนแปลนบ้าน!'
        ],
        safetyTip: 'ระวังอย่าต่อ L IN ชน N IN โดยตรง และอย่าใช้สวิตช์คุมโหลดเกิน 10A ต่อช่อง หรือเกิน 16A รวมทั้ง 3 ช่อง (PC+Glass Panel)'
    },
    sonoff_minir4_bed: {
        overview: 'SONOFF MINIR4 (MINI Extreme) คือโมดูล Smart Relay Wi-Fi ขนาดจิ๋วที่ออกแบบมาให้ซ่อนหลังสวิตช์ผนังเดิมได้ ทำให้เจ้าของบ้านยังคงกดสวิตช์จริงหน้าห้องนอน 1 ได้ตามปกติ และยังสั่งเปิด-ปิดผ่านแอปมือถือได้ด้วย',
        whyNeeded: 'เหมาะสำหรับบ้านที่อยากอัปเกรดเป็น Smart Home โดยไม่ทิ้งสวิตช์ผนังเดิม และไม่ต้องเดินสายควบคุมแบบ Arduino/ESP32',
        keyParts: [
            { name: 'ขั้ว L IN / N IN / L OUT', desc: 'ฝั่งไฟบ้าน 220VAC เลี้ยงโมดูลและจ่ายออกไปหลอดไฟห้องนอน 1' },
            { name: 'ขั้ว S1 / S2 (Dry Contact)', desc: 'ต่อเข้ากับสวิตช์ผนังเดิมแบบหน้าสัมผัสแห้ง ไม่มีไฟ 220V ออกมาที่ปุ่มกด' },
            { name: 'หลอดไฟห้องนอน 1', desc: 'รับไฟจาก L OUT และต่อกลับสาย N ให้ครบวงจร' }
        ],
        stepByStep: [
            'ต่อไฟบ้าน 220VAC เข้าที่ L IN และ N IN ของ MINIR4',
            'ต่อสายขาออก L OUT ไปที่หลอดไฟห้องนอน 1 (B1_L) และต่อสาย N เข้าหลอด (B1_N)',
            'ต่อสวิตช์ผนังเดิม (SW_1, SW_2) เข้ากับขั้ว S1 และ S2 ของ MINIR4',
            'เปิดเบรกเกอร์ แล้วลองสั่งเปิด-ปิดไฟห้องนอน 1 ทั้งจากแอปและปุ่มสวิตช์ผนัง'
        ],
        safetyTip: 'ห้ามนำสายไฟบ้าน L หรือ N มาต่อเข้าขั้ว S1/S2 เด็ดขาด เพราะอาจทำให้วงจรรับสัญญาณภายใน MINIR4 เสียหายทันที'
    },
    tuya_curtain_bed2: {
        overview: 'Tuya Smart Curtain Switch เป็นสวิตช์ควบคุมมอเตอร์ม่านไฟฟ้าแบบสำเร็จรูป รองรับคำสั่ง OPEN / STOP / CLOSE ทั้งจากหน้าสัมผัสและแอป Tuya Smart / Smart Life',
        whyNeeded: 'ช่วยให้ตั้งเวลาเปิดม่านรับแสงแดดตอนเช้าและปิดม่านตอนค่ำในห้องนอน 2 ได้อัตโนมัติโดยไม่ต้องเขียนโปรแกรม',
        keyParts: [
            { name: 'Tuya Curtain Switch', desc: 'ต้องต่อไฟเลี้ยง L IN และ N IN แล้วเลือกจ่ายไฟออกเฉพาะขา OPEN หรือ CLOSE (ไม่จ่ายพร้อมกัน)' },
            { name: 'มอเตอร์ม่าน (3 สาย)', desc: 'มีขั้ว OPEN, CLOSE และ Neutral (N) ร่วมสำหรับหมุนกลับทิศทาง' }
        ],
        stepByStep: [
            'ต่อ L → CUR_L และ N → CUR_N เพื่อให้สวิตช์ม่านทำงานได้',
            'ต่อ CUR_OP → M_OP (สายเปิด), CUR_CL → M_CL (สายปิด) และ N → M_N (สายร่วม)',
            'เปิดเบรกเกอร์ แล้วกดปุ่ม OPEN / STOP / CLOSE ดูม่านหน้าต่างห้องนอน 2 ขยับจริง!'
        ],
        safetyTip: 'ห้ามต่อขา OPEN และ CLOSE เข้าหากันโดยตรง เพราะจะทำให้มอเตอร์ม่านลัดวงจรขดลวดเสียหาย'
    },
    sonoff_pow_bath: {
        overview: 'SONOFF POWR320D เป็น Smart Relay กำลังสูง (20A) ที่มีหน้าจอ LCD วัดกำลังไฟฟ้า (W), แรงดัน (V) และกระแส (A) แบบเรียลไทม์ เหมาะสำหรับคุมโหลดหนักอย่างเครื่องทำน้ำอุ่นในห้องน้ำ',
        whyNeeded: 'เครื่องทำน้ำอุ่น 3,500W กินกระแส ~15.9A ไม่สามารถใช้สวิตช์ไฟธรรมดา 10A ได้ การใช้ POWR320D ช่วยป้องกันโอเวอร์โหลดและช่วยตรวจสอบค่าไฟได้จริง',
        keyParts: [
            { name: 'POWR320D (20A)', desc: 'มีขั้วทั้ง L IN / N IN และ L OUT / N OUT เพื่อให้วงจรวัดกระแสทำงานแม่นยำ' },
            { name: 'เครื่องทำน้ำอุ่น 3,500W', desc: 'โหลดความร้อนกำลังสูงในห้องน้ำ ต้องใช้เบรกเกอร์และ RCCB กันดูดร่วมด้วยเสมอ' }
        ],
        stepByStep: [
            'ต่อไฟบ้าน 220VAC เข้าที่ PW_LIN และ PW_NIN',
            'ต่อขาออกผ่านมิเตอร์ PW_LOUT → HT_L และ PW_NOUT → HT_N',
            'เปิดเบรกเกอร์แล้วกดเปิดผ่านแอป สังเกตค่ากำลังไฟสด (3,500 W • 15.9 A) บนหน้าปัด!'
        ],
        safetyTip: 'งานติดตั้งเครื่องทำน้ำอุ่นจริงต้องเดินสายดิน (G) และมีเครื่องตัดไฟรั่ว (RCBO/RCCB 30mA) ทุกครั้งเพื่อความปลอดภัยสูงสุด'
    },
    tuya_leak_laundry: {
        overview: 'ระบบป้องกันน้ำรั่วในลานซักล้าง ใช้เซนเซอร์ Tuya Water Leak (Zigbee/Wi-Fi) จับคู่อัตโนมัติ (Smart Scene) กับ Tuya Smart Plug 16A เพื่อตัดไฟเครื่องซักผ้าทันทีที่พบน้ำรั่ว',
        whyNeeded: 'ลดความเสี่ยงไฟดูดและเครื่องใช้ไฟฟ้าเสียหายเมื่อท่อน้ำเครื่องซักผ้าหลุดหรือแตกในโซนลานซักล้างหลังบ้าน',
        keyParts: [
            { name: 'Tuya Smart Plug 16A', desc: 'ทำหน้าที่เป็นหน้าสัมผัสปกติปิด (NC) จ่ายไฟให้เครื่องซักผ้าในภาวะปกติ และตัดไฟเมื่อเกิดเหตุน้ำรั่ว' },
            { name: 'Tuya Water Leak Sensor', desc: 'วางที่พื้นใกล้ท่อน้ำทิ้ง เมื่อน้ำสัมผัสขั้วโลหะจะส่งแจ้งเตือนเข้าแอปและสั่งตัดไฟปลั๊กทันที' }
        ],
        stepByStep: [
            'ต่อ L → PL_LIN และ N → PL_NIN เพื่อเลี้ยงปลั๊กอัจฉริยะ',
            'ต่อ PL_LOUT → เครื่องซักผ้า (WM_L) และ N → WM_N',
            'เปิดเบรกเกอร์ (เครื่องซักผ้าทำงานปกติ) แล้วกดปุ่มจำลองน้ำรั่ว ดูระบบตัดไฟอัตโนมัติ!'
        ],
        safetyTip: 'ควรยกปลั๊กอัจฉริยะและจุดต่อไฟขึ้นสูงจากพื้นอย่างน้อย 30–50 ซม. เพื่อไม่ให้น้ำที่รั่วเข้าถึงตัวปลั๊กโดยตรง'
    },
    sonoff_garage_gate: {
        overview: 'ปิดท้ายบ้านทั้งหลังด้วย SONOFF Dual Smart Relay (2-CH) เพื่อควบคุมทั้งไฟที่จอดรถ (CH1) และมอเตอร์ประตูรั้วไฟฟ้าหน้าบ้าน (CH2) ผ่านแอปมือถือได้จากในรถ',
        whyNeeded: 'เพิ่มความสะดวกและความปลอดภัยเวลาขับรถกลับบ้านตอนกลางคืนหรือฝนตก ไม่ต้องลงจากรถมากดสวิตช์เอง',
        keyParts: [
            { name: 'SONOFF Dual (2-CH)', desc: 'แยกจ่ายไฟขาออกอิสระ 2 ช่อง (O1 = ไฟโรงรถ, O2 = ประตูรั้วไฟฟ้า)' },
            { name: 'ไฟที่จอดรถ & ประตูรั้ว', desc: 'ต่อสาย N ร่วมกลับมายังแหล่งจ่ายให้ครบวงจรทั้ง 2 โหลด' }
        ],
        stepByStep: [
            'ต่อไฟเลี้ยง L → DL_L และ N → DL_N เข้าที่ SONOFF Dual',
            'ต่อ CH1: DL_O1 → GL_L และ N → GL_N (ไฟที่จอดรถ)',
            'ต่อ CH2: DL_O2 → GT_L และ N → GT_N (มอเตอร์ประตูรั้วไฟฟ้า)',
            'เปิดเบรกเกอร์ แล้วลองสั่งเปิดไฟโรงรถและเปิดประตูรั้วหน้าบ้านบนแปลนบ้าน!'
        ],
        safetyTip: 'ควรติดตั้งสวิตช์และกล่องควบคุมโรงรถในจุดที่กันฝนสาดได้ (กล่องกันน้ำ IP65)'
    }
};

function getLessonGuide(lessonId) {
    return LESSON_GUIDES[lessonId] || null;
}

// <<< src/core/lesson_guides.js <<<

// >>> src/core/bom.js >>>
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

// <<< src/core/bom.js <<<

// >>> src/core/troubleshoot.js >>>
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

// <<< src/core/troubleshoot.js <<<

// >>> src/core/circuit_solver.js >>>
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

// <<< src/core/circuit_solver.js <<<

// >>> src/ui/workbench_svg.js >>>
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

// <<< src/ui/workbench_svg.js <<<

// >>> src/ui/floorplan_svg.js >>>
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

// <<< src/ui/floorplan_svg.js <<<

// >>> src/ui/app.js >>>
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

// <<< src/ui/app.js <<<
