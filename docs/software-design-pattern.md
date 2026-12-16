# คู่มือโครงสร้างโค้ดและ Design Pattern ของ INT251

Game Backlog Tracker จัดโค้ดตาม feature โดยให้ `Game` ดูแล route หน้าจอ และการเข้าถึงข้อมูลเกมกับแพลตฟอร์ม คู่มือนี้ใช้หน้า Game List เป็นตัวอย่างสำหรับเลือกที่วางโค้ด ตามข้อมูลจาก API และต่อ UI ของทีม

## โค้ดแต่ละส่วนอยู่ที่ไหน

| ตำแหน่ง | หน้าที่ | ใช้โค้ดจาก |
| --- | --- | --- |
| [`src/main.tsx`](../src/main.tsx) และ [`features/application.route.ts`](../src/features/application.route.ts) | เริ่ม React รวม route ระดับแอป และใช้ `AppLayout` ครอบหน้าลูก หน้า `/` redirect ไป `/games` | React, React Router, layout และ route ของแต่ละ feature |
| [`features/Game/game.route.ts`](../src/features/Game/game.route.ts) | สร้าง repository และ loader แล้วผูกเมธอด loader กับหน้าของ `Game` | React Router, page module, loader และ repository ของ `Game` |
| [`features/Game/modules/<Page>/`](../src/features/Game/modules) | ให้ `*Page.tsx` ประกอบหน้าจอและส่งข้อมูลกับ callback ให้คอมโพเนนต์ของหน้า | React, hook ของหน้า และสัญญาข้อมูลของ feature |
| [`features/Game/libs/loader/`](../src/features/Game/libs/loader/GameLoader.ts) | รับ request จาก router ดึงข้อมูลและประกอบผลลัพธ์สำหรับหน้า | Type ของ React Router, repository, mapper และ type ภายใน |
| [`features/Game/repository/`](../src/features/Game/repository) | กำหนด resource และ type ของเกมกับแพลตฟอร์ม | `ApiRepository` และ type ข้อมูลจาก `shared/` |
| [`src/shared/`](../src/shared) | เก็บส่วนที่ใช้ร่วมกันระดับแอป เช่น HTTP client, config, theme และ type โดย `types/` เก็บรูปข้อมูล API และ `entities/` เก็บรูปข้อมูลที่ประกอบสำหรับหน้า | โมดูลส่วนกลางอื่นและ API ของ runtime ตามหน้าที่ เช่น `Api` ใช้ config ส่วนกลางกับ `fetch` |
| [`backend/db.json`](../backend/db.json) | เก็บข้อมูล `games` และ `platforms` ให้ JSON Server โดย `games.platformId` อ้างถึง `platforms.id` | ฝั่งหน้าเว็บอ่านผ่าน HTTP |

## จัดโค้ดภายใน Page Module

เริ่มที่โฟลเดอร์ของหน้า เช่น `modules/GameList/` หรือ `modules/GameDetail/` แล้วเพิ่มไฟล์ตามหน้าที่ของโค้ด

