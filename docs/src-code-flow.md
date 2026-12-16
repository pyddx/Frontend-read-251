# อธิบายการทำงานของโค้ดใน `src`

เอกสารนี้ใช้สำหรับพรีเซนต์และทบทวนโค้ด โดยเรียงตามเส้นทางการทำงานจริงของโปรแกรมจาก `main.tsx` ไปจนถึงหน้า UI และ API

## 1. ภาพรวมโครงสร้าง

```text
src/
├── main.tsx                      จุดเริ่มต้น React
├── context/status-filter/        Context ที่เก็บค่ากรอง Genre/Status
├── features/
│   ├── application.route.ts      รวม route หลักและ layout
│   ├── Dashboard/                หน้า Dashboard
│   └── Game/                     route, loader, action, page และ repository ของเกม
└── shared/
    ├── components/               Navbar และ layout
    ├── configs/                  อ่านค่า environment
    ├── entities/                 รูปข้อมูลที่หน้าจอใช้
    ├── libs/validation/          แปลง Zod error
    ├── types/                    รูปข้อมูลจาก API
    └── utils/apis/               HTTP client และ repository พื้นฐาน
```

## 2. เริ่มต้นโปรแกรม: `main.tsx`

1. `createRoot(document.getElementById("root")!)` เลือก `<div id="root">` จาก HTML แล้วสร้าง React root
2. `<StrictMode>` ช่วยตรวจพฤติกรรมที่อาจมีปัญหาใน development
3. `<StatusFilterProvider>` ครอบ Router ทั้งหมด เพื่อให้ Navbar และหน้าเกมอ่านค่า filter เดียวกัน
4. `createBrowserRouter(applicationRoute)` แปลง route tree เป็น router
5. `<RouterProvider>` คอยดู URL ปัจจุบัน แล้วเลือก route/page ที่ตรงกัน

ลำดับการเรียก:

```text
main.tsx
  -> StatusFilterProvider
  -> createBrowserRouter(applicationRoute)
  -> RouterProvider
  -> application.route.ts
```

## 3. รวม Route: `application.route.ts`

`applicationRoute` เป็น route tree ระดับแอป:

- `path: ""` คือ root
- `Component: AppLayout` ครอบทุก child route
- index route ของ `/` redirect ไป `/games`
- `gameRoute` รับทุก URL ที่ขึ้นต้น `/games`
- `dashboardRoute` รับ `/dashboard`

`AppLayout` มี `Navbar` และ `<Outlet />`:

- `Navbar` แสดงเมนูและข้อความ filter ปัจจุบัน
- `<Outlet />` เป็นตำแหน่งที่ React Router จะแสดง child route เช่น GameListPage หรือ DashboardPage

## 4. Game Route: `game.route.ts`

ไฟล์นี้ประกอบ dependency ก่อนส่งให้ route:

```text
GameRepository
  -> GameLoader
  -> GameAction
```

`GameRepository` ใช้ resource `/games` ส่วน `PlatformRepository` ใช้ `/platforms`

Route table:

| URL | Loader | Action | Component |
|---|---|---|---|
| `/games` | `loadGameList` | - | `GameListPage` |
| `/games/:id` | `loadGameDetail` | - | `GameDetailPage` |
| `/games/new` | `loadGameForm` | `createGame` | `CreateGamePage` |
| `/games/:id/edit` | `loadGameForm` | `updateGame` | `EditGamePage` |
| `/games/:id/delete` | - | `deleteGame` | - |

`bind(gameLoader)` สำคัญ เพราะ method ของ class ใช้ `this` เพื่อเข้าถึง repository; การ bind ทำให้ Router เรียก method แล้ว `this` ยังชี้ไปที่ GameLoader เดิม

## 5. Loader: ดึงข้อมูลก่อนแสดงหน้า

Loader อยู่ใน `features/Game/libs/loader/GameLoader.ts`

### `/games`: `loadGameList`

ลำดับ:

1. อ่าน `request.signal` เพื่อใช้ยกเลิก request
2. อ่าน `status` และ `genre` จาก URLSearchParams
3. เรียก `GameRepository.findAll()` และ `PlatformRepository.findAll()` พร้อมกันด้วย `Promise.all`
4. สร้าง `genreList`/`statusList` จากเกมทั้งหมดด้วย `Set` เพื่อตัดค่าซ้ำ
5. กรองเกมตาม query params
6. สร้าง `Map` ของ platform โดยใช้ `platform.id` เป็น key
7. ให้ `gameEntityMapper` รวม `Game` กับ `Platform`
8. คืน `{ platforms, games, genres, statuses }`

ตัวกรองทำงานแบบ:

- `status=playing,backlog` -> เกมต้องเป็น playing หรือ backlog
- `genre=Action%20RPG,Racing` -> เกมต้องเป็น Action RPG หรือ Racing
- ถ้าไม่มี query param -> แสดงทุกค่าในหมวดนั้น

