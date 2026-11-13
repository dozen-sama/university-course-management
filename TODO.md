# Миний өөрөө хийх ажлууд

Код, тест, тайлангийн текст бэлэн. Доорх зүйлсийг зөвхөн та өөрөө хийж чадна.

## 1. Бэлтгэл
```bash
cd UniversityAPI && npm run reset-data && npm start          # терминал 1
cd course-frontend && npm run dev                             # терминал 2
```

## 2. Postman-оор шалгах (Лаб 1–4)
- [ ] Postman → Import → `postman/UniversityAPI.postman_collection.json`
- [ ] "00 Login" folder → Run (token-ууд хадгалагдана)
- [ ] Collection бүхэлд нь → Run → 85 тест бүгд ногоон эсэхийг шалга
- [ ] Дараа нь `npm run reset-data`

## 3. Screenshot авах
Тайлан доторх `[SCREENSHOT: ...]` тэмдэг бүрийн оронд зураг оруулна.

**reports/lab01-02.md** (Postman)
- [ ] GET /students
- [ ] POST /students → 201
- [ ] GET /students/99 → 404
- [ ] GET /departments/1/teachers
- [ ] GET /courses/1/teacher
- [ ] POST /teachers буруу departmentId → 400
- [ ] GET /rooms?minCapacity=40

**reports/lab03-04.md**
- [ ] Postman: login → token
- [ ] Postman: token-гүй GET /students → 401
- [ ] Postman: student token-оор POST /departments → 403
- [ ] Postman: admin token-оор POST /departments → 201
- [ ] https://jwt.io дээр token-ий payload (sub, username, role, exp)
- [ ] Login хуудас
- [ ] admin Dashboard (бүх товч)
- [ ] student Dashboard (товчгүй)
- [ ] `/courses-client` View Source (Ctrl+U), хичээл байхгүй
- [ ] `/courses-server` View Source, хичээл байгаа
- [ ] `/about-courses`: refresh хийсэн ч цаг өөрчлөгдөхгүй (`npm run build && npm start` дээр)

**reports/lab05-06.md**
- [ ] /courses: хайлт "model"
- [ ] CourseSelector: Loading / Success / Error
- [ ] Header дээр UserInfo
- [ ] student эрхээр шууд DELETE → 403
- [ ] Console: A хувилбар, Counter дарахад олон "Render:" (`git checkout variant-a`)
- [ ] Console: B хувилбар, "Render:" гарахгүй (`git checkout main`)
- [ ] Network → Img: next/image (webp 14.5 KB) ба `<img>` (jpg 72 KB)
- [ ] Network → JS: "Тайлан харуулах" дарахад шинэ chunk

## 4. Lighthouse (Лаб 5–6)
`reports/lab05-06.md` → "Lighthouse-ийг хэрхэн хэмжих" хэсгийн 8 алхмыг дагана.
- [ ] A хувилбар: `/courses`, `/reports` оноо (3 удаагийн дундаж)
- [ ] B хувилбар: `/courses`, `/reports` оноо
- [ ] Хэмжилтийн хүснэгтийн хоосон нүдийг бөглө

Lighthouse-ийг `npm run dev` дээр биш, заавал **`npm run build && npm start`** дээр хэмжинэ. Dev горим удаан, оноо нь бодит бус гардаг.

## 5. Хамгаалалтад бэлдэх
- [ ] Тайлан бүрийн "Хамгаалалтын асуулт" болон "Бие даан гүйцэтгэх" хэсгийг уншиж, өөрийн үгээр тайлбарлаж чаддаг болох
- [ ] Нэг хүсэлтийн урсгалыг (route → controller → service → repository) кодоор зааж тайлбарлах дасгал хийх