| ตำแหน่งในโมดูล | วางอะไร | ตัวอย่าง |
| --- | --- | --- |
| `*Page.tsx` | จุดเข้า route ของหน้า ประกอบคอมโพเนนต์ เลือกข้อมูลที่จะแสดง และส่ง props | [`GameListPage.tsx`](../src/features/Game/modules/GameList/GameListPage.tsx) เรียก hook แล้วประกอบตัวกรองกับรายการเกม |
| `components/` | UI ย่อยของหน้า รับข้อมูลกับ callback ผ่าน props และส่งเหตุการณ์จากผู้ใช้กลับไป | [`FilterList.tsx`](../src/features/Game/modules/GameList/components/FilterList.tsx) แสดงตัวเลือกจาก `options` อ่านสถานะจาก `selectedValues` และเรียก `onSelect` |
| `hook/` | Custom hook ของหน้าที่อ่านข้อมูลจาก React Router จัดการ state หรือเตรียม callback ให้หน้า | [`useGameListPage.ts`](../src/features/Game/modules/GameList/hook/useGameListPage.ts) อ่านข้อมูล loader และ query params ส่วน [`hook/type.ts`](../src/features/Game/modules/GameList/hook/type.ts) ระบุผลลัพธ์ที่หน้าจะได้รับ |
| `utils/` | ฟังก์ชันคำนวณหรือแปลงข้อมูลที่ใช้เฉพาะหน้าและอยู่ภายใต้ [กฎ dependency ของ utils](#กฎ-dependency-ของ-utils) | ฟังก์ชันคำนวณจำนวนเกมจากรายการที่รับเข้ามา เมื่อต้องเรียกซ้ำภายในหน้า |
| `libs/` | โค้ดช่วยของหน้าที่ต้องใช้ framework หรือ package และแยกเป็นงานเฉพาะได้ | ตัวอย่างเมื่อจำเป็นต้องแปลงผลตรวจ Zod เป็นข้อมูลสำหรับฟอร์มของหน้านั้น |

ถ้าหลายหน้าของ `Game` ต้องใช้โค้ดชุดเดียวกัน ให้วางที่ระดับ feature เช่น `Game/components/GameForm.tsx` สำหรับฟอร์มที่เตรียมไว้ใช้ร่วมกันในหน้าเพิ่มและแก้ไข หรือ `Game/utils/gameEntityMapper.ts` ที่ loader รายการและรายละเอียดเรียกใช้แล้ว ส่วน `shared/` ใช้กับงานระดับแอป เช่น layout, HTTP client และ config [GameForm](../src/features/Game/components/GameForm.tsx) · [gameEntityMapper](../src/features/Game/utils/gameEntityMapper.ts) · [AppLayout](../src/shared/components/AppLayout.tsx) · [Api](../src/shared/utils/apis/Api.ts)

## กฎ dependency ของ `utils`

`utils` ทุกระดับใช้ JavaScript และ TypeScript มาตรฐานได้ เช่น `Array`, `Map` และ `Set` รวมถึง Web API ที่เบราว์เซอร์มีให้ เช่น `fetch`, `Request`, `Response` และ `AbortSignal` ส่วน `components/`, `hook/` และ `libs/` เรียก utility เหล่านี้จากโค้ดที่ใช้ framework ได้ [MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

กฎห้าม import package ภายนอกมีผลตลอดสาย dependency รวมถึง `import type` เวลา import ไฟล์ภายใน ให้ตามต่อถึงปลายทางและดูทุกโมดูลที่ไฟล์รวม export อย่าง `index.ts` ดึงเข้ามา ตัวอย่างสมมติที่ผิดกฎคือ `utils/formatGame.ts → helpers/index.ts → helpers/gameSchema.ts → zod` เมื่อ `index.ts` re-export `gameSchema.ts`

- **Mapper** ใช้ `import type` จาก type ภายในโปรเจกต์ ได้แก่ `Game`, `Platform` และ `GameEntity` โดย `GameEntity` อ้างถึง `Platform` ซึ่งประกาศอยู่ภายในเช่นกัน [gameEntityMapper](../src/features/Game/utils/gameEntityMapper.ts) · [GameEntity](../src/shared/entities/Game.ts)
- **HTTP client** ใช้ `fetch` ของเบราว์เซอร์และตรวจ `response.ok` ใน `Api` จึงอยู่ใน `shared/utils/apis/` ได้ สาย config ของโปรเจกต์คือ `Api.ts → configs/env/index.ts → env.ts` โดย `env.ts` อ่าน `VITE_API_BASE_URL` ผ่าน `import.meta.env` ของ Vite ส่วน `Api` ใช้ค่าที่ config ส่งออกมาประกอบ URL ของ request [Api](../src/shared/utils/apis/Api.ts) · [โมดูล env](../src/shared/configs/env/env.ts) · [Vite Env Variables and Modes](https://vite.dev/guide/env-and-mode)

## จาก `/games` ถึงหน้าจอ

React Router ใช้ route ที่ประกอบใน `main.tsx` และเรียก `loadGameList` เมื่อเปิด `/games` ลูกศรในแผนภาพแสดงการเรียกและส่งผลลัพธ์ระหว่างทำงาน [จุดเริ่มแอป](../src/main.tsx) · [Game route](../src/features/Game/game.route.ts)

```mermaid
sequenceDiagram
    participant R as React Router
    participant L as GameLoader
    participant P as GameRepository และ PlatformRepository
    participant A as Api
    participant S as JSON Server
    participant U as GameListPage
    participant H as useGameListPage
    R->>L: loadGameList({ request, ... })
    par ดึงเกม
        L->>P: GameRepository.findAll(signal)
        P->>A: ApiRepository เรียก Api.get
        A->>S: GET /games
        S-->>A: Array<Game>
        A-->>P: Array<Game>
        P-->>L: Array<Game>
    and ดึงแพลตฟอร์ม
        L->>P: PlatformRepository.findAll(signal)
        P->>A: ApiRepository เรียก Api.get
        A->>S: GET /platforms
        S-->>A: Array<Platform>
        A-->>P: Array<Platform>
        P-->>L: Array<Platform>
    end
    L->>L: สร้างตัวเลือก กรองเกม และจับคู่แพลตฟอร์ม
    L-->>R: { platforms, games, genres, statuses }
    R->>U: แสดง GameListPage
    U->>H: useGameListPage()
    H->>R: useLoaderData() และ useSearchParams()
    R-->>H: ข้อมูล loader และ query params
    H-->>U: gameListPage, selectedGenres, selectedStatuses, updateFilter
```

`GameLoader` อ่าน `status`, `genre` และ `signal` จาก request แล้วดึงสอง resource พร้อมกันผ่าน `Promise.all` สร้าง `genres` และ `statuses` ที่ไม่ซ้ำจากเกมทั้งหมดก่อนกรอง จากนั้นใช้ `Map` ค้นแพลตฟอร์มด้วย `platformId` และส่งแต่ละคู่ให้ `gameEntityMapper` ผลลัพธ์คือ `platforms` ทั้งหมด, `games` แบบ `GameEntity[]` หลังกรอง และตัวเลือกทั้งสองหมวด หน้า Game List รับข้อมูลผ่าน hook แล้วใช้ `games` แสดงรายการโดยตรง [GameLoader](../src/features/Game/libs/loader/GameLoader.ts) · [Type ของข้อมูลหน้า](../src/features/Game/libs/loader/game-loader.type.ts) · [GameListPage](../src/features/Game/modules/GameList/GameListPage.tsx)

### หน้าอื่นและงานที่รอเชื่อมกับ route

- `/games/:id` เรียก `loadGameDetail` แล้ว โดยดึงเกมตาม `id` และดึงแพลตฟอร์มของเกมก่อนคืน `{ game }` ส่วนหน้า Game Detail ยังเป็น placeholder [Game route](../src/features/Game/game.route.ts) · [Game Detail](../src/features/Game/modules/GameDetail/GameDetailPage.tsx)
- หน้าเพิ่มและแก้ไขยังเป็น placeholder โดยมี `GameForm` เป็นฟอร์มร่วมที่เตรียมไว้ ส่วน `GameAction` มี `createGame` และ `updateGame` รอผูกกับ route ทั้งสองเมธอดอ่าน `FormData` ส่งเข้า `GameInputSchema` แล้วเรียก repository เมื่อ parse ผ่าน และใช้ `handleZodError` แปลงข้อผิดพลาดของ Zod ส่วนการลบเกมอยู่ในแผนงาน [GameForm](../src/features/Game/components/GameForm.tsx) · [GameAction](../src/features/Game/libs/action/GameAction.ts) · [GameSchema](../src/features/Game/libs/schemas/GameSchema.ts) · [handleZodError](../src/shared/libs/validation/handleZodError.ts) · [Work Plan](work-plan.md#3-แบ่งงาน)

## Pattern ที่ทีมใช้จริง

แต่ละรายการบอกว่าปัญหาแบบไหนเหมาะกับ pattern นี้ ส่วนใดเรียกกัน และต้องรับข้อแลกเปลี่ยนอะไร [Writing Software Patterns](https://martinfowler.com/articles/writingPatterns.html)

### Repository

**เจตนาและบริบท** ให้ผู้เรียกใช้เมธอดตามงานข้อมูล เช่น loader ใช้ `findAll` และ `findById` เหมาะเมื่อหลาย resource อย่างเกมและแพลตฟอร์มใช้รูปแบบการเรียก HTTP ซ้ำกัน

**การทำงานในโค้ด** `GameRepository` และ `PlatformRepository` ระบุ endpoint และ type ของตัวเอง ส่วน `ApiRepository` ให้เมธอดอ่านและเขียนที่ใช้ร่วมกัน แล้วเรียก `Api` เพื่อส่ง HTTP และตรวจสถานะ

**ข้อแลกเปลี่ยน** loader ใช้เมธอดของ resource ได้โดยตรง ทีมดูแลคลาสเพิ่มหนึ่งตัวต่อ resource ส่วนการจับคู่เกมกับแพลตฟอร์มยังอยู่ใน loader และ type ของ repository ให้การตรวจตอนเขียน TypeScript เท่านั้น [GameRepository](../src/features/Game/repository/GameRepository.ts) · [PlatformRepository](../src/features/Game/repository/PlatformRepository.ts) · [ApiRepository](../src/shared/utils/apis/ApiRepository.ts)

### Constructor Injection

**เจตนาและบริบท** ให้ constructor แสดงว่า `GameLoader` ต้องใช้ repository ตัวใด เหมาะเมื่อ route เป็นผู้ประกอบออบเจ็กต์และ loader ต้องรับหลาย dependency เพื่อทำงาน

**การทำงานในโค้ด** `game.route.ts` สร้าง `new GameLoader(new GameRepository(), new PlatformRepository())` แล้วใช้ `.bind(gameLoader)` กับ loader method เพื่อให้เมธอดเข้าถึง repository ผ่าน `this` ได้เมื่อ router เรียก

**ข้อแลกเปลี่ยน** จุดสร้าง loader ระบุ dependency ครบตั้งแต่ต้น ส่วน constructor ปัจจุบันรับ type ของคลาส repository จริง จึงส่ง test double แบบ object ธรรมดาได้ยากขึ้น [Game route](../src/features/Game/game.route.ts) · [GameLoader](../src/features/Game/libs/loader/GameLoader.ts)

### Mapper

**เจตนาและบริบท** ทำให้หน้ารายการและรายละเอียดอ่านข้อมูลเกมในรูปเดียวกัน เหมาะเมื่อข้อมูลที่ API คืนมี `platformId` แต่หน้าจอต้องอ่านชื่อแพลตฟอร์มด้วย

**การทำงานในโค้ด** loader หา `Platform` แล้วเรียก `gameEntityMapper(game, platform)` ซึ่งคืน `GameEntity` ที่หน้าอ่าน `game.platform.name` ได้

**ข้อแลกเปลี่ยน** หน้าจอใช้ข้อมูลที่ประกอบแล้วได้ทันที เมื่อเพิ่มฟิลด์ที่หน้าใช้ ให้ปรับ mapper และ `GameEntity` ให้ตรงกัน และให้ loader จัดการกรณีหาแพลตฟอร์มจากข้อมูล API ไม่เจอ [Game type](../src/shared/types/game.type.ts) · [GameEntity](../src/shared/entities/Game.ts) · [gameEntityMapper](../src/features/Game/utils/gameEntityMapper.ts)

## วิธีต่อยอดตัวกรองใน Game List

1. เมื่อต้องเปลี่ยนหน้าตาตัวกรอง ให้เริ่มจาก `FilterList` หน้า `GameListPage` ส่งตัวเลือก `genres` และ `statuses` จาก loader พร้อมค่าที่เลือกและ callback จาก hook ให้คอมโพเนนต์
2. เมื่อต้องเปลี่ยนวิธีเลือก ให้แก้ใน `useGameListPage` ปัจจุบันกดตัวเลือกเพื่อเพิ่มค่า กดซ้ำเพื่อเอาค่านั้นออก และกด **All** เพื่อล้างเฉพาะหมวด ค่าหลายตัวเขียนลง `status` หรือ `genre` แบบคั่นด้วย comma เมื่อมีการโหลด URL ใหม่ของหน้าเดิม hook อ่าน query ของปลายทางด้วย `useNavigation()` เพื่อให้กดตัวเลือกต่อได้ระหว่างโหลด
3. เมื่อต้องเปลี่ยนกติกาว่าเกมไหนตรงตัวกรอง ให้แก้ใน `GameLoader` ปัจจุบันเทียบค่าโดยไม่สนตัวพิมพ์เล็กใหญ่ เกมต้องตรงอย่างน้อยหนึ่งค่าในแต่ละหมวดที่เลือก และข้ามหมวดที่ว่าง ส่วนหน้ารายการแสดง `games` ที่ loader คืนมา

ลองเปิด `/games?status=playing,backlog&genre=Action%20RPG,Racing` กับข้อมูลใน `db.json` ควรเห็น Elden Ring, Forza Horizon 5 และ Cyberpunk 2077: Ultimate Edition พร้อมสถานะเลือกของปุ่มทั้งสองหมวด เมื่อล้างทั้งสองหมวด รายการควรกลับมาแสดงเกมทั้งหมด [FilterList](../src/features/Game/modules/GameList/components/FilterList.tsx) · [useGameListPage](../src/features/Game/modules/GameList/hook/useGameListPage.ts) · [ข้อมูลตัวอย่าง](../backend/db.json) · [Diátaxis how-to guides](https://diataxis.fr/how-to-guides/)

## State ที่ใช้ข้ามหน้า

`WishlistProvider` ครอบ Router ใน `main.tsx` และใช้ `useReducer(wishlistReducer, ...)` จัดการ `wishlistIds` กับคำสั่ง `toggle` และ `clear` จึงเก็บรายการไว้ระหว่างเปลี่ยนหน้าภายในแอป ส่วนปุ่มติดดาวและตัวนับยังรอเชื่อมกับ Context นี้ ตัวกรองของ Game List อ่านค่าที่เลือกจาก URL [main.tsx](../src/main.tsx) · [WishlistProvider](../src/features/Game/context/WishlistContext.tsx) · [wishlistReducer](../src/features/Game/utils/wishlistReducer.ts)
