# Library Admin System | Kutubxona Admin Tizimi

A modern full-stack 'Library Management System' built with 'React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT Authentication', and 'OTP Email Verification'.

'React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT Authentication' va 'OTP Email Verification' texnologiyalari yordamida yaratilgan zamonaviy kutubxona boshqaruv tizimi.

---

# Backend API | Backend API

https://library-management-api-3om3.onrender.com

---

# Features | Imkoniyatlar

## Authentication System | Autentifikatsiya Tizimi

- User Registration | Foydalanuvchi ro'yxatdan o'tishi
- Login System | Tizimga kirish
- JWT Authentication | JWT autentifikatsiyasi
- OTP Email Verification | OTP email tasdiqlash
- Protected Routes | Himoyalangan routelar

## Role System | Rollar Tizimi

- ADMIN
- USER

## Books CRUD | Kitoblar CRUD

- Add Book | Kitob qo'shish
- Update Book | Kitob yangilash
- Delete Book | Kitob o'chirish
- View Books | Kitoblarni ko'rish

## Orders System | Buyurtmalar Tizimi

- Create Order | Buyurtma yaratish
- View Orders | Buyurtmalarni ko'rish
- Cancel Order | Buyurtmani bekor qilish

## Users Management | Foydalanuvchilar Boshqaruvi

- View Users | Foydalanuvchilarni ko'rish
- Delete Users | Foydalanuvchini o'chirish
- Admin-only Access | Faqat admin uchun ruxsat

## UI Features | Dizayn Imkoniyatlari

- Responsive Design | Moslashuvchan dizayn
- Dark Modern UI | Zamonaviy dark UI
- Glassmorphism Cards | Glassmorphism kartalar
- Animated Buttons | Animatsiyali tugmalar

---

# Technologies Used | Ishlatilgan Texnologiyalar

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt
- OTP Verification

## Deployment | Deploy

- Render

## Email Service | Email Xizmati

- Brevo SMTP

---

# Backend API Usage | Backend API Ishlatilishi

## Public Endpoint | Ochiq Endpoint

Books API public hisoblanadi va barcha foydalanuvchilar ko'rishi mumkin.

Books API is public and can be viewed by all users.

```bash
GET /api/books
```

Example:

```bash
https://library-management-api-3om3.onrender.com/api/books
```

---

## Protected Endpoints | Himoyalangan Endpointlar

Users va Orders endpointlari faqat admin uchun ishlaydi.

Users and Orders endpoints are accessible only for admin users.

```bash
GET /api/users
GET /api/orders
```

Bu endpointlarga kirish uchun JWT token kerak bo'ladi.

JWT token is required to access these endpoints.

Example:

```bash
Authorization: Bearer your_jwt_token
```

Frontend qismida token avtomatik ravishda 'localStorage' dan olinadi va request headerga qo'shiladi.

In frontend, the token is automatically taken from 'localStorage' and added to request headers.

Example:

```js
req.headers.Authorization = `Bearer ${token}`;
```

---

# Installation | O'rnatish

## Install Dependencies | Kutubxonalarni O'rnatish

```bash
npm install
```

## Start Project | Loyihani Ishga Tushirish

```bash
npm run dev
```

---

# Example Books Data | Kitoblar Uchun Misol Ma'lumotlar

```json
[
  {
    "title": "Test Book 1",
    "author": "Test Author 1",
    "description": "This is a test book for API testing",
    "price": 100000,
    "stock": 50,
    "category": "Test"
  },
  {
    "title": "Test Book 2",
    "author": "Test Author 2",
    "description": "Sample book data for testing CRUD operations",
    "price": 120000,
    "stock": 50,
    "category": "Test"
  },
  {
    "title": "Test Book 3",
    "author": "Test Author 3",
    "description": "Demo data for library management system",
    "price": 90000,
    "stock": 50,
    "category": "Test"
  },
  {
    "title": "Test Book 4",
    "author": "Test Author 4",
    "description": "Example book for frontend and backend testing",
    "price": 150000,
    "stock": 50,
    "category": "Test"
  }
]
```

---

# Screenshots | Screenshotlar

## Login Page | Login Sahifasi

![Login](./screenshots/1-login-page.png)

---

## Register Success | Muvaffaqiyatli Ro'yxatdan O'tish

![Register](./screenshots/2-register-success.png)

---

## OTP Sent | OTP Yuborildi

![OTP Sent](./screenshots/3-otp-sent.png)

---

## Email OTP | Emaildagi OTP

![Email OTP](./screenshots/4-email-otp.png)

---

## Account Verified | Account Tasdiqlandi

![Verified](./screenshots/5-account-verified.png)

---

## Books Page | Kitoblar Sahifasi

![Books Page](./screenshots/6-books-page.png)

---

## Book Created | Kitob Qo'shildi

![Book Created](./screenshots/7-book-created.png)

---

## Book Updated | Kitob Yangilandi

![Book Updated](./screenshots/8-book-updated.png)

---

## Book Deleted | Kitob O'chirildi

![Book Deleted](./screenshots/10-book-deleted.png)

---

# API Example | API Misol

## Authorization Header | Authorization Header

```bash
Authorization: Bearer your_jwt_token
```

---

# Author | Muallif

Davron Djurayev

Email:
djurayevdavron7@gmail.com

---

# Final Note | Yakuniy Izoh

This project was built for learning modern full-stack web development technologies and improving real-world 'React + Node.js' skills.

Ushbu loyiha zamonaviy full-stack web dasturlash texnologiyalarini o'rganish va 'React + Node.js' bo'yicha amaliy tajribani oshirish maqsadida yaratildi.