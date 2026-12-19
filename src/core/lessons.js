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
