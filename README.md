# INT251 Project

โปรเจกต์ Frontend สำหรับวิชา INT251 ใช้ React, TypeScript และ Vite โดยใช้ Bun สำหรับติดตั้ง dependencies และรันคำสั่งของโปรเจกต์

## Getting Started

รันคำสั่งต่อไปนี้จากโฟลเดอร์โปรเจกต์

```bash
bun install
bun run dev
```

เปิด URL ที่ Vite แสดงใน terminal

## Software Design Pattern

โปรเจกต์จัดโค้ดตาม feature โดย `src/features/Game/` ดูแล route, loader, หน้าจอ และการเข้าถึงข้อมูลเกม ส่วน `src/shared/` เก็บโค้ดที่ใช้ร่วมกันระดับแอป เช่น HTTP client และ type ข้อมูล ภายในหน้าให้วาง UI ใน `components/` โค้ดที่เชื่อมกับ framework หรือ package ใน `libs/` และ utility ที่ใช้ TypeScript หรือ Web API มาตรฐานใน `utils/` โดยกฎของ `utils/` ครอบคลุมการห้าม import package ภายนอกทั้งทางตรงและทางอ้อม

หน้า `/games` ใช้สาม pattern ร่วมกัน

- **Repository** ให้ `GameLoader` เรียก `GameRepository` และ `PlatformRepository` ผ่านเมธอดอย่าง `findAll()` ทั้งสองคลาสใช้ `ApiRepository` ร่วมกันสำหรับการเรียก HTTP
- **Constructor Injection** ให้ route ส่ง repository ทั้งสองตัวให้ `GameLoader` ตอนสร้าง ทำให้เห็นจาก constructor ว่า loader ต้องใช้ข้อมูลจากที่ใด
- **Mapper** ให้ `gameEntityMapper` รวมข้อมูลเกมกับแพลตฟอร์มเป็น `GameEntity` ที่หน้าจออ่าน `game.platform.name` ได้ โดย loader เป็นผู้จับคู่ข้อมูลก่อนเรียก mapper

ดูทิศทางการพึ่งพา แผนภาพการโหลดข้อมูล และวิธีต่อ FilterBar ใน [คู่มือ Software Design Pattern](docs/software-design-pattern.md)

## Branch Naming

ใช้รูปแบบ `<type>/<task-name>` โดยตั้ง `task-name` เป็นภาษาอังกฤษตัวพิมพ์เล็ก คั่นคำด้วย `-` และให้ชื่อสื่อถึงงานที่ทำ

| Type | ใช้เมื่อ | ตัวอย่าง Branch |
| --- | --- | --- |
| `doc` | เพิ่มหรือแก้เอกสาร | `doc/update-readme` |
| `fix` | แก้บั๊กทั่วไป | `fix/search-empty-state` |
| `feat` | เพิ่มความสามารถ | `feat/add-search` |
| `refact` | ปรับโครงสร้างโค้ดโดยคงพฤติกรรมเดิม | `refact/extract-search-logic` |
| `hotfix` | แก้ปัญหาเร่งด่วนบน `main` | `hotfix/restore-app-startup` |

## Commit Naming

ใช้รูปแบบ `<type>: <summary>` โดยให้ `type` ตรงกับประเภทของ branch และเขียนสรุปสั้น ๆ ว่า commit เปลี่ยนอะไร เช่น `doc: update README`

สำหรับงานปรับโครงสร้างโค้ด ใช้ `refact: extract search logic`

## PR Naming

ใช้รูปแบบ `<branch-name>: <title of work>` โดยใส่ชื่อ branch เต็มตามด้วย `:` และเว้นวรรคหนึ่งช่องก่อนชื่องาน ชื่องานเขียนเป็นภาษาไทยหรือภาษาอังกฤษได้

| Branch | ตัวอย่างชื่อ PR |
| --- | --- |
| `doc/update-readme` | `doc/update-readme: เพิ่มคู่มือการทำงานทีม` |
| `fix/search-empty-state` | `fix/search-empty-state: แก้หน้าค้นหาเมื่อไม่มีผลลัพธ์` |
| `feat/add-search` | `feat/add-search: เพิ่มช่องค้นหา` |
| `refact/extract-search-logic` | `refact/extract-search-logic: แยก logic การค้นหา` |
| `hotfix/restore-app-startup` | `hotfix/restore-app-startup: แก้แอปเปิดไม่ได้` |
