# HANDOFF — SmartHome_IoT_Sim

เอกสารส่งต่องานสำหรับคุยต่อในเซสชันหน้า อัปเดตล่าสุด: 2026-12-19

## 1. สถานะทั้ง 2 โปรเจกต์
- **`d:\www\MotorControl_Sim`** (commit ล่าสุด `2498bfb`, push ขึ้น `origin/main` แล้ว)
  - หลักสูตรครบ **16/16 บทเรียน** (`01–16`), คู่มือความรู้พื้นฐาน 16 บท, แอนิเมชันทิศทางกระแสฝั่ง `L`, compact dropdown + search, auto-trip เมื่อ `L-N` short, wiring notices, troubleshoot 5 ตัวเลือก, `schemaVersion` + multi-tab warning, แก้สีพื้นหลัง modal แล้ว (`--surface` / `--surface-2`)
  - เทสต์ผ่าน **49/49** (`npm run check`)
  - **ข้อควรจำก่อนให้นักเรียนใช้จริง:** เปลี่ยน `TEACHER_MODE_DEFAULT` ใน `src/ui/app.js` จาก `true` → `false`

- **`d:\www\SmartHome_IoT_Sim`** (เสร็จ **เฟส 1, 2 & 3** ครบ 8 บทเรียน `01–08`, push ขึ้น `origin/main` แล้ว: `https://github.com/surakchatketniam-a11y/SmartHome_IoT_Sim.git`)
  - สถาปัตยกรรมเดียวกับ `MotorControl_Sim`: ไม่ใช้ ES modules (`var`/`function` ระดับบนสุด), `escapeHtml`, `node scripts/build.cjs`, `node --test`, Dark/Light mode, `prefers-reduced-motion`
  - มี **แปลนบ้านภาพตัดมองจากด้านบน (Top-Down Floor Plan)** แสดงไฟเรืองแสง, แอร์พ่นลมเย็น, พัดลมหมุน, ประตูเปิด/ปิด, สัญญาณเตือนแก๊สรั่ว/ไซเรน, สปริงเกอร์รดน้ำโซนสวน, กลางวัน/กลางคืน, ตู้ควบคุม DB Panel และแถบเตือนอันตราย
  - **AC/DC Mixed Circuit Solver** ตรวจจับ `L-N Short`, `5V-GND Short`, **ป้องกันต่อไฟ 220VAC ข้ามเข้าฝั่ง DC/Arduino/ESP32**, รองรับโหลด DC (`alarmBuzzer`) และตรรกะ `AND` (`PIR + LDR`)
  - **เฟส 3 ครบแล้ว:** แอนิเมชันทิศทางกระแส/สัญญาณบนแผงต่อสาย, โหมดฝึกซ่อมบำรุง (Troubleshooting ครบ 8 บท), และห้องเครื่องมือ / รายการอุปกรณ์ (BOM Cart พร้อมคัดลอก & Export CSV)
  - มี `vercel.json` (`outputDirectory: "."`) พร้อม deploy บน Vercel
  - รันเซิร์ฟเวอร์ได้ที่ `npm run serve` (`http://localhost:8126`)
  - เทสต์ผ่าน **11/11** (`npm run check`)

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

## 4. สถานะถัดไป
- โปรเจกต์ครบทั้งเฟส 1, 2 และ 3 พร้อมใช้งานจริงแล้ว สามารถต่อยอดเพิ่มบทเรียน 09+ หรือปรับราคา/สเปกใน `src/core/bom.js` ได้ตามอุปกรณ์ที่ใช้สอนจริง
