# M.SW322 Вэб систем ба технологи: Лаборатори №1–10

University Course Management: Express REST API + Next.js frontend. API port: 5000.

**Зорилго:** Их сургуулийн хичээл, оюутан, багш, тэнхим, өрөөний мэдээллийг удирдах вэб систем. Хэрэглэгч эрхээрээ (admin / teacher / student) нэвтэрч мэдээллийг харах, нэмэх, засах боломжтой.

## Технологи
| Хэсэг | Технологи |
|---|---|
| Backend | Node.js, Express 5, REST API |
| Өгөгдлийн сан | MongoDB 8 (Docker), Mongoose; бусад нөөц `data/*.json` |
| Нэвтрэлт | JWT, bcrypt, role-based authorization |
| Frontend | Next.js 16 (App Router), React |
| Баримтжуулалт | OpenAPI 3 + Swagger UI (`/api-docs`) |
| Хэрэгсэл | Git, GitHub, Docker, Postman, MongoDB Compass |

```
web-hicheel/
├── UniversityAPI/     # Backend (Node.js + Express), port 3000
├── course-frontend/   # Frontend (Next.js 16, App Router, JavaScript), port 3001
├── postman/           # UniversityAPI.postman_collection.json
├── reports/           # lab01-02.md, lab03-04.md, lab05-06.md
└── TODO.md            # Оюутны өөрөө хийх ажлууд (screenshot, Lighthouse)
```

Шаардлага: Node.js 20+ (Node 24 дээр туршсан), Docker (MongoDB-д).

## Ажиллуулах

### 0. MongoDB (Docker)
```bash
# анх удаа:
docker run -d --name mongodb -p 127.0.0.1:27017:27017 -v mongo-data:/data/db --restart unless-stopped mongo:8
# дараа нь:
docker start mongodb
```

### 1. Backend
```bash
cd UniversityAPI
npm install
cp .env.example .env         # дараа нь .env доторх JWT_SECRET-ийг урт санамсаргүй утгаар соль
npm run seed-users           # data/users.json (bcrypt hash-тай хэрэглэгчид)
npm start                    # http://localhost:3000 (Swagger: /api-docs)
```
`.env` доторх `MONGODB_URI` нь MongoDB руу заана (анхдагч: `mongodb://127.0.0.1:27017/university_course_management`).
Кодоо засах үед `npm run dev` ашиглана (`node --watch`, файл хадгалахад автоматаар дахин асна).

### 2. Frontend (өөр терминалд)
```bash
cd course-frontend
npm install
cp .env.example .env.local
npm run dev                  # http://localhost:3001
```
Production build: `npm run build && npm start`. SSG хуудас (`/about-courses`) build үед API дууддаг тул **backend асаалттай байх ёстой.**

### Туслах командууд (UniversityAPI)
| Команд | Үйлдэл |
|---|---|
| `npm run reset-data` | `data/*.json`-ийг анхны өгөгдөл рүү буцаана (тест хийсний дараа) |
| `npm run seed-users` | Туршилтын 3 хэрэглэгчийг дахин үүсгэнэ |
| `node scripts/create-test-token.js 5s` | 5 секундын дараа хугацаа нь дуусах token (401 тест) |

## Student API (MongoDB + Mongoose)
Бүх хүсэлтэд `Authorization: Bearer <token>` шаардлагатай. Хариу `{ success, data }` хэлбэртэй.

| Method | Endpoint | Эрх | Тайлбар |
|---|---|---|---|
| GET | `/api/students` | admin, teacher | Бүх оюутан |
| GET | `/api/students?search=bat` | admin, teacher | Нэр, овог, кодоор хайх (том жижиг үсэг ялгахгүй) |
| GET | `/api/students?page=1&limit=5` | admin, teacher | Хуудаслалт (`pagination` мэдээлэлтэй) |
| GET | `/api/students/:id` | admin, teacher | Нэг оюутан (олдохгүй бол 404) |
| POST | `/api/students` | admin, teacher | Шинэ оюутан (validation 400, давхардсан утга 409) |
| PUT | `/api/students/:id` | admin, teacher | Оюутны мэдээлэл засах |
| DELETE | `/api/students/:id` | admin | Устгах (200 + message) |

## Туршилтын хэрэглэгчид
| username | password | role |
|---|---|---|
| admin | admin123 | admin |
| teacher1 | teacher123 | teacher |
| student1 | student123 | student |

## Лаб бүрийн шалгах алхам

Git түүх: `lab01` → `lab02` → `lab03-04` → `lab05-06` commit-ууд. Тухайн лабын кодыг харах: `git log --oneline`, дараа нь `git checkout <commit>` (буцахдаа `git checkout main`).

### Лаб 1: Students, Courses
```bash
curl http://localhost:3000/
curl "http://localhost:3000/api/students?search=bat"
curl "http://localhost:3000/api/courses?credits=3"
```
Лаб 3-аас хойш `/students`, `/courses` token шаарддаг. Postman-ийн "00 Login" folder-ийг эхлээд ажиллуулбал token автоматаар тавигдана.

### Лаб 2: Departments, Teachers, Rooms, Relationships
```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/departments/1/teachers
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/courses/1/teacher
curl -H "Authorization: Bearer $TOKEN" "http://localhost:3000/api/rooms?minCapacity=40"
```

### Лаб 3–4: Auth, эрх, CSR/SSR/SSG
- Token-гүй хүсэлт → 401, student-ээр `POST /departments` → 403, admin-аар → 201
- http://localhost:3001/login → admin / teacher1 / student1-ээр нэвтэрч Dashboard-ийн товчнуудыг харьцуул
- `/courses-client` (CSR), `/courses-server` (SSR), `/about-courses` (SSG) хуудсуудыг View Source-оор харьцуул

### Лаб 5–6: State, Performance, Lazy loading
- `/courses`: хайлт, Counter (F12 → Console → "Render:" мөр), CourseSelector
- `/reports`: F12 → Network → JS → "Тайлан харуулах" дарахад шинэ chunk татагдана
- `/dashboard`: student-ээр "DELETE /courses/1 шууд илгээх" → 403
- A/B хувилбар: `main` (B, оновчилсон), `variant-a` (A, оновчлолгүй)

## Postman
Postman → Import → `postman/UniversityAPI.postman_collection.json`. Эхлээд **"00 Login"** folder-ийг ажиллуулж token-уудыг (`{{token}}` = admin, `{{teacherToken}}`, `{{studentToken}}`) хадгална. Дараа нь folder бүрийг Run хийнэ. Нийт 85 хүсэлт байгаа бөгөөд хүсэлт бүр status code-ийн тесттэй. Ажиллуулсны дараа `npm run reset-data`.

## Анхаарах зүйл
- `.env`, `.env.local` нь git-д ордоггүй. Шинэ компьютер дээр `.env.example`-ээс хуулж үүсгэнэ.
- Next.js 16-д `create-next-app` нь `cacheComponents`-ийг анхнаасаа асаадаг. Лабын `dynamic`/`revalidate` тохиргоо ажиллахын тулд `next.config.mjs`-д унтраасан.
- `my-openapi-practice.yml`: өмнөх Swagger дасгалын файл (git-д ороогүй).