### `/games/:id`: `loadGameDetail`

1. อ่าน `params.id`
2. ดึงเกมจาก `/games/:id`
3. ดึง platform ของเกมจาก `/platforms/:platformId`
4. ใช้ mapper แปลงเป็น `GameEntity`
5. คืน `{ game }`

### `/games/new` และ `/games/:id/edit`: `loadGameForm`

- create: ดึง platforms แล้วคืน `{ platforms }`
- edit: ดึง game detail และ platforms พร้อมกัน แล้วคืน `{ platforms, game }`

## 6. Repository และ HTTP

### Repository ชั้นบน

`GameRepository` และ `PlatformRepository` ขยาย `ApiRepository`

```text
GameRepository -> endpoint "/games"
PlatformRepository -> endpoint "/platforms"
```

พวกนี้ไม่เขียน fetch เอง แต่ใช้ method ที่ `ApiRepository` ให้:

- `findAll`
- `findById`
- `create`
- `update`
- `remove`

### `ApiRepository`

`ApiRepository` เป็น generic repository:

- `T` คือชนิดข้อมูล เช่น `Game` หรือ `Platform`
- `ID` คือชนิด key เช่น `string`
- `endpoint` ถูกกำหนดจาก subclass

มันซ่อนรายละเอียด HTTP จาก Loader และ Action

### `Api`

`Api` เป็น HTTP client ชั้นล่าง:

1. ต่อ `VITE_API_BASE_URL` กับ endpoint
2. เรียก `fetch`
3. เช็ก `response.ok`
4. ถ้าไม่สำเร็จให้ throw `ApiError`
5. แปลง response เป็น JSON สำหรับ GET/POST/PUT

`POST`/`PUT` ใช้ `write()` ร่วมกัน เพราะมีรูปแบบ body/header เดียวกัน

## 7. Mapper และชนิดข้อมูล

API คืนข้อมูลเกมแบบ:

```ts
Game {
  platformId: string
}
```

แต่หน้าจอต้องอ่าน:

```ts
GameEntity {
  platform: Platform
}
```

`gameEntityMapper` รับ `Game` + `Platform` แล้วคืน `GameEntity`

ผลคือ:

- Loader ทำงานกับข้อมูล API
- Page ทำงานกับข้อมูลที่พร้อมแสดง
- หน้าต้องการชื่อ platform ใช้ `game.platform.name` โดยไม่ต้องค้นเอง

## 8. Game List: URL เป็น source of truth

### `GameListPage`

หน้าเรียก `useGameListPage()` แล้ว:

- ใช้ `gameListPage.games` แสดง card
- ใช้ `gameListPage.genres`/`statuses` สร้าง filter
- ใช้ `Link` ไป `/games/:id`

หน้าไม่กรองเกมเอง เพราะ Loader เป็นคนกรองแล้ว

### `useGameListPage`

Hook นี้ทำหน้าที่รวมข้อมูลและ URL:

1. `useLoaderData` อ่านข้อมูล Loader
2. `useSearchParams` อ่าน/แก้ query params
3. `useNavigation` อ่าน pending URL ระหว่างเปลี่ยนหน้า
4. แปลง `genre/status` จาก comma string เป็น array
5. `updateFilter` เพิ่ม/ยกเลิกค่าตัวกรอง
6. `setSearchParams` เปลี่ยน URL
7. React Router เรียก Loader ใหม่โดยอัตโนมัติ
8. `useEffect` sync ค่า filter ไป `StatusFilterContext`

ตัวอย่าง:

```text
ผู้ใช้กด playing
  -> updateFilter("status", "playing")
  -> URL เปลี่ยนเป็น ?status=playing
  -> Router เรียก loadGameList ใหม่
  -> Loader กรองข้อมูล
  -> GameListPage render ใหม่
```

### `FilterList`

รับ:

- `title`
- `field`
- `options`
- `selectedValues`
- `onSelect`

เมื่อกดปุ่ม:

- `All` -> ส่ง `null` เพื่อลบ query param
- option ที่ยังไม่เลือก -> เพิ่มค่า
- option ที่เลือกอยู่ -> ยกเลิกค่า

## 9. Create/Edit/Delete

### Create

ลำดับ:

```text
เปิด /games/new
  -> loadGameForm
  -> ดึง platforms
  -> CreateGamePage
  -> GameForm
  -> submit POST
  -> createGame action
  -> validate ด้วย Zod
  -> GameRepository.create
  -> redirect /games
```

### Edit

```text
เปิด /games/:id/edit
  -> loadGameForm
  -> ดึง game + platforms
  -> EditGamePage แปลง GameEntity เป็น GameInput
  -> GameForm เติมค่าเดิม
  -> submit PUT
  -> updateGame action
  -> GameRepository.update
  -> redirect /games
```

### Delete

```text
กด Delete game
  -> window.confirm
  -> <Form method="delete">
  -> /games/:id/delete action
  -> deleteGame
  -> GameRepository.remove
  -> redirect /games
```

