# HANDOFF — SmartHome_IoT_Sim

เอกสารส่งต่องานสำหรับคุยต่อในเซสชันหน้า อัปเดตล่าสุด: 2026-12-19

## 1. สถานะทั้ง 2 โปรเจกต์
- **`d:\www\MotorControl_Sim`** (commit ล่าสุด `2498bfb`, push ขึ้น `origin/main` แล้ว)
  - หลักสูตรครบ **16/16 บทเรียน** (`01–16`), คู่มือความรู้พื้นฐาน 16 บท, แอนิเมชันทิศทางกระแสฝั่ง `L`, compact dropdown + search, auto-trip เมื่อ `L-N` short, wiring notices, troubleshoot 5 ตัวเลือก, `schemaVersion` + multi-tab warning, แก้สีพื้นหลัง modal แล้ว (`--surface` / `--surface-2`)
  - เทสต์ผ่าน **49/49** (`npm run check`)
  - **ข้อควรจำก่อนให้นักเรียนใช้จริง:** เปลี่ยน `TEACHER_MODE_DEFAULT` ใน `src/ui/app.js` จาก `true` → `false`

- **`d:\www\SmartHome_IoT_Sim`** (เสร็จ **เฟส 1, 2, 3 & Whole-Home SONOFF/Tuya Catalog** ครบ **14 บทเรียน `01–14`**, push ขึ้น `origin/main` แล้ว: `https://github.com/surakchatketniam-a11y/SmartHome_IoT_Sim.git`)
  - สถาปัตยกรรมเดียวกับ `MotorControl_Sim`: ไม่ใช้ ES modules (`var`/`function` ระดับบนสุด), `escapeHtml`, `node scripts/build.cjs`, `node --test`, Dark/Light mode, `prefers-reduced-motion`
  - มี **แปลนบ้านชั้นเดียวมาตรฐานประจำชุดฝึก** (`src/ui/floorplan_svg.js`, `viewBox="0 0 760 560"`): 2 ห้องนอน, 1 ห้องน้ำ, 1 ห้องนั่งเล่น, 1 ห้องครัว/ทานอาหาร, ลานซักล้าง, ที่จอดรถ, ระเบียงหน้าบ้าน, สวนรอบบ้าน + แสดงผลสดของอุปกรณ์ IoT ทุกบทเรียน (01–08)
  - **AC/DC Mixed Circuit Solver** ตรวจจับ `L-N Short`, `5V-GND Short`, **ป้องกันต่อไฟ 220VAC ข้ามเข้าฝั่ง DC/Arduino/ESP32**, รองรับโหลด DC (`alarmBuzzer`) และตรรกะ `AND` (`PIR + LDR`)
  - **เฟส 3 ครบแล้ว:** แอนิเมชันทิศทางกระแส/สัญญาณบนแผงต่อสาย, โหมดฝึกซ่อมบำรุง (Troubleshooting ครบ 8 บท), และห้องเครื่องมือ / รายการอุปกรณ์ (BOM Cart พร้อมคัดลอก & Export CSV)
  - มี `vercel.json` (`outputDirectory: "."`) พร้อม deploy บน Vercel
  - รันเซิร์ฟเวอร์ได้ที่ `npm run serve` (`http://localhost:8126`)
  - เทสต์ผ่าน **13/13** (`npm run check`)

