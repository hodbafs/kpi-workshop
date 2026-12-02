# HANDOFF — BAFS KPI Workshop 2027

เอกสารส่งต่องานฉบับนี้สรุปสถาปัตยกรรม ความคืบหน้าล่าสุด (อัปเดต **2026-11-26**) การตัดสินใจ โครงสร้างไฟล์ และการตั้งค่าทั้งหมดของโปรเจกต์ **BAFS KPI Workshop 2027** เพื่อใช้เปิดงานต่อในแชทใหม่หรือบนเครื่องใหม่ได้ทันทีโดยไม่เสียบริบท

---

## 1. ภาพรวมโปรเจกต์ (Project Overview)

- **ชื่องาน / Theme หลัก:** **`ONE HEART, SHARED SKY`** — *BAFS KPI Workshop 2027*
- **เป้าหมายระบบปัจจุบัน:**
  1. ให้ผู้บริหารทั้ง **16 ท่าน** (อ้างอิงรายชื่อล่าสุดจากแท็บ `Directors_Master` ใน Google Sheet) กรอก **Pre-work Questionnaire 3 ข้อ (แบบ Give & Take)** ออนไลน์
  2. บันทึก Log คำตอบลง **Google Sheet** แบบ Real-time ผ่าน Google Apps Script (`Code.gs`)
  3. รองรับ **โหมดนำเสนอผู้บริหาร (`?demo=1` / ปุ่ม `โหมดนำเสนอ (จำลอง)`)** ที่บรรจุข้อมูลจำลอง Give & Take ครบ **16/16 ฝ่าย** ไว้ในหน่วยความจำเพื่อให้เห็นภาพการนำไปใช้งานจริงโดยไม่กระทบฐานข้อมูลจริง (`0/16`)
  4. เมื่อทุกฝ่ายส่งครบ (หรือเปิดโหมดนำเสนอ / ดูตัวอย่าง) ให้แสดง **Give & Take Spider Map + Live Board (Tab 2)** พร้อมคู่มือภาพ SVG 3 ช่อง และ **ตารางเชื่อมโยง 16×16 + การจัดกลุ่มโต๊ะ 3 กลุ่ม (Tab 3)**
- **รูปแบบเทคโนโลยี:** Single-file Standalone HTML (`index.html`, Vanilla HTML/CSS/JS, ไม่มี Dependency ภายนอก, ฝังโลโก้ BAFS เป็น Base64) + `localStorage` สำรองในเครื่อง + Google Apps Script (`Code.gs`) เชื่อม Google Sheets

---

## 2. โครงสร้างไฟล์ในโฟลเดอร์ปัจจุบัน

โฟลเดอร์งาน (OneDrive):
`c:\Users\110891\OneDrive - BAFS\Thanakrit (Mann)\Shared Documents - BAFS-HZ - BAFS-HOD\BAFS-HOD\10_HOD Team Project\N'Mann\KPI Workshop 2027`

| ไฟล์ | บทบาท / สถานะ | หมายเหตุสำคัญ |
| :--- | :--- | :--- |
| `index.html` | **ไฟล์เว็บแอปหลัก** | ดีไซน์ Aviation Cockpit Editorial (`ONE HEART, SHARED SKY`), ฝัง Web App URL + โหมดนำเสนอข้อมูลจำลอง `16/16` (`?demo=1`) พร้อมใช้งาน |
| `google-apps-script/Code.gs` | **Backend API สำหรับ Google Sheet** | รองรับ `doGet(?api=summary)` และ `doPost(submitPrework / submitCanvas)` |
| `20261117 KPI workshop proposal.pdf` | เอกสาร Proposal ต้นฉบับ (10 หน้า) | รายละเอียด Agenda, Scope กลยุทธ์, Pre-work 6 ข้อ, Corporate KPIs 2027 |
| `20261120_Name list of directors.xlsx` | ไฟล์รายชื่อผู้บริหารต้นฉบับ | *หมายเหตุ:* รายชื่อล่าสุดถูกอัปเดตต่อใน Google Sheet แท็บ `Directors_Master` (เปลี่ยน `MD` เป็น `MX`) — *ห้ามใช้* `Sheet1` |
| `BAFS LOGO-02.png` | โลโก้ BAFS ต้นฉบับ | ฝังแบบ Base64 ลงใน `index.html` เรียบร้อยแล้ว |
| `HANDOFF.md` | เอกสารส่งต่องานฉบับนี้ | อัปเดตสถานะล่าสุดถึง 2026-11-25 |