## 10. Validation และ error message

### Zod Schema

`GameSchema` เป็นกฎข้อมูล:

- title/genre/status ต้องไม่ว่าง
- price/hoursPlayed ต้องเป็นเลขที่ถูกต้อง
- purchaseDate ต้องเป็น ISO date
- startDate/finishDate/rating เป็น nullable
- imageUrl ต้องเป็น URL

`GameInputSchema` ลบ `id` จาก schema เพราะ create/update ไม่รับ id

### Action

`GameAction.readGameObject()` อ่าน `FormData` จากฟอร์ม

- ช่อง optional ที่เป็น `""` จะแปลงเป็น `null`
- Zod parse ตรวจข้อมูล
- ถ้าเกิด `ZodError` จะเรียก `handleZodError`

### `handleZodError`

แปลง Zod issue ให้เป็น `ValidationError` ที่เก็บ error ราย field

### `GameForm`

`useActionData<ValidationError>()` อ่าน error ที่ action คืน

- `getFieldError` หา error ตามชื่อ field
- `getFieldControlProps` ทำขอบแดงและกำหนด `aria-invalid`
- `renderFieldError` แสดงข้อความแดงใต้ input พร้อม `role="alert"`

## 11. Context: Status/Genre Filter

ไฟล์:

- `StatusFilterContext.ts` เป็น context
- `StatusFilterProvider.tsx` เป็น provider
- `StatusFilterReducer.tsx` เป็น reducer

การทำงาน:

1. Provider ใช้ `useReducer` เก็บ `{ selectedStatus, selectedGenre }`
2. `setStatus`/`setGenre` dispatch action
3. Provider ส่ง context value ให้ทุก component ภายใต้
4. `useGameListPage` sync ค่า URL ไป Context
5. `Navbar` ใช้ `useContext` อ่านค่าล่าสุดและแสดงข้อความ

Context ไม่แก้ filter เอง โดยหน้าที่ใช้ filter เป็นคนแก้ URL และ Context เพียงแสดงสถานะ

## 12. Dashboard

`dashboard.route.ts` มี loader:

1. สร้าง GameRepository และ PlatformRepository
2. ดึง games/platforms ด้วย `Promise.all`
3. คืน `{ games, platforms }`

`DashboardPage`:

1. `useLoaderData` อ่านข้อมูล loader
2. สร้าง Map ของ platform id -> name
3. นับจำนวน status
4. รวม hoursPlayed และ price
5. แสดง summary card และ recent games

## 13. เส้นทางการทำงานที่ควรอธิบายในพรีเซนต์

### เส้นทาง List

```text
ผู้ใช้เปิด /games
  -> application.route.ts เลือก gameRoute
  -> game.route.ts เรียก loadGameList
  -> GameLoader ดึง games/platforms
  -> ApiRepository -> Api -> fetch
  -> GameLoader กรองและ mapper
  -> GameListPage
  -> useGameListPage
  -> FilterList และ game cards
```

### เส้นทาง Create

```text
ผู้ใช้เปิด /games/new
  -> loadGameForm ดึง platforms
  -> CreateGamePage render GameForm
  -> submit POST
  -> GameAction.createGame
  -> Zod validate
  -> GameRepository.create
  -> Api.post
  -> redirect /games
```

### เส้นทาง Edit/Delete

```text
เปิด /games/:id/edit
  -> loadGameForm ดึง game + platforms
  -> GameForm เติมค่าเดิม
  -> submit PUT
  -> updateGame
  -> redirect /games

กด Delete
  -> confirm
  -> submit DELETE
  -> deleteGame
  -> remove
  -> redirect /games
```

## 14. จุดสำคัญที่ควรตอบคำถามอาจารย์

- **ทำไมใช้ Loader?** เพื่อดึงข้อมูลก่อน render และให้ Router จัดการ request/loading/error
- **ทำไมใช้ Repository?** เพื่อแยก HTTP endpoint จาก Loader/Action
- **ทำไมใช้ Mapper?** เพื่อเปลี่ยน API shape ให้หน้าจอใช้ข้อมูลรูปแบบเดียว
- **ทำไมใช้ Context?** เพื่อแชร์ค่า filter ไป Navbar โดยไม่ส่ง prop ผ่านทุกชั้น
- **ทำไมใช้ Zod?** เพื่อตรวจ type/value ของข้อมูลฟอร์มก่อนส่ง API
- **ทำไมใช้ URLSearchParams?** เพื่อให้ filter อยู่ใน URL และ refresh/back/forward ได้
- **ทำไมใช้ `Promise.all`?** เพื่อดึง resource หลายตัวพร้อมกันและลดเวลารอ
- **ทำไมใช้ `AbortSignal`?** เพื่อยกเลิก request เมื่อผู้ใช้เปลี่ยนหน้า/เปลี่ยน query
