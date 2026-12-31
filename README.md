# Wachirawit Borwonsuk – Personal Portfolio

👋 Hi there! I'm **Wachirawit Borwonsuk** a passionate fullstack web developer based in Thailand.

This repository was created as my **personal portfolio site** to introduce myself, showcase my core technical skills, professional experience, and selected web development projects.

## 🔹 About Me

- 🎓 B.B.A. in Computer Information Systems – Bangkok University
- 🌐 Languages: Thai (Native), English (Intermediate)
- 🛠️ Focused on building clean, responsive, scalable web applications
- 🧠 Interested in AI-assisted development, performance optimization, and DevOps

## 🔧 Core Tech Stack

### 🌐 Frontend

| Tool                            | Why we use it                                         |
| ------------------------------- | ----------------------------------------------------- |
| **Next.js 15 (App Router)**     | React-based framework, SSG/SSR & routing in one place |
| **React 19**                    | Component model, hooks, concurrent features           |
| **TypeScript 5**                | Type-safety & DX                                      |
| **Tailwind CSS 3**              | Utility-first styling + custom gradient theme         |
| **React Icons 5**               | SVG icon set with tree-shaking                        |
| **React Intersection Observer** | Native scroll-based animations                        |
| **React Type Animation**        | Typewriter effect in Hero section                     |

### 🔗 Backend

> โปรเจกต์นี้เป็น **static/SSR portfolio** — ไม่มีฐานข้อมูลหรือ API

### 🛠️ Dev / Tooling

| Tool                                          | Role                                               |
| --------------------------------------------- | -------------------------------------------------- |
| **ESLint 9** + `eslint-config-next`           | Linting for React + TS                             |
| **Prettier**                                  | Code formatting                                    |
| **Tailwind + PostCSS & Autoprefixer**         | Build CSS pipeline                                 |
| **Bundle Analyzer** (`@next/bundle-analyzer`) | Inspect bundle size (`ANALYZE=true npm run build`) |
| **Cross-Env**                                 | Set env vars cross-platform in npm scripts         |
| **Vercel**                                    | Zero-config deploy & edge network                  |

## 💼 Experience

- **AI Prompt Evaluator (Meta via Appen)** – Evaluating LLM output (health/religion), taxonomy violation detection
- **Ad Quality Rater (Meta via Appen)** – Auditing ad content for policy compliance
- **LLM Output Evaluator** – Prompt benchmarking, tone/safety tuning
-

## 🌐 Wachirawit Borwonsuk • Portfolio

Live demo → [<https://zurfrk.vercel.app/>]

## 💻 Screenshot

![Homepage Screenshot](public/debug/Home.webp)

![Lighthouse Screenshot](public/debug/Lighthouse.webp)

## 🛠️ Quick Start

```bash
git clone https://github.com/wachirawit-borw/portfolio.git
cd portfolio
npm ci          # ติดตั้ง dependencies ตาม package-lock.json
npm run dev     # http://localhost:3000

```

## Projects — วิธีดูแลและแก้ไข

หน้า Projects มี UI เพียงจุดเดียวบนหน้า Home: `/#projects` ส่วน URL เก่า
`/projects` จะ redirect กลับมาที่ section เดิม เพื่อให้ลิงก์เก่ายังใช้ได้

```text
src/app/page.tsx
  └── src/components/projects/ProjectsSection.tsx
        ├── projectsData.ts       ข้อความ ข้อมูล และค่าการหมุน
        ├── Project.module.css   รูปแบบ/สี/Responsive เฉพาะ Projects
        └── useProjectCarousel.ts สถานะ การเลือก การหมุน และปุ่มควบคุม
```

| ต้องการแก้ | แก้ที่ไฟล์ |
| --- | --- |
| หัวข้อ, คำอธิบาย, รายการเว็บไซต์, ลิงก์ | `src/components/projects/projectsData.ts` |
| ความเร็วหมุนอัตโนมัติ | `projectsSection.autoDelayMs` ในไฟล์ข้อมูล (หน่วย ms) |
| จำนวนแฟ้มที่มองเห็น | `projectsSection.maxVisibleCards` ในไฟล์ข้อมูล |
| สี, ขนาด, ตำแหน่ง, การจัดวางมือถือ | `src/components/projects/Project.module.css` |
| รูปแบบ HTML / JSX, ปุ่ม | `src/components/projects/ProjectsSection.tsx` |
| พฤติกรรม Carousel | `src/components/projects/useProjectCarousel.ts` |
| รูปตัวอย่าง | `public/pictures/` แล้วระบุ path ในข้อมูล |

### เพิ่มเว็บไซต์ใหม่

เพิ่ม object ใหม่ใน array `portfolioProjects` โดยกำหนด `id` ไม่ซ้ำกัน
และระบุ URL กับชื่อไฟล์ภาพจริง ไม่ต้องแก้หน้า Home หรือ CSS เพิ่ม

- 1 เว็บไซต์: แสดงภาพเดียว ไม่มีปุ่มสลับ (เหมือนเดิม)
- 2 เว็บไซต์ขึ้นไป: แสดงแฟ้มซ้อน หมุนทุก 5 วินาทีตามค่าเริ่มต้น
- แสดงสูงสุด 3 แฟ้มพร้อมกัน เลือกทุกเว็บไซต์ได้ด้วยปุ่มหรือจุดด้านล่าง
- เลื่อนอัตโนมัติเมื่อส่วน Projects อยู่ในจอ และหยุดชั่วคราวเมื่อ hover,
  ใช้คีย์บอร์ด, อยู่นอกจอ หรือซ่อนแท็บ รองรับ Reduced Motion

### หากแก้แล้วเว็บไม่เปลี่ยน

1. ใช้โฟลเดอร์โปรเจกต์ใหม่จาก ZIP นี้ หรือ sync โค้ดทุกไฟล์รวมถึงการลบ
   `src/components/Project.tsx` ตัวเก่า อย่าเหลือไฟล์เก่าที่ไม่ได้ใช้งาน
   ไว้ในโฟลเดอร์เดิม เพราะอาจเผลอแก้ผิดจุด
2. ให้ VS Code และ terminal เปิดที่โฟลเดอร์ที่มี `package.json` ของชุดนี้
3. รัน `npm ci` แล้ว `npm run dev` และเปิด URL localhost ที่ terminal แสดง
4. หาก dev server ยังแสดง cache เก่า ให้หยุดด้วย Ctrl+C แล้วรัน
   `npm run clean` ตามด้วย `npm run dev`
5. ถ้าใช้ `npm run start` ต้องรัน `npm run build` ใหม่ก่อนเสมอ
   เพราะ production server แสดงผลจาก build ที่สร้างไว้ ไม่ใช่ source ล่าสุด
6. หาก localhost เปลี่ยนแล้วแต่ Vercel ยังไม่เปลี่ยน ให้ตรวจ branch,
   Root Directory และ deployment log ว่าใช้ commit ล่าสุดจริง

```bash
npm run check:projects  # ตรวจ id ซ้ำ ข้อมูล รูป และ URL
npm run typecheck      # ตรวจ TypeScript
npm run lint           # ตรวจ ESLint
npm run check          # ตรวจครบทั้งสามรายการ
npm run build          # สร้าง production build ใหม่
```

Thank you for visiting my portfolio 🙏  
Feel free to connect with me via [LinkedIn](https://linkedin.com/in/zurfrk) or check out more code on [GitHub](https://github.com/wachirawit-borw).