---

## 3. รายชื่อผู้บริหาร 16 ท่าน (อัปเดตตาม `Directors_Master` และเรียง `A–Z` ในแอป)

ระบบใช้รหัสฝ่าย (`Dept`) เป็นตัวอ้างอิงหลัก 16 รหัส (อัปเดตล่าสุด: **ถอด `MD` ออก และเพิ่ม `MX` เข้ามาแทน** และเรียง **`A–Z` ครบทุกหน้าจอใน `index.html`** คือ `AZ, BZ, DZ, EE, EF, FA, FF, HZ, MC, MG, MI, MQ, MS, MX, RZ, TZ`):

- **สาย Operation (5 ฝ่าย):**
  - `AZ` — Mr Kanit Seetong (*Director - Suvarnabhumi Aviation Refuelling*)
  - `DZ` — Miss Suwanna Faktim (*Director - Suvarnabhumi Airport Depot*)
  - `MQ` — Miss Katecharin Khangrit (*Quality Safety Health and Environment Director*)
  - `RZ` — Miss Yuphadee Tongaroonsri (*Director - Donmueang & Regional Airport*)
  - `TZ` — Mr Nattapol Narkuam (*Director - Technical*)
- **สาย Back Office (11 ฝ่าย):**
  - `BZ` — Mrs Sumkaeo Niyamanusorn (*Business Development & Marketing Director*)
  - `EE` — Mr Gritt Madisara (*BAFS Group Academy Director*)
  - `EF` — Mr Jaksanit Kritsaadjai (*Vice President Corporate Accounting & Finance*)
  - `FA` — Miss Theerata Thornjaroensri (*Corporate Accounting Director*)
  - `FF` — Miss Rawinda Punnahitanon (*Corporate Finance Director*)
  - `HZ` — Mr Anawat Kiatfuengfoo (*People Affairs Director*)
  - `MC` — Mr Pich Phanomvan Na Ayudhya (*Assistant Corporate Communication Director*)
  - `MG` — Mr Wirun Suwanno (*Corporate Governance and Administration Director*)
  - `MI` — Miss Prapaporn Proybamrung (*Internal Audit Director*)
  - `MS` — Miss Panita Promnart (*Strategy and Sustainability Director*)
  - `MX` — Miss Sophaphan Ruatreo (*Assistant President’s Office Director*)

---

## 4. รายละเอียด Google Sheet & Apps Script