### มาตรฐานแปลนบ้านประจำชุดฝึก (ห้ามเปลี่ยนผังหลัก)
ทุกบทเรียนต่อจากนี้ (09+) ใช้แปลนบ้านหลังเดียวกัน (`viewBox="0 0 760 560"`) และต่อยอดติดตั้งอุปกรณ์ตามห้องจริง:
| โซน / ห้อง | อุปกรณ์ที่ติดตั้งแล้ว (01–08) | แนวทางต่อยอด (09+) |
| :--- | :--- | :--- |
| **ห้องนั่งเล่น** | ไฟเพดาน, แอร์ (`AC`), พัดลม (`FAN`), อุณหภูมิ | ม่านอัจฉริยะ, IR รีโมททีวี |
| **ห้องครัว / ทานอาหาร** | เซนเซอร์แก๊ส MQ-2 ข้างเตาแก๊ส | พัดลมดูดควัน, ไฟใต้ตู้ครัว, ปลั๊กอัจฉริยะ |
| **ระเบียงหน้าบ้าน / ทางเดิน** | ไฟหน้าบ้าน, ประตูบานเลื่อน (`Door`), ไซเรน, `PIR`, `LDR` | กริ่งประตูอัจฉริยะ, กล้องหน้าบ้าน |
| **โถงกลาง (ผนัง)** | ตู้ควบคุมไฟฟ้า **DB Panel** (`PWR`, `RLY`/`C1`, `K1`/`T1`/`C2`/`ALM`) | มิเตอร์พลังงาน `PZEM-004T` |
| **ห้องนอน 1 / ห้องนอน 2** | เฟอร์นิเจอร์ครบ พร้อมรองรับบทใหม่ | ไฟหัวเตียง 2 ทาง (Two-way), แอร์ห้องนอน |
| **ห้องน้ำ / ลานซักล้าง** | สุขภัณฑ์ & ลานซักล้าง พร้อมรองรับบทใหม่ | พัดลมระบายอากาศ, เซนเซอร์น้ำรั่ว, เครื่องทำน้ำอุ่น |
| **ที่จอดรถ** | รถยนต์ & ประตูรั้วหน้าบ้าน | ประตูรั้วไฟฟ้า, ไฟโรงรถอัตโนมัติ, EV Charger |
| **สวนรอบบ้าน** | ปั๊มน้ำ / สปริงเกอร์ 3 จุด, Soil Moisture | ไฟทางเดินโซลาร์/LDR, ถังพักน้ำ |

## 2. บทเรียนที่มีแล้วใน `SmartHome_IoT_Sim` (เฟส 1–2: 01–08)
| บท | ID | ระดับ | อุปกรณ์หลัก |
| :---: | :--- | :---: | :--- |
| 01 | `smart_lamp` | Basic | Sonoff / Tuya Smart Relay (220VAC) → ไฟห้องนั่งเล่น + แอปมือถือ |
| 02 | `smart_timer` | Basic | Selector (`MAN/OFF/AUTO`) + Smart Relay + Timer `T1` → ไฟทางเดิน |
| 03 | `smart_ac_mag` | Basic | Selector + Smart Relay + Temp Sensor `TS1` + **Magnetic `K1`** → แอร์ห้องนั่งเล่น |
| 04 | `smart_fan_auto` | Intermediate | **Arduino Uno (5V)** + LDR Light Sensor + Relay Module → ไฟทางเดิน 220VAC |
| 05 | `smart_dht_fan` | Intermediate | **Arduino Uno (5V)** + DHT22 + Relay Module → พัดลมห้องนั่งเล่น 220VAC |
| 06 | `smart_security` | Intermediate | **ESP32 (5V DC)** + Magnetic Door + Gas MQ-2 + Buzzer + แจ้งเตือนบนแอป/แปลนบ้าน |
| 07 | `smart_garden` | Intermediate | **ESP32 (5V DC)** + Soil Moisture + Relay Module → ปั๊มน้ำ/สปริงเกอร์โซนสวน |
| 08 | `smart_hub` | Advanced | **ESP32 Hub** + DHT22 + PIR + LDR + Relay 2CH → แอร์ (CH1) + ไฟทางเดิน (CH2) |
| 09 | `smart_tx_3gang` | Basic | **SONOFF TX Gen2 3-Gang (Matter)** (ต้องใช้สาย N) → ไฟห้องนั่งเล่น (L1), ห้องครัว (L2), ระเบียงหน้าบ้าน (L3) |
| 10 | `sonoff_minir4_bed` | Basic | **SONOFF MINIR4** + สวิตช์ผนังเดิม (`S1/S2`) → ไฟห้องนอน 1 |
| 11 | `tuya_curtain_bed2` | Basic | **Tuya Smart Curtain Switch** (`OPEN/STOP/CLOSE`) → ม่านห้องนอน 2 |
| 12 | `sonoff_pow_bath` | Basic | **SONOFF POWR320D (20A Power Meter)** → เครื่องทำน้ำอุ่นห้องน้ำ (`3,500W`) |
| 13 | `tuya_leak_laundry` | Basic | **Tuya Water Leak Sensor + Smart Plug 16A** → ตัดไฟเครื่องซักผ้าลานซักล้างอัตโนมัติ |
| 14 | `sonoff_garage_gate` | Basic | **SONOFF Dual (2-CH)** → ไฟที่จอดรถ (CH1) + ประตูรั้วไฟฟ้า (CH2) |

