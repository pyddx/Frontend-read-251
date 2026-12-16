# Work Plan: Game Backlog Tracker (INT251 Final Project)

เว็บเก็บรายการเกมที่ซื้อไว้ ว่าดองอยู่ / กำลังเล่น / เล่นจบ / เลิกเล่น
Stack: Vite + React + TypeScript (strict) + React Router data mode + json-server + CSS Modules

ทีม: **A** (Router + Backend) และ **B** (UI + State + Form)
ทุกคนต้องอธิบายโค้ดได้ทุกส่วน เลยให้ **review commit ของอีกคนก่อนวันพรีเซนต์**

> Format ของ commit message ด้านล่างใช้ `type(scope): message` เป็นตัวอย่าง
> ให้เทียบกับ syntax ใน README.md ของกลุ่มแล้วปรับให้ตรง

---

## 1. ข้อมูลที่ใช้

| Resource | ฟิลด์หลัก | จำนวน |
|---|---|---|
| `platforms` | id, name | 10+ |
| `games` | id, title, platformId, genre, status, price, hoursPlayed, purchaseDate, startDate, finishDate, rating, note | 12+ |

`games.platformId` ชี้ไป `platforms.id` (ความสัมพันธ์ 2 resource)

## 2. Routes (7 routes)

| Path | หน้า | Loader / Action |
|---|---|---|
| `/` | redirect ไป `/games` | loader redirect |
| `/games` | รายการเกม + search/filter | loader อ่าน query params |
| `/games/:id` | รายละเอียด | loader |
| `/games/new` | เพิ่มเกม | loader (platforms) + action (POST) |
| `/games/:id/edit` | แก้ไข | loader + action (PUT) |
| `/games/:id/delete` | ลบ | action (DELETE) |
| `*` | 404 | - |

ตัวกรอง `/games` รับ `status` และ `genre` ผ่าน query params แต่ละพารามิเตอร์รับหลายค่าคั่นด้วย comma เช่น `/games?status=playing,backlog&genre=Action%20RPG,Racing` เกมต้องตรงกับอย่างน้อยหนึ่งค่าในแต่ละพารามิเตอร์ที่ส่งมา เว้นค่าหรือลบพารามิเตอร์ออกเพื่อแสดงทุกค่าในหมวดนั้น

Loader คืน `genres` และ `statuses` สำหรับใช้เป็นตัวเลือกในตัวกรอง ทั้งสองรายการมาจากเกมทั้งหมดก่อนกรองและมีเฉพาะค่าที่ไม่ซ้ำกัน

## 3. แบ่งงาน

### คน A: Router + Backend (LO3, LO5)
### คน B: UI + State + Form + Styling (LO1, LO2, LO4)

| หัวข้อ | A | B |
|---|---|---|
| โครงโปรเจกต์ + db.json + types | ✅ | |
| API layer (`res.ok`) | ✅ | |
| createBrowserRouter, errorElement, 404 | ✅ | |
| Loaders (list/detail/form) + query params | ✅ | |
| Actions (create/update/delete) | ✅ | |
| Loading (`useNavigation`) + error state | ✅ | |
| Reusable components (5+, children) | | ✅ |
| NavLink + layout | | ✅ |
| Controlled form + validation | | ✅ |
| useReducer + Context + custom hook | | ✅ |
| useState/useRef/custom hook | | ✅ |
| CSS Modules + theme | | ✅ |
| Filter/search UI | | ✅ |