- **บัญชี Google ที่เชื่อมใช้งาน:** `thanakrit.hsmann@gmail.com` (เชื่อมต่อผ่านปลั๊กอิน `gsheets`)
- **ชื่อ Spreadsheet:** `BAFS KPI Workshop 2027 — Pre-work & Canvas Log`
- **Spreadsheet ID:** `1Xw-X5XuvFT0S4KBONULqixcM7U1M3atZGOnYu-tUc24`
- **URL เปิดดูชีต:** `https://docs.google.com/spreadsheets/d/1Xw-X5XuvFT0S4KBONULqixcM7U1M3atZGOnYu-tUc24/edit?gid=0#gid=0`
- **Timezone:** `Asia/Bangkok`
- **โครงสร้าง 4 ชีตภายใน (อัปเดตหัวคอลัมน์ล่าสุดแล้วเมื่อ 2026-11-25):**
  1. `Prework_Log` (`sheetId: 0`): เก็บ Audit Log แบบ Append-only (12 คอลัมน์; อัปเดตคอลัมน์ `I1:J1` เป็น `4. Impact Type (Auto)` และ `4. Our Impact on Others` ให้ตรงกับฟอร์มใหม่แล้ว — *ทดสอบส่ง End-to-End และลบแถวทดสอบเรียบร้อย ปัจจุบันมีเฉพาะหัวตาราง พร้อมรับข้อมูลจริง `0/16` ฝ่าย*)
  2. `Latest_16_Summary` (`sheetId: 679752904`): มีครบ 16 แถว (`EF`–`MX`) อัปเดตหัวคอลัมน์ `K1:L1` เป็น `4. Impact Type (Auto)` และ `4. Our Impact on Others` และรีเซ็ตสถานะทุกฝ่าย (`AZ` รวมถึง `BZ`) เป็น `Pending` (`0/16`) เรียบร้อยแล้ว
  3. `Directors_Master` (`sheetId: 2127456439`): ตารางรายชื่ออ้างอิง 16 ท่านล่าสุด (`EF`–`MX`)
  4. `KPI_Canvas_Log` (`sheetId: 2095679420`): ชีตสำรองเก็บผล Canvas

### สถานะการเชื่อมต่อปัจจุบัน (Production Ready!)
- **สถานะ:** **`เชื่อมต่อ Google Sheet แล้ว`** — ฝัง Web App URL ถาวรลงใน `DEFAULT_APPS_SCRIPT_URL` ของ `index.html` (บรรทัด **1501**) เรียบร้อยแล้ว และแอปจะเรียก `syncFromGoogleSheet()` อัตโนมัติเมื่อเปิดหน้าเว็บ
- **Web App URL ที่ใช้งาน:** `https://script.google.com/macros/s/AKfycbxcmMTW5gtelBXXUCFHTVxQaZKmKb1Hl6YDthbAw4H9XAm6__EAkBjtED-WISJscg7O/exec`
- **ผลการทดสอบ End-to-End (2026-11-25):** ทดสอบ `GET (?api=summary)` และ `POST (submitPrework)` สำหรับฝ่าย `AZ` สำเร็จ ยืนยันว่าข้อมูลเข้าทั้ง `Prework_Log` และ `Latest_16_Summary` จริง แล้วลบข้อมูลทดสอบกลับเป็น `Pending` (`0/16`) เรียบร้อย
- **หมายเหตุกรณีต้องการเปลี่ยน URL ในอนาคต:**
  - แก้ไข `DEFAULT_APPS_SCRIPT_URL` ใน `index.html` (บรรทัด **1501**)
  - หรือเปิดเมนู **`สำหรับผู้จัดงาน`** มุมขวาบนของ `index.html` &rarr; **`ตั้งค่าการเชื่อมต่อ`** &rarr; วาง URL &rarr; บันทึก
  - หรือส่ง URL ผ่าน Query String: `index.html?api=https://script.google.com/macros/s/.../exec`

---

## 5. ความสามารถล่าสุดของ `index.html` (อัปเดต UI & Give & Take 2026-11-26)

1. **Top Utility Bar & เมนูผู้จัดงาน:**
   - โลโก้ BAFS + Theme **`ONE HEART, SHARED SKY`** (`BAFS KPI Workshop 2027`) + ปุ่มสลับ **`โหมดนำเสนอ (จำลอง)`** (รองรับ `?demo=1` สำหรับโชว์ข้อมูลจำลอง 16/16 โดยไม่เขียนลง Google Sheet) + สถานะการเชื่อมต่อ + เมนู **`สำหรับผู้จัดงาน`** (รวม `ดึงข้อมูลล่าสุด`, `ส่งออก CSV`, `พิมพ์รายงานสรุป`, `ตั้งค่าการเชื่อมต่อ`, `ล้างข้อมูลในเครื่อง`)