## 3. โครงสร้างไฟล์ `d:\www\SmartHome_IoT_Sim`
- `scripts/build.cjs` — รวม 9 โมดูลเป็น `src/bundle.js` (ต้องเพิ่มไฟล์ใหม่ใน `sourceFiles`)
- `scripts/serve.cjs` — เซิร์ฟเวอร์พอร์ต `8126`
- `vercel.json` — ตั้งค่า `outputDirectory: "."` สำหรับ Vercel
- `src/core/formatters.js` — `escapeHtml`
- `src/core/lessons.js` — ข้อมูลบทเรียน `LESSONS`
- `src/core/lesson_guides.js` — คู่มือความรู้พื้นฐานผู้เริ่มต้น
- `src/core/bom.js` — รายการอุปกรณ์จริง (BOM Cart) + CSV export
- `src/core/troubleshoot.js` — โจทย์ฝึกซ่อมบำรุงครบ 8 บท
- `src/core/circuit_solver.js` — Pure AC/DC solver, safety check, auto-grader
- `src/ui/workbench_svg.js` — แผงต่อสายแยกฝั่ง AC/DC + แอนิเมชันทิศทางกระแส/สัญญาณ
- `src/ui/floorplan_svg.js` — แปลนบ้านภาพตัดมองจากด้านบน
- `src/ui/app.js` — หน้าแรก + หน้าแล็บ + แอปมือถือเสมือน + แถบจำลองเซนเซอร์ + โหมดฝึกซ่อม + BOM Modal
- `styles/app.css` — ธีม Dark/Light (`--surface` / `--surface-2`)
- `tests/circuit_solver.test.cjs` — เทสต์ 11 ตัว

## 4. สถานะถัดไป / Backlog บทเรียนที่จะเพิ่ม
- **บทที่ 15 (จดไว้รอทำ):** **SONOFF MINI DUO-L (`MINI-ZB2GS-L`)** — สวิตช์ Zigbee 2 ช่อง แบบ **No Neutral Required** (`L | L | L | L1 | L2 | S1 | S2`)
  - ขั้ว `L` 3 ช่องเชื่อมถึงกันภายในเป็นบัสจัมป์ไฟมีไฟ (ไม่ต้องใช้ลูกเต๋าแยก)
  - **2 โหมดการต่อ:** สวิตช์ทางเดียว 2 ชุด (1-Way × 2) และสวิตช์ 2 ทาง 2 ชุด (2-Way × 2)
  - **สเปกสำคัญ:** Zigbee `IEEE 802.15.4`, Min load `3W`, Rating `8A/gang` (รวม `12A` MAX), LED `300W/gang` (รวม `600W@240V`)
  - **ข้อควรระวัง:** ไม่รองรับ Smart Bulb และไม่รองรับโหลดเหนี่ยวนำ (เช่น พัดลม/มอเตอร์)
- โปรเจกต์ครบทั้งเฟส 1, 2, 3 และชุด Whole-Home SONOFF/Tuya (01–14) พร้อมใช้งานจริงแล้ว สามารถปรับราคา/สเปกใน `src/core/bom.js` ได้ตามอุปกรณ์ที่ใช้สอนจริง