2. **Tab 1 (`#tab-input`): `01 แบบสำรวจล่วงหน้า`**
   - **Aviation Cockpit Hero Banner:** พื้นหลัง Deep Navy พร้อมวงแหวนความคืบหน้า (`0/16` / `16/16`) และแถบสถานะรายฝ่าย 16 ปุ่ม (`AZ`–`TZ`) กดข้ามไปยังฝ่ายนั้นได้ทันที
   - **ฟอร์มกระชับ 3 ข้อ (ตัดข้อ 4–6 ออกแล้ว)** แบ่ง 2 ช่วง (ช่วงที่ 1 เป้าหมายและความท้าทาย -> ช่วงที่ 2 ความเชื่อมโยงแบบ Give & Take) + ตัวนับความคืบหน้า (`0 / 3 ข้อ`)
   - **ข้อ 3 (Give & Take แยกทีละฝ่ายแบบเลือกเขียนได้ + Positive Way):** ติ๊กเลือกจากชิป 16 ฝ่าย (`แดง = Operation`, `น้ำเงิน = Back Office`) พร้อมแถบนิยาม Positive Way (`พลังสนับสนุนที่ส่งต่อ` vs `พลังเสริมที่ชวนมาร่วมสนับสนุน`) และตัวอย่างพับได้ 2 เคส โดยเลือกได้ต่อฝ่ายว่าจะกรอก **`เฉพาะ GIVE`**, **`เฉพาะ TAKE`** หรือ **`ทั้ง GIVE & TAKE`** (ค่าเริ่มต้นเป็นทั้งคู่ และตรวจจับโหมดอัตโนมัติเมื่อโหลดคำตอบเดิม) พร้อมช่องผู้มีส่วนได้ส่วนเสียภายนอก
   - **สถานะรายฝ่าย (16 ฝ่าย):** การ์ดสรุปสถานะ 16 ฝ่ายแบบกะทัดรัด (กดเพื่อเปิดฟอร์มฝ่ายนั้น) พร้อมปุ่มขยายดูตารางรายละเอียดสรุปจำนวน Give/Take
3. **Tab 2 (`#tab-spider`): `02 แผนผังความเชื่อมโยง`**
   - **Waiting Room (`#spiderGateBox`):** เกณฑ์ครบ **16/16 ฝ่าย** พร้อมปุ่ม **`เปิดดูด้วยข้อมูลจำลอง 16/16`** และ **`ดูข้อมูลจริงที่มีอยู่`**
   - **วิธีอ่านแผนผัง Give & Take ใน 5 วินาที (`#spiderGuideBox`):** การ์ดภาพวาด SVG 3 ช่องอธิบายความหมายเส้นเขียวทึบ (**GIVE →**), เส้นส้มประ (**← TAKE**), ปม `G / T` รอบวง และ **Give & Take Live Board**
   - **Dual-Panel Give & Take View (`.spider-grid`, ตัดกราฟ 16 แกน Outgoing vs Incoming ออกแล้ว):**
     - **ซ้าย (`#radialNetworkCard`):** Spider Map "Give & Take" 16 ฝ่าย (`#radialSpiderSvg`) เส้นโค้งคู่ขนานแยกสีเขียว (GIVE) และส้ม (TAKE) ตามทิศทางส่งมอบ→รับจริง พร้อมป้าย `G:X · T:Y` ทุกฝ่าย ตัวกรอง 5 โหมด (`ทั้งหมด`, `เฉพาะขา GIVE`, `เฉพาะขา TAKE`, `แลกเปลี่ยนสองทาง`, `ข้ามสาย Ops ↔ BO`) และโหมดขยายเต็มจอ (`Esc`)
     - **ขวา (`#giveTakeBoardCard`):** **Give & Take Live Board** แสดงภาพรวมทั้ง 16 ฝ่ายในมุมมองเริ่มต้น และเมื่อคลิกหรือเลือกฝ่ายจากตัวเลือกจะแยกเลนสีเขียว (GIVE ให้ใคร) / สีส้ม (TAKE จากใคร) / มุมมองจากฝ่ายอื่นที่ระบุถึงฝ่ายนี้ให้อ่านทันทีข้างกราฟ
   - **Deep-Dive Inspector & คู่ประสาน KPI แนะนำ:** สรุปข้อ 1–3 ของฝ่ายที่เลือก และการ์ดคู่ประสาน Give & Take แนะนำ
4. **Tab 3 (`#tab-dept-analysis`): `03 ตารางเชื่อมโยง & จัดกลุ่ม`**
   - การ์ดสรุป 4 ช่อง + **จุดเชื่อมโยงทางเดียว** + **Heatmap 16×16** แสดงรายละเอียด Give & Take รายคู่
   - **แนวทางการจัดกลุ่มโต๊ะ 3 กลุ่มแบบ Dynamic (`computeDynamicWorkshopGroups`):** ในโหมดข้อมูลจริงจะแสดงสถานะว่างรอคำตอบจนกว่าจะครบ **16/16 ฝ่าย** (หรือเปิดโหมด Mockup `?demo=1`) จึงคำนวณจัดกลุ่มจากแรงเชื่อมโยง Give & Take จริง (ให้น้ำหนัก Mutual +4 และ Ops↔BO +1.5) กระจายสาย Operation ครบทั้ง 3 โต๊ะ (2/2/1) และคุมขนาดสมดุล **5 / 5 / 6 ท่าน** พร้อมปุ่มสลับเทียบกับ **`เทียบสายงานตั้งต้น`** (4/4/8) และส่งออก CSV ตรงตามโหมดที่เลือกอยู่จริง

---

## 6. การตัดสินใจที่ทำไปแล้ว (ข้อควรรู้สำหรับแชทถัดไป — ห้ามทำย้อนกลับเว้นแต่ผู้ใช้สั่ง)

- **นำออกแล้ว:** คำถามข้อ 4–6 (`q4`, `q5`, `q6` ในฟอร์ม), การ์ด **สมดุลบทบาท 16 แกน (Outgoing vs Incoming / `#radarBalanceCard`)**, ส่วนนำเข้า Excel (`.xlsx`), ส่วน Copy-Paste Excel, กล่อง Login รหัสผ่าน, Tab `KPI Canvas Design Studio`, Tab `4-Angle Canvas Analyzer`, รายชื่อ `MD`, และข้อความสไตล์ AI / Emoji ใน UI ทั้งหมด
- **ความเข้ากันได้กับ Google Sheet / `Code.gs`:** Payload ส่งข้อมูล `q3GiveTake` (JSON) พร้อมสรุปอ่านง่ายลงคอลัมน์เดิมของ `Prework_Log` และ `Latest_16_Summary` เพื่อไม่ให้กระทบโครงสร้างชีตเดิม และอัปเดต `google-apps-script/Code.gs` ให้รองรับ `q3GiveTake` เรียบร้อยแล้ว
- **ย้ายแล้ว:** เครื่องมือผู้จัดงาน (`ดึงข้อมูลล่าสุด`, `ส่งออก CSV`, `พิมพ์รายงานสรุป`, `ตั้งค่าการเชื่อมต่อ`, `ล้างข้อมูลในเครื่อง`) รวมไว้ในเมนูปุ่ม **`สำหรับผู้จัดงาน`** มุมขวาบน
- **สถานะข้อมูลเริ่มต้น & โหมดนำเสนอ:** `ANALYZER_KEY = 'bafs_workshop_analyzer_2027_v4'` และ `DEFAULT_STATE.responses = {}` (เริ่มเก็บคำตอบจริงจาก `0/16` ฝ่าย และ auto-sync จาก Google Sheet ทันทีเมื่อเปิดหน้าเว็บ) ส่วนชุดข้อมูลจำลอง `DEMO_RESPONSES` (16/16 ฝ่ายในรูปแบบ Give & Take) เปิดดูได้ผ่านปุ่ม `โหมดนำเสนอ (จำลอง)` หรือ `?demo=1` โดยไม่เขียนลงฐานข้อมูลจริง

---

## 7. ขั้นตอนถัดไป (Next Steps) สำหรับแชทใหม่

1. **เสร็จสิ้นแล้ว:** Deploy `google-apps-script/Code.gs`, ฝัง Web App URL ลง `DEFAULT_APPS_SCRIPT_URL`, ล้าง `DEFAULT_STATE.responses = {}`, รีเซ็ตสถานะทั้ง 16 ฝ่ายใน `Latest_16_Summary` เป็น `Pending`, และทดสอบ End-to-End พร้อมล้างแถวทดสอบเรียบร้อย
2. **เผยแพร่ให้ผู้บริหารทั้ง 16 ท่านใช้งานจริง:** ส่งไฟล์ `index.html` หรือ Deploy ขึ้น Netlify / Cloudflare Pages / SharePoint
3. **ติดตามผล Pre-work & เตรียม Workshop:** ตรวจสอบความคืบหน้า (`0/16` &rarr; `16/16`) ใน Google Sheet หรือเปิด `index.html` เพื่อดู Spider Mapping Dashboard (Tab 2) และ Matrix & Grouping (Tab 3)

---

## 8. วิธีเปิดพรีวิว & Prompt สำหรับเริ่มแชทใหม่

- **เปิดดูแบบไฟล์ตรง:** ดับเบิลคลิก `index.html` ได้ทันที (หรือเปิด `index.html?demo=1` / กดปุ่ม **`โหมดนำเสนอ (จำลอง)`** เพื่อโชว์ข้อมูลจำลอง 16/16)
- **เปิดแบบ Local HTTP Server (สำหรับทดสอบ/นำเสนอ):** รัน PowerShell `System.Net.HttpListener` ในโฟลเดอร์โปรเจกต์ แล้วเปิด `http://127.0.0.1:8765/index.html?demo=1`
- **ตัวอย่าง Prompt เปิดแชทใหม่ (เลือกใช้ตามเป้าหมาย):**
  - **1) ติดตามคำตอบจริง & เตรียมดำเนินรายการ Workshop:**
    > *"อ่านไฟล์ `HANDOFF.md` ในโฟลเดอร์นี้ให้เข้าใจบริบททั้งหมดก่อน จากนั้นช่วยตรวจสอบสถานะคำตอบล่าสุดทั้ง 16 ฝ่ายจาก Google Sheet (`Latest_16_Summary` / `Prework_Log`) สรุปฝ่ายที่ส่งแล้ว-ยังไม่ส่ง และวิเคราะห์ประเด็นเชื่อมโยง/คู่ Shared KPI แนะนำสำหรับใช้ดำเนินรายการ KPI Workshop 2027"*
  - **2) นำขึ้นออนไลน์ (Deploy) เพื่อให้ผู้บริหาร 16 ท่านกรอกจริง:**
    > *"อ่านไฟล์ `HANDOFF.md` ในโฟลเดอร์นี้ให้เข้าใจบริบททั้งหมดก่อน จากนั้นช่วยตรวจสอบความพร้อมของ `index.html` และแนะนำ/ดำเนินการ Deploy ขึ้นเว็บโฮสติ้ง (เช่น Cloudflare Pages หรือ Netlify) พร้อมทดสอบลิงก์จริงและสร้างลิงก์ส่งให้ผู้บริหารทั้ง 16 ท่าน"*
  - **3) พัฒนาฟีเจอร์/ปรับแต่ง UI ต่อ:**
    > *"อ่านไฟล์ `HANDOFF.md` และ `index.html` ในโฟลเดอร์นี้ให้เข้าใจบริบทและข้อกำหนดการออกแบบทั้งหมดก่อน (Theme `ONE HEART, SHARED SKY`, ห้ามใช้ AI Slop/Emoji และคง `DEFAULT_STATE.responses = {}` ไว้ที่ `0/16`) จากนั้นช่วยปรับปรุงเพิ่มเติมเรื่อง [ระบุสิ่งที่ต้องการแก้ต่อ]"*
